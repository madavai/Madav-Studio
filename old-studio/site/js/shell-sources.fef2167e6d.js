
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
function workbookFormulas(ask) {
function holds(o, k) {
return !!o && Object.prototype.hasOwnProperty.call(o, k);
}
function sheets(name, file, map) {
return ask.sheets(name, file, map).then(function(all) {
var F = ask.formula();
return F && F.ready && !F.born() && all.some(function(o) {
var fm = o.notes && o.notes.fm;
return !!fm && F.later(JSON.stringify(fm.list));
}) ? F.ready(true).then(function() {
return all;
}) : all;
}).then(function(all) {
var F = ask.formula(), l = all.filter(function(o) {
return o.notes && o.notes.grid;
});
if (!F || !F.tongues) return all;
var by = {}, names2 = l.map(function(o, i) {
by[String(o.sheet).toLowerCase()] = { id: "sheet" + i };
return o.sheet;
});
F.tongues(l.map(function(o, i) {
var g = o.notes.grid;
return { list: o.notes.fm ? o.notes.fm.list : [], rows: g.rows, at: g.at, n: g.n, m: g.m, id: "sheet" + i, round: round({ id: "sheet" + i, sheet: o.sheet, book: o.notes.book }, by, names2, {}) };
})).forEach(function(x, i) {
var t = l[i].notes;
t.tg = x;
if (t.fm) t.fm.tg = x;
});
return all;
});
}
function tongued(sheet, tg) {
if (tg && tg.id && tg.id !== "en" && tg.id !== "?") sheet.tg = tg.id;
return sheet;
}
function formulas(d, fm, whole2, bk) {
var F = ask.formula();
if (!F || !F.come || !d || !fm || !Array.isArray(fm.list) || !fm.list.length || !Array.isArray(fm.rows) || !Array.isArray(fm.cols)) return null;
var tg = fm.tg || (whole2 && F.tongues ? F.tongues([Object.assign({ list: fm.list }, whole2)])[0] : { id: "en" }), rowAt =   new Map(), colAt =   new Map(), first = {}, out = [], kept = 0, why = {}, by = {}, mon = d.cols.indexOf("month"), reads = [];
if (!whole2) fm.rows.forEach(function(r, i) {
rowAt.set(r, i);
});
fm.cols.forEach(function(c, j) {
colAt.set(c, j);
});
var own = whole2 ? function(c) {
return colAt.has(c) ? colAt.get(c) : -1;
} : function(c) {
return c;
}, day = function(c) {
return !!days[own(c)];
};
var o = whole2 ? { row: function(r) {
return r >= 0 && r < whole2.n ? r : -1;
}, col: function(c) {
return c >= 0 && c < whole2.m ? c : -1;
}, days: day } : { row: function(r) {
return rowAt.has(r) ? rowAt.get(r) : -1;
}, col: function(c) {
return colAt.has(c) ? colAt.get(c) : -1;
}, days: day };
var days = {};
if (mon >= 0 && ask.saidAt(d, "month") < 0) days[mon] = 1;
d.cols.forEach(function(k, j) {
if (ask.saidAt(d, k) >= 0) return;
var n = (d.dims || {})[k];
if (Array.isArray(n) && n.length && n.every(function(w) {
return w == null || w === "Not given" || /^\d{4}-\d{2}(-\d{2})?$/.test(String(w));
}) && n.some(function(w) {
return /^\d{4}-\d{2}/.test(String(w));
})) days[j] = 1;
});
var typed2 = whole2 ? null : ask.words(d), line = whole2 ? new Map(whole2.at.map(function(r, i) {
return [r, whole2.rows[i]];
})) : null;
o.text = function(r, c) {
var w = whole2 ? line.get(r) : typed2[r];
return w && w[c] || "";
};
if (bk && whole2) {
o.name = bk.name;
o.table = bk.table;
o.sheet = bk.sheet;
o.run = bk.run;
o.all = bk.all;
o.named = bk.named;
}
o.stands = !!whole2 || fm.rows.every(function(r, i) {
return r === i;
}) && fm.cols.every(function(c, i) {
return c === i;
});
o.asks = [];
var take = function(q) {
if (!Array.isArray(q)) return;
var t = q[2], si = q[3], m;
if (si != null) {
if (typeof t === "string") first[si] = { r: q[0], c: q[1], t };
else {
m = first[si];
t = m ? F.shift("=" + m.t.replace(/^=/, ""), q[0] - m.r, q[1] - m.c) : null;
}
}
var r = o.row(q[0]), c = o.col(q[1]);
if (r < (whole2 ? 0 : 1) || c < 0 || typeof t !== "string" || !t) return;
o.at = [q[0], q[1], r, c];
o.names = false;
o.asks = [];
var big = Array.isArray(q[4]) ? q[4] : null;
o.arr = q[4] ? 1 : 0;
var x = q[4] === 1 || q[4] === true ? { fm: ("=" + t.replace(/^=/, "")).slice(0, 2e3), ff: 1, why: "array" } : F.come(t, o);
if (!x.ff && day(c)) x = { fm: x.fm, ff: 1, why: "day" };
if (!x.ff && F.later(x.fm) && Math.abs(Number(o.text(r, c))) > 1e15) x = { fm: x.fm, ff: 1, why: "big" };
if (!x.ff && o.names && (tg.id === "?" || (tg.still || []).indexOf(q[1]) >= 0)) x = { fm: x.fm, ff: 1, why: tg.why || "tongue" };
if ((q[4] === 2 || big) && !x.ff && x.fm.indexOf("'#") >= 0) x = { fm: ("=" + t.replace(/^=/, "")).slice(0, 2e3), ff: 1, why: "array1" };
if (x.ff) {
kept++;
why[x.why] = (why[x.why] || 0) + 1;
var k = d.cols[own(c)];
if (k && !/^(fn|name|sheet):|^sheet$/.test(x.why) && !by[k]) by[k] = x.why;
} else if (x.fm.indexOf("'#") >= 0) F.fars(x.fm).forEach(function(q2) {
if (reads.indexOf(q2[0]) < 0) reads.push(q2[0]);
});
if (!x.ff) o.asks.forEach(function(id) {
if (reads.indexOf(id) < 0) reads.push(id);
});
if (x.ff && q[5] && typed2 && typed2[r] && !typed2[r][c]) typed2[r][c] = String(q[5]);
out.push(x.ff ? [r, c, x.fm, 1] : [r, c, x.fm]);
if (x.ff) return;
if (q[4] && F.before(x.fm)) fa.push([r, c]);
if (big) {
var in1 = r + big[0] <= (whole2 ? whole2.n : typed2.length) && c + big[1] <= Math.max(whole2 ? whole2.m : 0, d.cols.length);
for (var i1 = 1; in1 && i1 < big[0]; i1++) in1 = o.row(q[0] + i1) === r + i1;
for (i1 = 1; in1 && i1 < big[1]; i1++) in1 = o.col(q[1] + i1) === c + i1;
(in1 ? ov : lone).push([r, c, big[0], big[1]]);
}
}, fa = [], ov = [], lone = [];
fm.list.forEach(take);
if (!out.length) return null;
if (ov.length || lone.length) {
var X = ask.cells(), sh1 = X && X.sheet ? X.sheet(tongued(Object.assign({ v: 2, plain: 1, own: "~" }, whole2 ? { rows: whole2.rows, at: whole2.at, n: whole2.n, m: whole2.m } : { rows: typed2 }, { fm: out, fa, ov }), tg)) : null;
lone = lone.concat(ov.filter(function(q) {
var x = sh1 ? X.result(sh1, q[0], q[1]) : null;
return !x || !x.box || x.box[0] !== q[2] || x.box[1] !== q[3];
}));
ov = ov.filter(function(q) {
return lone.indexOf(q) < 0;
});
lone.forEach(function(q) {
fa = fa.filter(function(y) {
return y[0] !== q[0] || y[1] !== q[1];
});
out.forEach(function(y) {
if (y[0] === q[0] && y[1] === q[1] && !y[3]) {
y[3] = 1;
kept++;
why.array = (why.array || 0) + 1;
var k = d.cols[own(q[1])];
if (k && !by[k]) by[k] = "array";
}
});
});
}
out.sort(function(a, b) {
return a[0] - b[0] || a[1] - b[1];
});
var said2 = { n: out.length, kept, why, at: 1, tg: tg.id };
if (Object.keys(by).length) said2.by = by;
return { typed: typed2, sheet: tongued(Object.assign({ v: 2, fm: out }, ov.length ? { ov: ov.sort(function(a, b) {
return a[0] - b[0] || a[1] - b[1];
}) } : null, fa.length ? { fa } : null), tg), said: said2, reads };
}
function sameSaid(x, y, nf) {
var one = function(q) {
var v = q ? q.v : null;
return v === null || v === void 0 ? "" : typeof v === "object" ? v.e ? v.e : v.w !== void 0 ? v.w : v : typeof v === "number" && nf && nf.k === "text" ? ask.numSay(v) : v;
}, a = one(x), b = one(y), d, w;
if (a === b) return true;
if (typeof a !== "number" || typeof b !== "number") return false;
d = Math.abs(a - b);
if (d <= 1e-12 * (a && b ? Math.max(Math.abs(a), Math.abs(b)) : 1)) return true;
if (x.t !== y.t || ask.tnum(x.t)) return false;
w = ask.tdate(x.t);
return !!w && Math.abs(w.v - a) > 1e-12 * Math.abs(a);
}
function stoodFm(k, L) {
var F = ask.formula(), X = ask.cells(), l = Array.isArray(k.fm) ? k.fm : [], ov = k.ov || [], fa = k.fa || [], n = L.at.length, R =   new Map(), C =   new Map(), i, plain, s, out = { fm: [], ov: [], fa: [], by: {} }, dead = {}, doubt = [], live, is = function(q) {
return q[0] + "," + q[1];
};
if (!L.head && L.n <= n + 1 && L.at.every(function(r, j) {
return r === j + 1;
}) && L.cols.every(function(c, j) {
return c === j;
})) return { fm: l, ov, fa, by: {}, same: true };
R.set(L.head, 0);
L.at.forEach(function(r, j) {
R.set(r, j + 1);
});
L.cols.forEach(function(c, j) {
if (c >= 0) C.set(c, j);
});
var runs = function(M, end, far, to) {
var o = [];
for (i = 0; i < end; i++) {
var b = M.has(i) ? M.get(i) - i : null, e = o[o.length - 1];
if (e && e[2] === b) e[1] = i;
else o.push([i, i, b]);
}
o.push([end, far, to]);
o.still = 1;
return o;
}, up = function(M) {
var a = -1;
return Array.from(M.keys()).sort(function(x, y) {
return x - y;
}).every(function(x) {
var y = M.get(x), ok = y > a;
a = y;
return ok;
});
};
var PR = runs(R, L.n, 9999999, n + 1 - L.n), PC = runs(C, L.m, 99999, null);
if (!up(R) || !up(C)) return out;
var word = function(r, c) {
var a = r ? L.at[r - 1] : L.head, b = L.cols[c];
return b < 0 ? "" : String(L.words(a, b));
}, had = function(r, c) {
return L.was(L.at[r - 1], L.cols[c]);
}, form = function(q) {
return L.nf ? L.nf(q[0], q[1]) : null;
};
var big = {};
ov.forEach(function(q) {
big[is(q)] = q;
});
l.forEach(function(q) {
var r = R.get(q[0]), c = C.get(q[1]), t, x, b;
if (!r || c === void 0) return;
if (q[3]) {
out.fm.push([r, c, q[2], 1]);
return;
}
t = F.moved(q[2], PR, PC, 1e7, 1e5);
x = t.split("#REF!").length > q[2].split("#REF!").length ? null : t;
b = big[is(q)];
if (x && b) {
for (i = 1; i < b[2]; i++) if (R.get(q[0] + i) !== r + i) x = null;
for (i = 1; i < b[3]; i++) if (C.get(q[1] + i) !== c + i) x = null;
}
if (x && !/\bRAND(BETWEEN|ARRAY)?\(/i.test(x) && !(F.lex(x) || []).some(function(t2) {
return t2.k === "ref" && t2.all === "col";
})) {
if (!s) {
plain = [];
for (i = 0; i <= n; i++) plain.push(L.cols.map(function(z, j) {
return word(i, j);
}));
s = X.sheet({ rows: plain, plain: 1, own: L.own, tg: k.tg });
}
var says = function(t2) {
var z0, y = X.trial(s, t2, r, c, form(q));
z0 = had(r, c);
return !!y && (!!y.aw || !!(z0 && z0.aw) || sameSaid(z0, y, form(q)));
};
if (!says(x)) {
if (/\b(ROW|COLUMN)\(/i.test(x) && (b = F.here(q[2], x, [q[0], q[1], r, c])) && says(b)) x = b;
else doubt.push([r, c, q]);
}
}
if (x) out.fm.push([r, c, x]);
else {
out.fm.push([r, c, q[2], 1]);
out.by[c] = "cell";
dead[is(q)] = 1;
}
});
if (doubt.length) {
live = X.sheet({ v: 2, rows: plain, plain: 1, own: L.own, tg: k.tg, fm: out.fm });
doubt = doubt.filter(function(y) {
return !sameSaid(had(y[0], y[1]), X.result(live, y[0], y[1]), form(y[2]));
});
l = {};
doubt.forEach(function(y) {
l[is(y)] = y[2];
});
out.fm = out.fm.map(function(y) {
var q = l[is(y)];
if (!q) return y;
out.by[y[1]] = "cell";
dead[is(q)] = 1;
return [y[0], y[1], q[2], 1];
});
}
ov.forEach(function(q) {
if (!dead[is(q)] && R.get(q[0]) && C.has(q[1])) out.ov.push([R.get(q[0]), C.get(q[1]), q[2], q[3]]);
});
fa.forEach(function(q) {
if (!dead[is(q)] && R.get(q[0]) && C.has(q[1])) out.fa.push([R.get(q[0]), C.get(q[1])]);
});
return out;
}
function round(me, by, names2, no) {
var low = function(t) {
return String(t == null ? "" : t).toLowerCase();
}, B = me.book || {}, T = B.tables || [], order2 = B.sheets || names2;
return {
all: order2.every(function(n) {
return !!by[low(n)];
}),
named: !!B.names && Object.keys(B.names).length > 0,
name: function(w) {
var n = B.names;
return n && holds(n, w) ? n[w] : null;
},
table: function(w, at) {
return (w ? T.filter(function(t) {
return String(t.name).toUpperCase() === w;
})[0] : T.filter(function(t) {
return low(t.sheet) === low(me.sheet) && !!at && at[0] >= t.r0 && at[0] <= t.r1 && at[1] >= t.c0 && at[1] < t.c0 + t.cols.length;
})[0]) || null;
},
sheet: function(n) {
if (low(n) === low(me.sheet)) return { own: true };
var t = by[low(n)];
if (!t) return null;
return (no[me.id] || {})[t.id] ? { circle: true } : { id: t.id, mark: ask.shapeOf(t.d) };
},
run: function(a, b) {
var L = order2.map(low), i = L.indexOf(low(a)), j = L.indexOf(low(b));
return i < 0 || j < 0 ? null : order2.slice(Math.min(i, j), Math.max(i, j) + 1);
}
};
}
function formulasAll(tabs) {
var by = {}, no = {}, live = {}, got = [], names2 = tabs.map(function(t) {
return t.sheet;
});
tabs.forEach(function(t) {
if (t && t.d && t.whole && t.id) by[String(t.sheet == null ? "" : t.sheet).toLowerCase()] = t;
});
var reach = function(a, b, seen) {
if (a === b) return true;
if (seen[a]) return false;
seen[a] = 1;
return (live[a] || []).some(function(x) {
return reach(x, b, seen);
});
};
tabs.forEach(function(t, i) {
if (!t || !t.fm) {
got[i] = null;
return;
}
var g = formulas(t.d, t.fm, t.whole, round(t, by, names2, no)), again = false;
(g ? g.reads : []).forEach(function(to) {
if (to !== t.id && reach(to, t.id, {})) {
(no[t.id] || (no[t.id] = {}))[to] = 1;
again = true;
}
});
if (again) g = formulas(t.d, t.fm, t.whole, round(t, by, names2, no));
live[t.id] = g ? g.reads.slice() : [];
got[i] = g;
});
return got;
}
function formulasWhy(x) {
var W = x && x.why || {}, of = function(re) {
return Object.keys(W).filter(function(k) {
return re.test(k);
}).map(function(k) {
return k.replace(re, "");
}).sort();
}, few = function(l) {
return l.slice(0, 12).join(", ") + (l.length > 12 ? " and " + (l.length - 12) + " more" : "");
};
var fn = of(/^fn:/), sh = of(/^sheet:/), out = [];
if (fn.length) out.push("Not known here: " + few(fn) + ".");
if (sh.length) out.push("Not read, no tab here: " + few(sh) + ".");
if (W.sheet) out.push("Another file is not read.");
if (W.circle) out.push("Sheets that read each other in a circle keep the file's figures.");
if (x && x.other) out.unshift(formulasOther(x.other));
return out.join(" ");
}
function rowsOld(d) {
var f = d && d.source && d.source.fm, l = d && d.sheet && d.sheet.fm;
return !!f && !f.at && !d.source.whole && Array.isArray(l) && l.some(function(q) {
return !q[3] && /(^|[^A-Z0-9_.])(ROW|COLUMN)\s*\(/i.test(q[2]);
});
}
var OLDS =   new WeakMap(), WRITES = { fr: "This file writes its months and days in French.", es: "This file writes its months and days in Spanish.", de: "This file writes its months and days in German.", en: "This file writes its months and days in English.", "?": "This file writes its months and days in a language the app does not know." };
function tongueSaid(old, d) {
var a = old && old.source && old.source.fm && old.source.fm.tg, b = d && d.source && d.source.fm && d.source.fm.tg, F = ask.formula(), l = d && d.sheet && d.sheet.fm;
if (!a || !b || a.slice(0, 2) === b.slice(0, 2)) return "";
return b === "en" && !(F && F.dayNames && Array.isArray(l) && l.some(function(q) {
return F.dayNames(q[2]);
})) ? "" : WRITES[b.slice(0, 2)] || "";
}
function namesOld(d) {
var f = d && d.source && d.source.fm, k = d && d.sheet, F = ask.formula(), x;
if (!f || f.tg || !d.source.whole || !k || !Array.isArray(k.fm) || !Array.isArray(d.typed) || !F || !F.tongues) return false;
if (OLDS.has(d)) return OLDS.get(d);
x = k.fm.some(function(q) {
return !q[3] && F.dayNames(q[2]);
});
if (x && !ask.edited(d)) x = F.tongues([{ list: k.fm.filter(function(q) {
return !q[3];
}), rows: d.typed, at: Array.isArray(k.at) ? k.at : d.typed.map(function(r, i) {
return i;
}), n: k.n || d.typed.length, m: d.typed.reduce(function(a, r) {
return Math.max(a, r.length);
}, 1) }])[0].id !== "en";
OLDS.set(d, x);
return x;
}
function macros(name) {
return /\.xlsm$/i.test(String(name || "")) ? "Its macros did not come along." : "";
}
function formulasSaid(x) {
var n = x ? Math.floor(+x.n || 0) : 0, k = x ? Math.floor(+x.kept || 0) : 0;
if (n < 1) return "";
return (n === 1 ? "1 formula came in" : n.toLocaleString("en-US") + " formulas came in") + (k ? "; " + (k === n && n === 1 ? "it keeps" : k === 1 ? "1 keeps" : k.toLocaleString("en-US") + " keep") + " the file's figure." : ".");
}
function formulasOther(n, of) {
n = Math.floor(+n || 0);
return n < 1 ? "" : (n === 1 ? "1 figure" : n.toLocaleString("en-US") + " figures") + (of ? " of " + of : "") + (n === 1 ? " differs" : " differ") + " from the file: the app\u2019s own " + (n === 1 ? "stands" : "stand") + ", in the cells, the totals and the charts.";
}
return { sheets, tongued, formulas, stoodFm, formulasAll, formulasWhy, rowsOld, tongueSaid, namesOld, macros, formulasSaid, formulasOther };
}
var names = { cutSourcesColumnsChangesHeadings: { sourcesRules, workbookFormulas } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sources-columns-changes-headings.ts", "carried": ["cutSourcesColumnsChangesHeadings"], "dropped": [], "where": [] });
})();
(function(){var a=(window.PORTAL=window.PORTAL||{});var I=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function b(a,b){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b);}
function aN(a){return/^[a-z0-9][a-z0-9-]{1,40}$/.test(String(a||""));}
function cp(b){var a=/^page-([a-z0-9]{4,12})$/.exec(String(b||""));return a?a[1]:"";}
function bp(a){a=a||{};var c=a.own&&aN(a.own.id)?{id:String(a.own.id),name:b(a.own.name,80)}:null,e={},d=[];if(c)e[c.id]=1;(Array.isArray(a.far)?a.far:[]).forEach(function(a){if(!a||!aN(a.id)||e[a.id])return;e[a.id]=1;d.push({id:String(a.id),name:b(a.name,80)||String(a.id)});});var f=d.map(function(a){return a.name;}).join(", ");return{on:c?c.id:null,from:d,line:d.length?(c?"Also figures from: ":"Figures from: ")+f:""};}
function U(c){var b=typeof c==="number"?c:Date.parse(String(c||"")),a=new Date(b);return!isFinite(b)||!b||isNaN(a)?"":a.getDate()+" "+I[a.getMonth()]+" "+a.getFullYear();}
function aU(a){a=Math.max(0,Math.floor(+a||0));return a.toLocaleString("en-US")+(a===1?" row":" rows");}
function aP(c){var d=b(c.file,200),e=Math.max(0,Math.floor(+c.rows||0)),a=U(c.when);return[d,aU(e),a?"loaded "+a:""];}
function aE(c){c=c||{};var e=c.w&&c.w.on?c.w:null;var g=aP(c).filter(function(a){return a;}).join(" · ");var d={},h=(Array.isArray(c.pages)?c.pages:[]).filter(function(a){if(!a||!a.key||d[a.key])return false;d[a.key]=1;return true;}).map(function(a){return{key:String(a.key),name:b(a.name,80)||String(a.key)};});var f="";if(e&&a.watch&&a.watch.line)f=a.watch.line(e);return{name:b(c.name,80),meta:g,pages:h,watch:f};}
function bB(k,n,g,c){if(!k||!Array.isArray(k.cols))return null;c=c||{};var a=k.cols.filter(function(a){return a&&a.key===String(n);})[0];if(!a)return null;var l=g&&g.by?g.by:g||{},b=l[a.key]||null;var f=c.count||function(a){return String(a);},h=c.figure||function(b,a){return String(a);},j=c.month||function(a){return String(a);};var e=Object.prototype.hasOwnProperty.call(a,"own"),i=e&&W[a.kind]!==1?null:H.filter(function(a){return!e||W[a[0]]===1;}).map(function(b){return{kind:b[0],words:b[1],icon:b[2],on:b[0]===a.kind&&!a.over};});if(i&&e&&a.div)i.push({kind:t[0],words:t[1],icon:t[2],on:!!a.over});var d=[];if(b){d.push({k:"given",words:"Values",value:f(b.given)},{k:"filled",words:"Filled",value:cr(b.given,b.given+b.empty)},Object.assign({k:"empty",words:"Empty",value:f(b.empty)},aY(a,"empty",b.empty,c.checks)),{k:"distinct",words:"Different",value:f(b.distinct)});if((a.kind==="sum"||a.kind==="avg")&&b.min!=null)d.push({k:"min",words:"Smallest",value:h(a.key,b.min)},{k:"max",words:"Largest",value:h(a.key,b.max)},{k:"mean",words:"Average",value:h(a.key,b.mean)});if(a.kind==="month"&&b.first)d.push({k:"first",words:"First",value:j(b.first)},{k:"last",words:"Last",value:j(b.last)});}
var m=(Array.isArray(c.checks)?c.checks:[]).filter(function(b){return b&&b.col===a.key;});return{key:a.key,name:a.label,kind:a.kind,over:!!a.over,what:a.what,icon:a.icon,own:e,kinds:i,facts:d,checks:m};}
function bI(a,b,name){var c=function(a){return String(Math.round(+a||0)).replace(/\B(?=(\d{3})+$)/g,",");};return a!=="{n}"&&(!(b>0)||a>=b)?"all of "+name:(a==="{n}"?a:c(a))+" of "+c(b)+(b===1?" row":" rows")+" of "+name+" found";}
function cr(c,b){var a=b?c/b*100:0;return!a||a>=1?Math.floor(a)+"%":"under 1%";}
var bf={dim:[["filled","distinct","empty"],[["twice"],["short","long"]]],fig:[["min","max","mean","filled","distinct","empty"],[["filled","total","mid"]]],month:[["first","last","filled","distinct","empty"],[["distinct","empty"]]]};function ce(e,g){var d=bf[e==="month"?e:ae(e)==="fig"?"fig":"dim"],a={},c={};(g||[]).forEach(function(b){a[b.k]=b;});var f=function(b,d){return b.filter(function(b){return a[b]&&!c[b];}).slice(0,d).map(function(b){c[b]=1;return a[b];});},h=f(d[0],3),b=[];d[1].forEach(function(a){if(!b.length)b=f(a,2);});return{tiles:h,line:b,rest:(g||[]).filter(function(a){return!c[a.k];})};}
function aY(c,b,f,d){if(!f)return{};var e=b==="empty"?(c.kind==="month"?"date":"given"):b==="twice"?"unique":"";var a=(Array.isArray(d)?d:[]).filter(function(a){return a&&a.col===c.key&&a.kind===e&&a.n;})[0];return a?{check:a.id}:{show:b};}
function bL(i,j,g,a,e){var c=(i&&Array.isArray(i.cols)?i.cols:[]).filter(function(a){return a&&a.key===String(j);})[0],f=[];if(!c||!g||!a)return f;e=e||{};var d=e.count||String,h=e.figure||function(b,a){return String(a);};var b=function(b,h,g,a,d){f.push(Object.assign({k:b,words:h,value:g},a?aY(c,a,d,e.checks):{}));};if(c.kind==="dim"){if(a.id)b("twice","More than once",d(a.twice.n),"twice",a.twice.n);if(a.shortest.length!==a.longest.length){b("short","Shortest",a.shortest);b("long","Longest",a.longest);f.slice(-2).forEach(function(a){a.mine=true;});}}else if(c.kind!=="month"&&g.given){if(a.total!=null)b("total","Total",h(c.key,a.total));b("mid","Middle value",h(c.key,a.mid));b("zero","Zero",d(g.zero));b("below","Below zero",d(g.below));if(a.far)b("far","Far off",d(a.far.n),"far",a.far.n);}
if(a.words)b("words","Words, no figure",d(a.words),"words",a.words);return f;}
function d(a,b){return!!a&&Object.prototype.hasOwnProperty.call(a,b);}
function i(a){return(a.kind==="calc"||a.kind==="fm"?"f":"g")+a.id;}
function D(b){var a=[];String(b).replace(/"(?:[^"]|"")*"|\{([^{}<:^]+)[<:^]?\}/g,function(c,b){if(b&&a.indexOf(b)<0)a.push(b);return c;});return a;}
function cA(b,a){return!a?"":a.kind==="fm"?a.fm:a.kind==="calc"?"={"+a.a+"}"+a.op+(a.b?"{"+a.b+"}":a.num<0?"("+a.num+")":String(a.num)):"";}
function bu(c,a){if(!a||a.kind==="fm")return a?a.fm:"";if(a.kind!=="calc")return"";var h=c.cols.indexOf(a.a),d=a.b?c.cols.indexOf(a.b):-1,g=Array.isArray(c.rows)?c.rows:[];if(h<0||(a.b?d<0:typeof a.num!=="number"))return"";var f="{"+a.a+"}",b=a.b?"{"+a.b+"}":a.num<0?"("+a.num+")":String(a.num),e=f+a.op+b;if(a.op==="/"&&d>=0&&g.some(function(a){return a[d]===0;}))e="IF(COUNT("+f+","+b+')<2,"",IF('+b+'=0,"",'+e+"))";return"="+e;}
function aM(a){return a.kind==="fm"?D(a.fm):[a.of,a.kind==="calc"?a.a:null,a.kind==="calc"?a.b:null].filter(Boolean).map(String);}
function aO(e,f){var a={},d=[],c=(e.calc||[]).filter(function(a){return a&&a.id&&a.name;}),b=true;f.forEach(function(b){a[b]=1;});while(b){b=false;c=c.filter(function(c){if(f.indexOf(i(c))>=0)return false;if(!aM(c).some(function(b){return a[b]||a[h(e,b)];}))return true;a[i(c)]=1;d.push(c);b=true;return false;});}
return d;}
function da(a,d){var b=aO(a,d).filter(function(a){return a.kind==="fm";});if(!b.length)return;var c=Object.assign({},a.made);b.forEach(function(a){delete c[a.id];});a.made=c;a.calc=a.calc.map(function(a){return b.indexOf(a)<0?a:au(a);});}
function au(b){var a=Object.assign({},b);if(a.is==="avg")a.avg=1;delete a.is;return a;}
function _(a,b,c){return D(b.fm).every(function(d){return(a.cols||[]).indexOf(h(a,d))>=0||(a.calc||[]).some(function(e){return e&&e!==b&&e.id&&e.name&&i(e)===d&&((c||0)>20||(e.kind==="fm"?_(a,e,(c||0)+1):aM(e).every(function(b){return(a.cols||[]).indexOf(h(a,b))>=0;})));});});}
function bC(d,a){var b=function(a){return a.toLocaleString("en-US");},c=function(a){return{n:String(a)};};if(d==="group")return a&&a.a&&a.b?["Puts several values of one column under one name, for example ",c(a.a)," and ",c(a.b)," as one group."]:["Puts several values of one column under one name."];if(d==="band")return a&&a.lo?["Sorts a figure into ranges, for example ",c(a.label)," under ",b(a.lo),", ",b(a.lo)," to ",b(a.hi),", and more."]:["Sorts a figure into ranges."];return[];}
var aq={"+":" plus ","-":" minus ","*":" times ","/":" divided by "};function bX(f,p){var a=(f&&Array.isArray(f.calc)?f.calc:[]).filter(function(a){return a&&a.id&&a.name&&i(a)===String(p);})[0];if(!a)return null;var m=(q(f)||{}).labels||{},j=function(a){return b(m[a]==null?a:m[a],120);},g=function(a){return{n:String(a)};},c={kind:a.kind,say:[],made:[],rest:"",reads:[]};if(a.kind==="group"){var k={};Object.keys(a.map||{}).forEach(function(e){var b=String(a.map[e]);if(!d(k,b)){k[b]=[];c.made.push({name:b,of:k[b]});}k[b].push(e);});c.say=["Puts the values of ",g(j(a.of))," into ",c.made.length===1?"1 group.":c.made.length+" groups."];c.rest=a.rest?String(a.rest):"";c.reads=[String(a.of)];}else if(a.kind==="band"){var n=Array.isArray(a.edges)?a.edges:[];if(n.length)c.made=aR(n,a.nl).map(function(a){return{name:a,of:[]};});c.say=["Sorts ",g(j(a.of))," into ",c.made.length+" ranges."];c.reads=[String(a.of)];}else if(a.kind==="fm"){var l={};f.calc.forEach(function(a){if(a&&a.id&&a.name)l[i(a)]=a.name;});c.reads=D(a.fm).map(function(a){return d(l,a)?a:h(f,a)||a;});var o={":":", every row","<":", the row above","^":", so far"},e="";c.say=["Worked out for every row: "];a.fm.replace(/"(?:[^"]|"")*"|\{([^{}<:^]+)([<:^]?)\}|[^"{]+|["{]/g,function(b,a,i){if(!a){e+=b;return b;}a=d(l,a)?l[a]:j(h(f,a)||a);e+="["+a;if(i){c.say.push(g(e),o[i]);e="";}e+="]";return b;});if(e)c.say.push(g(e));}else{c.say=[g(j(a.a)),aq[a.op]||aq["/"],a.b?g(j(a.b)):(+a.num||0).toLocaleString("en-US",{maximumFractionDigits:10}),", worked out for every row."];c.reads=[String(a.a)].concat(a.b&&a.b!==a.a?[String(a.b)]:[]);}
return c;}
function cq(a,h,f,g){var b=-1;(a&&Array.isArray(a.cols)?a.cols:[]).forEach(function(a,c){if(a&&a.key===String(h))b=c;});if(b<0)return null;var c=a.cols[b],e=d(c,"own");return{at:b+1,of:a.cols.length,was:c.was||"",own:e,file:e?"":a.file||"Typed or pasted figures",same:(Array.isArray(f)?f:[]).filter(function(a){return a.on.some(function(a){return a.a===c.key;})&&!(g||[]).some(function(b){return b.id===a.id;});}).map(function(a){return{id:a.id,name:a.title};})};}
var bo={id:1,tab:1,title:1,name:1,memo:1,uname:1,unit:1,lead:1,alt:1,src:1,t:1,lt:1,words:1,text:1},bn={spark:1,fcast:1,bridge:1};function s(a,c,e,b,f){if(typeof a==="string"){if(d(c,a))b[e]=1;return;}
if(!a||typeof a!=="object"||f>16)return;if(Array.isArray(a)){a.forEach(function(a){s(a,c,e,b,f+1);});return;}
if(f&&typeof a.from==="string")return;if(c.month&&(d(bn,a.form)||a.chg))b[e]=1;Object.keys(a).forEach(function(h){if(d(bo,h))return;var g=a[h];if((h==="f"||h==="F"||h==="only")&&g&&typeof g==="object"&&!Array.isArray(g)){Object.keys(g).forEach(function(a){if(d(c,a)&&g[a])b.filter=1;});if(h==="f"&&g.F)s({F:g.F},c,e,b,f+1);if(c.month&&Array.isArray(g.months)&&g.months.length)b.filter=1;return;}
if(d(c,h)&&g)b[e]=1;s(g,c,e,b,f+1);});}
function G(a){return["measure","grouping","filter"].filter(function(b){return a[b];});}
function T(b,c,e){if(!b||typeof b!=="object"||e>16)return;if(Array.isArray(b)){b.forEach(function(a){T(a,c,e+1);});return;}
if(Array.isArray(b.rows)&&a.formula){var d={};b.rows.forEach(function(b){(Array.isArray(b)?b:[]).forEach(function(b){if(b&&b.fm)a.formula.fars(b.fm).forEach(function(a){(d[a[0]]=d[a[0]]||{})[a[1]]=1;});});});Object.keys(d).forEach(function(a){c({is:"table",page:"page-"+a,x:b,keys:d[a]});});}
if(typeof b.from==="string")c({is:"chart",page:b.from,x:b});if(b.ln&&typeof b.ln==="object")c({is:"table",page:"page-"+b.ln.s,x:b});Object.keys(b).forEach(function(a){T(b[a],c,e+1);});}
function bQ(c,b){var a={};T(c,function(d){if(b&&!(d.keys&&d.keys["!"]))return;var c=/^page-([a-z0-9]{4,12})$/.exec(d.page);if(c)a[c[1]]=(a[c[1]]||0)+1;},0);return a;}
function db(r,e,g){e=String(e);g=g||{};var o=(r&&Array.isArray(r.cols)?r.cols:[]).filter(function(a){return a&&a.key===e;})[0];if(!o)return null;var c=g.recs||{},j=x(r.id,c)[0],f={dashboards:[],places:[],joins:[],columns:[],formulas:[],none:true},k=o.kind==="sum"||o.kind==="avg"?"measure":"grouping";if(j==null)return f;var n=function(b){var a=c[b];return a&&a.of&&c[a.of]?String(a.of):String(b);},l=c[j],p={},m={};var y=(Array.isArray(g.pages)?g.pages:[]).filter(function(a){return a&&c[a.id];});y.forEach(function(a){p[a.id]=b(a.name,120);});ak(j,c).forEach(function(d){var b={},a=n(d);if(a===j)b[e]=1;(c[a]&&Array.isArray(c[a].links)?c[a].links:[]).forEach(function(a){if(a&&n(a.to)===j)b["j"+a.id+"_"+e]=1;});m["page-"+d]=b;});var q=function(a){return(g.open&&Array.isArray(g.open[a])?g.open[a]:[]);};var t=function(b,a,c){if(a&&a.std)a=q(b.replace(/^page-/,"")).filter(function(b){return b&&b.id===a.std;})[0];if(a&&a.kpi&&m[b])s(a.kpi,m[b],k,c,0);};var u=function(b,a){T(b,function(b){var c=m[b.page];if(c&&(b.keys?b.keys[e]:b.is==="chart"||c[e]))a(b);},0);};y.forEach(function(i){if(i.alone)return;var w="page-"+i.id,n=m[w]||{},h=g.kept&&g.kept[w]||{},x=[],j={},z=[],y=Array.isArray(h.views)?h.views:Array.isArray(h.items)?[{items:h.items}]:[];var a=y.filter(function(a){return a&&(h.v>=3?!!a.id&&a.id===h.star:a.name===h.cur);})[0]||(Array.isArray(h.views)?null:y[0])||null;var D=function(a){var b={};if(!a||typeof a!=="object")return b;if(a.type!=="far"){var c=a.type?null:q(i.id).filter(function(b){return b.id===a.id;})[0];s(c?c.kpi:a,n,k,b,0);}
u(a,function(a){if(a.is==="table")b[k]=1;else t(a.page,a.x,b);});return b;};(a?a.items||[]:q(i.id).map(function(a){return Object.assign({type:"kpi",name:a.name},a.kpi,{id:a.id});})).concat(Array.isArray(h.inbox)?h.inbox:[]).forEach(function(a){var e=D(a),c=b(a&&a.tab,60);if(!G(e).length)return;if(a.type!=="kpi"&&!a.kpi)a=Object.assign({},q(i.id).filter(function(b){return b.id===a.id;})[0],a);z.push(b(a.title||a.name||(a.kpi&&a.kpi.title),120));if(!d(j,c)){j[c]={};x.push(c);}Object.keys(e).forEach(function(a){j[c][a]=1;});});var E=n[e]&&k==="grouping",v=null,B=c[i.id].of?c[i.id]:l,r=false;if(E){v=a&&Array.isArray(a.shown)?a.shown:Array.isArray(B.filters)?B.filters.concat(d(o,"own")?[e]:[]):null;r=!v||v.indexOf(e)>=0||(e==="month"&&!(a&&Array.isArray(a.shown)));}
if(a&&a.f){var A={};s({f:a.f},n,k,A,0);if(A.filter)r=true;}
var C=y.filter(function(b){if(!b||b===a)return false;if((b.items||[]).some(function(a){return G(D(a)).length;}))return true;var c={};s({f:b.f||null,shown:b.shown||null},n,k,c,0);return G(c).length>0;}).map(function(a){return b(a.name,80);});if(x.length||r||C.length)f.dashboards.push({key:w,name:p[i.id],tabs:x.map(function(a){return{tab:a,as:G(j[a])};}),filter:r,views:C,charts:z});});(Array.isArray(g.places)?g.places:[]).forEach(function(c){var d=[],e={};if(!c)return;u(c.v,function(c){var f={};if(c.is==="table")f[k]=1;else t(c.page,c.x,f);if(!G(f).length)return;var g={is:c.is,name:b(c.x.name||(c.x.kpi&&(a.farTitle?a.farTitle(c.x):c.x.kpi.title)),120)},h=g.is+g.name;if(!e[h]){e[h]=1;d.push(g);}});if(d.length)f.places.push({href:String(c.href),name:b(c.name,120),doc:b(c.doc,120),what:d});});var w={},v=function(a){a=n(a);if(c[a]&&a!==j&&!w[a]){w[a]=1;f.joins.push({id:a,name:p[a]||b(c[a].title,120)});}};(Array.isArray(l.links)?l.links:[]).forEach(function(a){if(a&&a.a===e)v(a.to);});Object.keys(c).forEach(function(a){if(c[a]&&!c[a].of)(Array.isArray(c[a].links)?c[a].links:[]).forEach(function(b){if(b&&b.b===e&&n(b.to)===j)v(a);});});(Array.isArray(l.calc)?l.calc:[]).forEach(function(a){if(a&&a.id&&a.name&&(a.of===e||a.a===e||a.b===e||(a.kind==="fm"&&D(a.fm).some(function(a){return a===e||h(l,a)===e;})))&&r.cols.some(function(b){return b.key===i(a);}))f.columns.push({key:i(a),name:b(a.name,120)});});aS(j,c,e).forEach(function(a){f.formulas.push({id:a.id,name:p[a.id]||a.name,cols:a.cols});});if(g.unread)f.unread=1;f.none=!(f.formulas.length||f.dashboards.length||f.places.length||f.joins.length||f.columns.length);return f;}
function cn(c){var e=c?c.dashboards:[],a=e.filter(function(a){return a.charts.length;})[0]||e[0],d=c&&c.places[0],b="";if(a&&a.charts.length)b=(a.charts[0]?"The chart \u201c"+a.charts[0]+"\u201d on ":"A chart on ")+a.name;else if(d)b=(d.what[0].name?"The chart \u201c"+d.what[0].name+"\u201d on ":"A chart or a table on ")+d.name;else if(a)b=a.filter?"A filter of "+a.name:"The saved view \u201c"+a.views[0]+"\u201d of "+a.name;return b?b+" would lose this column.":c&&c.unread?X:"";}
function ch(c,d){var a=function(a){return p(Object.assign({},a,{rows:{n:0,parts:0}})).cols;},b=a(d);return a(c).filter(function(a){return b.indexOf(a)<0;});}
function bA(c,d){var a=(c&&Array.isArray(c.cols)?c.cols:[]).filter(function(a){return a&&a.key===String(d);})[0],b=[];if(!a)return b;if(a.edits)b.push({k:"cells",n:a.edits});if(a.was)b.push({k:"was",name:a.was});if(a.fresh)b.push({k:"fresh"});if(a.missing)b.push({k:"missing"});return b;}
var H=[["month","Month",["M4 6h16v14H4z","M4 10h16","M8 3v5","M16 3v5"]],["dim","Grouping",["M3 12l8.5-8.5H20v8.5L11.5 20.5z","M15.5 8.5h.01"]],["sum","Figure, added up",["M17 5H7l6 7-6 7h10"]],["avg","Figure, averaged",["M4 18h16","M6 14l4-5 4 3 4-6"]],["off","Left out",["M3 3l18 18","M10.6 6.1A9.7 9.7 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-2.6 3.2","M6.6 6.6C4.2 8.2 3 12 3 12s4 6 9 6a8.7 8.7 0 0 0 4.4-1.2"]]];var t=["div","Figure, divided",["M12 5.500v.01","M5 12h14","M12 18.500v.01"]];var W={sum:1,avg:1};var ao=[["month","Month"],["dim","Grouping"],["fig","Figure"],["off","Left out"]];function ae(a){return a==="sum"||a==="avg"||a==="div"?"fig":a;}
function cc(e,a){var d=String(a.q||"").toLowerCase().replace(/\s+/g," ").trim(),b=H.map(function(a){return a[0];});b.splice(b.indexOf("avg")+1,0,"div");var c=e.map(function(a,b){return{c:a,i:b};}).filter(function(b){return(!a.only||ae(b.c.kind)===a.only)&&(!d||[b.c.label].concat(b.c.vals).some(function(a){return String(a).toLowerCase().indexOf(d)>=0;}));});if(a.sort)c.sort(function(c,d){return(a.sort==="kind"?b.indexOf(c.c.kind)-b.indexOf(d.c.kind):(a.sort==="za"?-1:1)*c.c.label.localeCompare(d.c.label,undefined,{numeric:true,sensitivity:"base"}))||c.i-d.i;});return c.map(function(a){return a.c;});}
function cb(b){var a={};ao.forEach(function(b){a[b[0]]=0;});b.forEach(function(b){a[ae(b)]++;});return a;}
function R(a){a=String(a||"");return/^[a-z0-9]{4,12}$/.test(a)?"data-"+a:"";}
function ad(b){var a=/^#?data-([a-z0-9]{4,12})$/.exec(String(b||""));return a?a[1]:"";}
var c=a.cutSourcesColumnsChangesHeadings.sourcesRules({ownKey:i,keyNow:h,renamed:q,fmStands:_,perKept:aj,written:A,page:function(){return!!(a.ingest&&a.ingest.page);},rated:function(name,b){return a.ingest.page.rated(name,b);},signed:function(b){return a.names&&!!a.names.sign(b);},namesAt:function(b){return a.ingest&&a.ingest.page&&a.ingest.page.namesAt?a.ingest.page.namesAt(b):0;},wides:function(){return!!(a.formula&&a.formula.wide);},wide:function(b){return a.formula.wide(b);},before:function(b){return a.formula.before(b);},colAZ:function(b){return a.formula.colAZ(b);},first:function(b,c){return a.inserts.first(b,c);},once:function(d,c,b){return a.ledger&&a.ledger.once?a.ledger.once(d,c,b):b();},datarules:function(){return a.datarules?{check:a.datarules.check,clean:a.datarules.clean,health:a.datarules.health}:null;}});var aR=c.ranges,df=c.chosen,dg=c.hand,cw=c.perOf,cv=c.perMade,aB=c.handKind,b8=c.isRate,cz=c.ratio,bM=c.divided,p=c.derive,aF=c.links,de=c.beside,br=c.alike,bN=c.edits,w=c.labelled,cx=c.piled,cy=c.piledSaid,bi=c.PILED,bj=c.PILED_ADD,bk=c.PILED_DOWN,c8=c.twins,bs=c.anewHolds,c9=c.twinsSaid,b3=c.headLow,aV=c.rowsAt,E=c.headAt,cd=c.laidOver,bR=c.fillsKept,cD=c.refilled,cH=c.sameFormula,b2=c.headFirst,b4=c.headRow,b5=c.headless,bO=c.editsKept,bP=c.editsSaid,L=c.edited,be=c.KEEP_MINE,cE=c.replaceSaid,az=c.editedSaid,bv=c.brief,bw=c.briefOf,S=c.rowsOf,b9=c.issuesOf,b6=c.health,ac=c.healthOf;function cu(b,n,o){var h=a.ingest.page,g=function(a){return/^f/.test(a);},i=function(){var a=(b.look&&b.look.per)||{};return(b.avg||[]).concat(Object.keys(a).filter(function(b){return g(b)&&a[b]&1;})).sort().join();};var m=i(),l=(b.look&&b.look.per)||{},j=h.bare(b),e=Object.assign({},n),f=e.per||{},c={},k=o?l:f;if(j.avg)b.avg=j.avg;else delete b.avg;b.look=Object.assign(e,{per:c});Object.keys(k).forEach(function(a){if(k[a]&2&&!g(a)&&d(b.kinds||{},String((b.labels||{})[a])))c[a]=2;});Object.keys(f).forEach(function(a){if(f[a]&1&&!aB(b,a)&&(g(a)||((b.sums||[]).indexOf(a)>=0&&(b.avg||[]).indexOf(a)<0)))c[a]=c[a]|1;});if(!Object.keys(c).length)delete e.per;if(!Object.keys(e).length)delete b.look;h.noted(b);return i()!==m;}
function b7(a){var d=Array.isArray(a.sums)?a.sums:[],b=Array.isArray(a.avg)?a.avg.filter(function(b){return!(a.over||{})[b];}):[],c=a.dims?Object.keys(a.dims).length:0;return[d.length+(d.length===1?" figure":" figures")+(b.length?" ("+b.length+" averaged)":""),c+(c===1?" grouping":" groupings"),a.month?"by month":"no month"].join(" \u00b7 ");}
function ax(a){var c=a.own||{},f=Array.isArray(a.sums)?a.sums:[],d=Array.isArray(a.avg)?a.avg:[],e=a.labels||{};return a.cols.map(function(g){var j=a.month&&g===a.month?"month":f.indexOf(g)>=0?(d.indexOf(g)>=0?"avg":"sum"):"dim",i=H.filter(function(a){return a[0]===j;})[0].slice();var h={key:String(g),label:b(e[g],120)||String(g),kind:j,what:i[1],icon:i[2]};if(j==="avg"&&a.over&&a.over[g]){h.over=true;h.what=i[1]=t[1];h.icon=t[2];}if(a.divs&&a.divs[g])h.div=true;if(Object.prototype.hasOwnProperty.call(c,g)){h.own=c[g];h.what=i[1]+", a column of your own";}
return h;});}
function cC(d){d=d||{};var l=d.page||{},c=d.data||{},o=ad(R(l.id));if(!o||!Array.isArray(c.cols)||!(c.cols.length||d.fresh||(c.source&&c.source.whole)))return null;var g=ah(c),f=c,E=c.labels||{};c=q(c);if(Array.isArray(c.calc)&&c.calc.length&&Array.isArray(c.sums)&&c.dims&&c.labels){if(Array.isArray(c.rows)){var B={},n;for(n in c)if(Object.prototype.hasOwnProperty.call(c,n))B[n]=n==="rows"?{n:c.rows.length,parts:0}:c[n];c=B;}c=p(c);}
var x=S(c);var i=/^(Typed|Pasted) figures/.test(String(l.file||""))?"":b(l.file,200),I=!!c.typed||!i;var m=ax(c);m.forEach(function(a){if(g[a.key]&&ag(f,g,a.key))a.was=b(E[a.key],120);});var s=f.source||{},A=i&&s.edits&&s.edits.by||{},C=function(a,b){return Array.isArray(a)&&a.indexOf(b)>=0;},H=function(a){return Object.prototype.hasOwnProperty.call(a,"own");};m.forEach(function(a){if(H(a))return;if(+A[a.key]>0)a.edits=Math.floor(+A[a.key]);if(C(s.fresh,a.key))a.fresh=true;else if(C(s.missing,a.key))a.missing=true;});var u=c.source&&U(c.source.loaded)?c.source.loaded:l.when;var j=aE({name:l.title,file:i,rows:x,when:u,w:d.w,pages:d.pages}),D=aP({file:i||"Typed or pasted figures",rows:x,when:u});D.splice(2,0,m.length+(m.length===1?" column":" columns"));var r=Math.max(0,Math.floor(+d.far||0));var G=b7(c);var z=at(l);if(z)j.pages=j.pages.filter(function(a){return a.key!=="page-"+o;});var F=a$(o,d.recs,{own:!z,far:r,tabs:d.tabs,unread:d.unread});var t=a.datarules,v=t?t.clean(f.checks):[],w=v.length&&Array.isArray(f.rows)&&typeof d.check==="function"?d.check(Array.isArray(c.rows)?c:null,v):null;var y=[];(Array.isArray(f.reads)?f.reads:[]).forEach(function(a){var c=(d.recs||{})[a.to],f=y.filter(function(b){return b.at===a.at&&b.to===a.to;})[0],g=c?h(c,a.key):"",e=g?ai(a.to,c.title,c).cols.filter(function(a){return a.key===g;})[0]:null;if(!f)y.push(f={at:a.at,to:a.to,name:c?b(c.title,120):b(a.name,120),route:c?R(a.to):"",cols:[]});if(e||a.head)f.cols.push(e?e.label:b(a.head,120));});return{reads:y,checks:v,issues:w,health:w?t.health(w):null,alone:z,none:d.fresh?"Not saved yet.":j.pages.length?"":"No dashboard draws on this yet.",fresh:!!d.fresh,zeroed:bb(f),id:o,name:j.name,holds:G,file:i,typed:I,rows:x,cols:m,when:U(u),watch:j.watch,meta:D.filter(function(a){return a;}).join(" · "),links:aF(c,d.at),renamed:Object.keys(g).map(function(a){return{key:a,from:g[a].from,to:g[a].to,waits:!ag(f,g,a)&&!(f.cols.indexOf(a)>=0&&k(e(E[a]))===k(g[a].to))};}),used:j.pages,also:r?(r===1?"a chart on a slide or another page":r+" charts on slides or other pages"):"",route:R(o),state:d.recs?F.state:"",stateSaid:d.recs?a_(F):[],edits:i?L(f):0,edited:i?az(L(f)):""};}
function a$(g,b,d){b=b||{};d=d||{};var c=x(g,b)[0],a={state:"draft",dashboards:[],linked:[],elsewhere:Math.max(0,Math.floor(+d.far||0))};if(d.unread)a.unread=1;if(c==null)return a;if(d.own)a.dashboards.push(c);var f=d.tabs||[],e=function(a){var d=b[a]&&b[a].of?String(b[a].of):a;return d!==c&&f.indexOf(d)>=0&&x(a,b,true).indexOf(c)<0;};ak(c,b).forEach(function(d){if(d===c||e(d))return;(b[d]&&b[d].of?a.dashboards:a.linked).push(d);});if(a.dashboards.length||a.linked.length||a.elsewhere||a.unread)a.state="use";return a;}
var X="Your slides have not been read yet, and a chart on one may draw on this.";function a_(e){if(!e||e.state!=="use")return["Draft: nothing draws on this yet, so you can change anything."];var b=e.dashboards.length,d=e.linked.length,c=e.elsewhere,a=[];if(!(b+d+c))return[X];if(b)a.push(b===1?"1 dashboard":b+" dashboards");if(d)a.push(d===1?"1 linked data source":d+" linked data sources");if(c)a.push(c===1?"a chart on a slide or another page":c+" charts on slides or other pages");var f=["In use:"," "];a.forEach(function(c,b){if(b)f.push(b===a.length-1?" and ":", ");f.push(c);});return f.concat([" ",b+d+c===1?"draws on this.":"draw on this."]);}
function aT(e,b){var a=Object.keys(b||{}).filter(function(a){return/_$/.test(a);});function d(d){if(Object.prototype.hasOwnProperty.call(b,d))return b[d];for(var c=0;c<a.length;c++)if(d.indexOf(a[c])===0)return b[a[c]]+d.slice(a[c].length);return d;}
function c(a){if(typeof a==="string")return d(a);if(Array.isArray(a))return a.map(c);if(!a||typeof a!=="object")return a;var b={};Object.keys(a).forEach(function(e){b[d(e)]=c(a[e]);});return b;}
return a.length||Object.keys(b||{}).length?c(e):e;}
function bq(c,a){c=c||{};a=a||{};var n=(Array.isArray(a.calc)?a.calc:[]).filter(function(a){return a&&a.id&&a.name;}),r=(Array.isArray(a.links)?a.links:[]).filter(function(a){return a&&a.id;});if(!n.length&&!r.length&&a.calc==null&&a.calcN==null&&a.links==null)return{base:c,own:a,keys:{},moved:false};var k=function(a){return JSON.parse(JSON.stringify(a));},p=function(b,a){return b.some(function(b){return b&&b.id===a;});};var o=function(b){var a={};Object.keys(b).sort().forEach(function(c){if(c!=="id"&&c!=="name")a[c]=b[c];});return JSON.stringify(a);},m=i;var e=k(Array.isArray(c.calc)?c.calc:[]),g=k(Array.isArray(c.links)?c.links:[]),l={},s=b(a.title,60);var h=Math.max(0,Math.floor(+c.calcN||0),Math.floor(+a.calcN||0));e.concat(n).forEach(function(b){var a=/^c(\d+)$/.exec(String(b&&b.id));if(a)h=Math.max(h,+a[1]);});var q=function(a){return b(a.name+(s?" ("+s+")":" (2)"),100);};n.forEach(function(a){var b=e.filter(function(b){return b&&o(b)===o(a)&&(b.name===a.name||b.name===q(a));})[0],c=m(a);a=k(a);if(b)a=b;else{if(e.some(function(b){return b&&String(b.name).toLowerCase()===String(a.name).toLowerCase();}))a.name=q(a);if(p(e,a.id))a.id="c"+(++h);e.push(a);}
if(m(a)!==c)l[c]=m(a);});r.forEach(function(a){var b=g.filter(function(b){return b&&b.to===a.to&&b.a===a.a&&b.b===a.b;})[0],c=a.id;a=k(a);if(b)a=b;else{while(p(g,a.id))a.id+="b";g.push(a);}
if(a.id!==c)l["j"+c+"_"]="j"+a.id+"_";});var f={},j={},d;for(d in c)if(Object.prototype.hasOwnProperty.call(c,d))f[d]=c[d];for(d in a)if(Object.prototype.hasOwnProperty.call(a,d)&&d!=="calc"&&d!=="calcN"&&d!=="links")j[d]=a[d];if(e.length||c.calc)f.calc=e;if(h||c.calcN!=null)f.calcN=h;if(g.length||c.links)f.links=g;["filters","charts","tpl"].forEach(function(a){if(j[a]!=null)j[a]=aT(j[a],l);});return{base:f,own:j,keys:l,moved:true};}
function e(a){return String(a==null?"":a).replace(/[\u00ad\u200b-\u200f\u2060-\u2064\ufeff]/g,"").replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,60);}
function k(a){return String(a==null?"":a).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu,"");}
function ah(h){var c={},b=h&&h.names,a,f=0;if(!b||typeof b!=="object")return c;for(a in b)if(Object.prototype.hasOwnProperty.call(b,a)&&/^(month|[dm]\d{1,4})$/.test(a)&&b[a]&&f<200){var d=e(b[a].from),g=e(b[a].to);if(d&&g){c[a]={from:d,to:g};f++;}}
return c;}
function cm(d,f,g){var a=e(g),c=k(a),b=a&&d.filter(function(a){return a.key!==f&&k(a.label)===c;})[0];return{t:a,why:!a||/^=/.test(a)?"Give the column a name.":b?"This data source already has a column "+b.label+".":""};}
function ag(a,c,b){return Object.prototype.hasOwnProperty.call(a.labels||{},b)&&(!Array.isArray(a.cols)||a.cols.indexOf(b)>=0)&&k(e(a.labels[b]))===k(c[b].from);}
function q(a){if(!a||!a.labels)return a;var d=ah(a),e=Object.keys(d).filter(function(b){return ag(a,d,b);}),c={},b;if(!e.length)return a;for(b in a)if(Object.prototype.hasOwnProperty.call(a,b))c[b]=a[b];c.labels={};for(b in a.labels)c.labels[b]=a.labels[b];c.filed={};e.forEach(function(b){c.filed[b]=String(a.labels[b]);c.labels[b]=d[b].to;});return c;}
function ab(f,g,a){a=q(a)||{};var e=Array.isArray(a.sums)?a.sums:[],d=a.dims||{},c=a.labels||{};return{id:String(f),title:b(g,120),cols:(Array.isArray(a.cols)?a.cols:[]).map(function(b){return{key:String(b),label:c[b]==null?String(b):String(c[b]),kind:a.month&&b===a.month?"month":e.indexOf(b)>=0?"sum":d[b]?"dim":"off"};})};}
function cf(a,g){var d=function(a){return(a&&Array.isArray(a.cols)?a.cols:[]).map(function(a){a=a||{};return{key:String(a.key),label:e(a.label),kind:a.kind,h:k(a.label)};}).filter(function(a){return a.h;});};var f=d(a),c=[];(Array.isArray(g)?g:[]).forEach(function(e){if(!e||(a&&e.id===a.id))return;var g=Object.create(null),h=[];d(e).forEach(function(a){if(!g[a.h])g[a.h]=a;});f.forEach(function(a){var b=g[a.h];if(b&&a.kind==="dim"&&b.kind==="dim")h.push({a:a.key,b:b.key,label:a.label,as:[a.label,b.label]});});if(h.length)c.push({id:String(e.id),title:b(e.title,120),on:h});});return{offers:c};}
function co(c){if(!(c>0))return 0;var b=Math.pow(10,Math.floor(Math.log10(c))),a=c/b;return(a<1.5?1:a<3.5?2:a<7.5?5:10)*b;}
function bE(c,t){c=c||{};var g=c.dims&&typeof c.dims==="object"?c.dims:{},w=Array.isArray(c.sums)?c.sums:[],y=Array.isArray(c.avg)?c.avg:[],v=c.labels||{};var s=Array.isArray(c.cols)?c.cols:[],l=t&&typeof t==="object"?t:{},A=Array.isArray(c.rows)?c.rows.length:0;var u=function(a){return b(v[a]==null?a:v[a],120);};var q=s.filter(function(a){return Object.prototype.hasOwnProperty.call(g,a);});Object.keys(g).forEach(function(a){if(q.indexOf(a)<0)q.push(a);});var z=q.map(function(c,h){var b=l[c],d=b?b.distinct:Array.isArray(g[c])?g[c].length:0,e=b?b.given:A;var f=a.profile.id({distinct:d,given:e,unique:!!(b&&b.unique)});return{k:c,i:h,n:d,rank:f?2:d<2?1:0};}).sort(function(a,b){return a.rank-b.rank||a.n-b.n||a.i-b.i;});var p=z.map(function(a){return a.k;}),k=s.filter(function(a){return w.indexOf(a)>=0;});w.forEach(function(a){if(k.indexOf(a)<0)k.push(a);});var h=k.filter(function(a){return y.indexOf(a)<0;})[0]||k[0]||"",m={group:null,band:null};if(p.length){var i=p[0],n=l[i],x=(n&&Array.isArray(n.top)?n.top.map(function(a){return a.name;}):[]).concat(Array.isArray(g[i])?g[i]:[]).map(function(a){return b(a,60);}).filter(function(a,c,b){return a&&b.indexOf(a)===c;});m.group={key:i,label:u(i),a:x[0]||"",b:x[1]||""};}
if(h){var d=l[h],e=0,f=0;if(d&&isFinite(d.min)&&isFinite(d.max)&&d.max>d.min&&d.max>0){var o=d.min>0?d.min:0,r=d.max-o,j=co(r/4);e=Math.round((o+r/4)/j)*j;f=Math.round((o+r/2)/j)*j;if(f<=e)f=e+j;e=+e.toPrecision(12);f=+f.toPrecision(12);if(!(e>d.min&&f<d.max&&e>0)){e=0;f=0;}}
m.band={key:h,label:u(h),lo:e,hi:f};}
return{group:p,band:h,eg:m};}
function at(a){return!!a&&a.alone===true;}
function a7(name,f){var d=b(name,60)||"Dashboard",e={},c=d,a=1;(Array.isArray(f)?f:[]).forEach(function(a){e[String(a).toLowerCase()]=1;});while(e[c.toLowerCase()]){a++;c=d.slice(0,59-String(a).length)+" "+a;}
return c;}
function av(a){a=a||{};var h=Array.isArray(a.cols)&&a.labels?ax(a):[],g=Array.isArray(a.rows)?a.rows:[],e=Array.isArray(a.filters)?a.filters:null,d=a.dims||{};var f=h.map(function(a,l){var i=[],j={},f,c,k=a.kind==="dim"?(Array.isArray(d[a.key])?d[a.key]:[]):null;for(f=0;f<g.length&&f<200&&i.length<3;f++){c=g[f][l];if(k)c=k[c];c=b(c,40);if(c&&!j[c]){j[c]=1;i.push(c);}}
var h={key:a.key,label:a.label,kind:a.kind,auto:a.kind,sample:i,note:""};if(a.own)h.own=true;if(a.kind==="dim")h.filter=!e||e.indexOf(a.key)>=0;return h;});var c=function(a){return f.filter(function(b){return b.kind===a||(a==="sum"&&b.kind==="avg");}).map(function(a){return a.label;});};return{rows:S(a),month:c("month")[0]||"",sums:c("sum"),dims:c("dim"),cols:f};}
function bS(a,c){var b={};(Array.isArray(c)?c:[]).forEach(function(a){b[String(a)]=1;});return av(a).cols.filter(function(c){var d=(a&&a.dims||{})[c.key];return c.kind==="dim"&&!c.own&&!b[c.key]&&!(Array.isArray(d)&&d.length&&d.every(function(a){return a==="Not given";}));}).map(function(a){return a.key;});}
function c5(h,e){var c=[],d=[];e=e||{};(Array.isArray(h)?h:[]).forEach(function(e){if(!e||!ad(e.route))return;var f=ac(e.health);(e.older?d:c).push({id:String(e.id),name:b(e.name,80),meta:b(e.meta,400),watch:b(e.watch,200),health:f&&a.datarules?(e.healthAt?b(e.healthAt,60)+": ":"")+a.datarules.head(f):"",found:!!(f&&f.found),route:String(e.route),older:!!e.older,file:b(e.file,200),drawn:Math.max(0,Math.floor(+e.drawn||0)),alone:!!e.alone});if(Array.isArray(e.tabNames)&&e.tabNames.length)(e.older?d:c)[(e.older?d:c).length-1].tabs=e.tabNames.map(function(a){return b(a,60);});});var f=Math.max(0,Math.floor(+e.days||0)),g=Math.max(0,Math.floor(+e.max||0));return[{id:"mine",name:"Your figures",line:c.length?c.length+(c.length===1?" source":" sources")+", kept in this browser only":"",tiles:c},{id:"older",name:"Older sources",line:f&&g?"Not used for "+f+" days: kept whole and not counted among the "+g+". Nothing is removed unless you remove it.":"",tiles:d}].filter(function(a){return a.tiles.length;});}
function cj(b,c){var a=[{id:"open",name:"Open"}];if(!b||!c)return a;a.push({id:"copy",name:"Copy\u2026"});a.push({id:"versions",name:"Earlier versions"});if(b.older)a.push({id:"back",name:"Bring back"});a.push({id:"remove",name:"Remove",title:"Moves the source"+(b.older&&!b.alone?" and its dashboard":b.drawn===1?" and the dashboard drawn from it":b.drawn?" and the "+b.drawn+" dashboards drawn from it":"")+" to Recently deleted, for 30 days"});return a;}
function bT(a,c){var b=String(c||"").toLowerCase().split(/\s+/).filter(function(a){return a;});return(Array.isArray(a)?a:[]).filter(function(a){var c=(a.name+" "+a.file+" "+(a.tabs||[]).join(" ")).toLowerCase();return!b.some(function(a){return c.indexOf(a)<0;});});}
var J=/^[-+]?(?:(?:0|[1-9][0-9]*)(?:\.[0-9]*)?|\.[0-9]+)$/;function a8(a){return!!a&&Math.abs(a.v)<1e15;}
var an=new WeakMap();function cM(g){var e=a.cells.rules,b=e.tnum(g),f=a.SIGNS||{},c,d;if(!b){d=e.tdate(g);return!d||d.day||!d.time?null:{v:d.v,nf:{k:"dur"}};}
if(!(b.pre||b.suf||b.pct||b.grp)||!a8(b))return null;if(b.pct)return{v:b.v,nf:{k:"pct",d:b.d}};c=(b.pre||b.suf).trim();if(c)c=Object.keys(f).filter(function(a){return String(f[a]).trim()===c;})[0]||(/^[A-Z]{3}$/.test(c)?c:"");return{v:b.v,nf:c?{k:"cur",cur:c,d:b.d}:{k:"num",d:b.d}};}
function aA(b){var g=b.kept||{},c=a.formula,j=a.cells.rules.tnum,d=function(a,b){return g[a]!==undefined?g[a]:(g[a]=b());},e=function(d,e){for(var a=b.from,c;a<b.n;a++){c=b.raw(a,d);if(c&&!b.text(a,d)&&e(c,a))return true;}return false;},f=function(a){return!/^=./.test(a)&&/\d/.test(a)&&!j(a)?c.dayOf(a):null;};var i=function(d){var a=typeof d==="string"&&/\d/.test(d)?c.dayOf(d):null,b;if(!a||a.q)return null;b=/^\s*\d{4}-(\d{1,2})\s*$/.exec(d);return{v:a.v,d:a.m?(b?(b[1].length>1?4:5):3):a.v%1?2:1};};var p=function(a){return a<b.m?d("l"+a,function(){var b={};e(a,function(a){a=String(a).trim().toLowerCase();if(!c.looks(a))return false;var d=f(a);if(d){b[d.v]=b[d.v]===undefined||b[d.v]===a?a:1;}return false;});return b;}):{};};var s=function(b){var a={};return b.some(function(c){var b=p(c);return Object.keys(b).some(function(c){if(b[c]===1||(a[c]!==undefined&&a[c]!==b[c]))return true;a[c]=b[c];return false;});});};var h=function(a){return a<b.m&&d(a,function(){var d=false;return!e(a,function(h,i){var e,g;if(/^=./.test(h)){e=b.res(i,a);return e?typeof e.v==="number"&&!c.day(e.t):!!j(String(b.was(i,a)||""));}if(j(String(h)))return true;if(!d){g=f(h);d=!!g&&!g.q;}return false;})&&d;});};var n=function(a){return h(a)||(a<b.m&&d("d"+a,function(){for(var c=b.from,d,e;c<b.n;c++){e=b.raw(c,a);d=/^=./.test(e)?b.res(c,a):e===""?b.lies(c,a):null;if(d&&typeof d.v==="string"&&i(d.v))return true;}return false;}));};var q=function(a){return a<b.m&&!h(a)&&d("m"+a,function(){return e(a,function(b){var a=f(b);return!!a&&!a.q;});});};var t=function(a){return a<b.m&&d("w"+a,function(){return e(a,function(c,e){if(/^=./.test(c)){c=(b.res(e,a)||{}).v;if(typeof c!=="string")return false;}var d=f(c);return!!d&&!!d.q;});});};var k=function(c,a){return function(f){return f<b.m&&d(c+f,function(){return e(f,function(c,d){if(/^=./.test(c))c=(b.res(d,f)||{}).v;return typeof c==="string"&&a(c);});});};},o=k("h",c.hour),l=k("c",c.code),r=k("p",c.part),m=function(a){return l(a)&&r(a);};return{of:i,cell:function(c,b){var a=i(c);return a&&h(b)?a:null;},alive:function(b,a){return!c.dayed||c.dayed(b,n,q,a,t,s,o,m);}};}
function cK(e){var b=a.cells,H=a.formula.out,c=e.sheet,j=b.cols(c),g=Math.max(0,b.rows(c)-1),f=Math.max(0,Math.floor(+e.from||0)),h=Math.min(g,e.to==null?g:Math.floor(+e.to||0));var x=b.body(c,1),z={n:g+1,a:x[0],z:x[1],total:b.values(c).total,fig:function(a){return a<j&&isFinite(parseFloat(b.shows(c,0,a)))&&!isNaN(+b.shows(c,0,a));}};var v=an.get(c),m;if(!v)an.set(c,v={});m=aA({n:g+1,m:j,from:1,kept:v,raw:function(d,a){return b.raw(c,d,a);},text:function(d,a){return(b.cell(c,d,a).nf||{}).k==="text";},res:function(d,a){return b.result(c,d,a);},was:function(d,a){return b.cell(c,d,a).t;},lies:function(d,a){return b.lies(c,d,a);}});var y=m.of;var s=0,d,l,k,t,n,o=new Array(Math.max(0,h-f)),A=[],C=[],G=!!b.outs&&b.outs(c);var w=function(f,g){var d=E(f,g),h=d&&typeof d==="object"?d.v:d,e=f&&typeof h==="number"&&!d.d?b.cell(c,f,g).nf:null;if(!e||!/^(cur|pct|acc|num|dur)$/.test(e.k))return d;if(d.nf||e.d==null){var i=a.cells.rules.tfig({t:String(b.shows(c,f,g)),nf:e});if(d.nf&&!i)return d;e=a.cells.rules.nfShown(e,i);}
return d&&typeof d==="object"?Object.assign({},d,{nf:e}):{v:h,nf:e};};var F=b.values(c).total&&b.footText?g:-1,r=b.adds?b.adds(c):{rows:[],has:function(){return false;}};var D=function(b){var a=b.indexOf("");if(a>=0&&!b.some(function(a){return typeof a==="string"&&a;}))b[a]="Total";};var E=function(g,h){var i,f=b.raw(c,g,h),p=g===F?b.footText(c,h):"",d=/^=./.test(f)?b.result(c,g,h):null;if(d){var o=a.formula.byCells(b.cell(c,g,h),d.box,d.v&&d.v.e)?d.box||[1,1]:null;n=b.sumsUnits(c,f)||(G&&/\b(SUBTOTAL|AGGREGATE)\s*\(/i.test(f))||d.far||p===null||!m.alive(f,a.formula.newly(b.cell(c,g,h)))?null:H(p||f,o?Object.assign({cells:1},z):z);i=y(typeof d.v==="number"?d.t:d.v);if(i&&typeof d.v==="number")i.v=d.v;if(d.v&&d.v.why&&a.formula.byWhy(d.v))n=null;if(n!==null)return Object.assign(i?{f:n,v:i.v,d:i.d}:{f:n,v:d.v},o?{ar:o}:null);s++;if(d.v&&d.v.why&&a.formula.byWhy(d.v))return{v:d.v};return i||(typeof d.v==="number"?d.v:d.t);}
if(/^=./.test(f)&&b.cell(c,g,h).ff){s++;f=b.cell(c,g,h).t;}
if(f===""&&(d=b.lies(c,g,h))){i=y(typeof d.v==="number"?d.t:d.v);if(i&&typeof d.v==="number")i.v=d.v;return i||(d.v&&typeof d.v==="object"?{v:d.v}:d.v===null?0:d.v);}
if(f===""||f==null)return"";if(g&&/\d[eE]/.test(f)&&isFinite(+f)&&(b.cell(c,g,h).t!==f||(String(+f)===f&&String(b.shows(c,g,h))!==f)))return+f;var l=(b.cell(c,g,h).nf||{}).k,j=String(f).trim();if(g&&l!=="text"&&!J.test(j)&&(i=m.cell(j,h)||(e.days&&e.days[h]?m.of(j):null)))return i;if(g&&e.figs&&e.figs[h]&&J.test(j))return+j;if(g&&l!=="text"&&!J.test(j)&&(k=cM(j)))return k;return l!=="text"&&(J.test(j)?a8(a.cells.rules.tnum(j)):l==="sci"&&j&&isFinite(+j))?+j:String(f);};if(e.values){var i=e.rows||Array.from({length:g+1},function(b,a){return a;}),u=e.cols||Array.from({length:j},function(b,a){return a;});h=Math.min(i.length-1,e.to==null?Infinity:Math.floor(+e.to||0));var B=function(d,c){var a=w(d,c),b=a&&typeof a==="object"?a.v:a;if(b&&typeof b==="object")return String(b.e);if(typeof b==="boolean")return b?"TRUE":"FALSE";return a&&a.f!=null?(a.d?{v:a.v,d:a.d}:a.nf?{v:a.v,nf:a.nf}:a.v):a;};var q=i.slice(f+1,h+1).map(function(a){return u.map(function(b){return B(a,b);});}),p=q[q.length-1];if(p&&b.values(c).total&&i[h]===b.rows(c)-1&&!p.some(function(a){return typeof a==="string"&&a;})&&p.indexOf("")>=0)p[p.indexOf("")]="Total";if(r.rows.length)q.forEach(function(b,a){if(r.has(i[f+1+a]))D(b);});return{head:u.map(function(d){var a=B(i[0],d);return String(a&&typeof a==="object"?b.shows(c,i[0],d):a);}),rows:q,said:{rows:i.length-1,all:g,cols:u.length}};}
if(f===0)for(d=0;d<j;d++){k=w(0,d);if(k&&typeof k==="object"){s++;k=b.shows(c,0,d);}A.push(String(k));C.push(b.width(c,d));}
for(l=f;l<h;l++){t=new Array(j);for(d=0;d<j;d++)t[d]=w(l+1,d);if(r.rows.length&&r.has(l+1))D(t);o[l-f]=t;}
if(h===g&&h>f&&b.values(c).total&&!o[h-f-1].some(function(a){return typeof a==="string"&&a;})&&(d=o[h-f-1].indexOf(""))>=0)o[h-f-1][d]="Total";return{head:A,rows:o,widths:C,said:{rows:g,all:g,cols:j,results:s}};}
function a6(a){var c=a&&a.sheet&&a.sheet.tb&&a.sheet.tb.dv,b=a&&a.typed;if(!Array.isArray(c)||!Array.isArray(b)||!b.length)return[];var d=w(b[E(a)]||[]);return c.filter(function(a){return a&&a.k==="tick";}).map(function(b){return(a.cols||[]).filter(function(c){return(a.labels||{})[c]===d[b.c];})[0];}).filter(Boolean);}
function c4(b){var c=a.cells&&a.cells.rules,d=false;if(!c||!c.ttick||!b||!aI(b)||!Array.isArray(b.rows))return false;a6(b).forEach(function(i){var h=(b.dims||{})[i],a=b.cols.indexOf(i),g={},e=[],f=[];if(!Array.isArray(h)||a<0)return;h.forEach(function(h,d){var b=String(h==null?"":h),a=c.ttick(b)?"y":/\S/.test(b)&&c.tunticked(b)?"n":"";if(a&&g[a]!==undefined){e[d]=g[a];return;}e[d]=f.length;if(a)g[a]=e[d];f.push(h);});if(f.length===h.length)return;d=true;b.dims=Object.assign({},b.dims);b.dims[i]=f;b.rows=b.rows.map(function(b){if(b[a]==null||e[b[a]]===undefined||e[b[a]]===b[a])return b;b=b.slice();b[a]=e[b[a]];return b;});});return d;}
function cJ(j,c){c=c||{};if(c.sheet)return cK(c);var b=(c.template?j:c.table||p(j))||{cols:[],rows:[]},f=b.cols||[],t=b.dims||{},v=b.labels||{},z=b.own||{};if(c.template)f=f.filter(function(a){return!Object.prototype.hasOwnProperty.call(z,a);});var i={};(b.cols||[]).forEach(function(b,a){i[b]=a;});var w=!c.template&&Array.isArray(c.cols);if(w)f=c.cols.filter(function(a){return i[a]!=null;});var l=Array.isArray(b.rows)?b.rows.length:0,k=c.template?null:Array.isArray(c.rows)?c.rows:null,n=c.template?Math.min(3,l):k?k.length:l;var m=Math.max(0,Math.floor(+c.from||0)),y=Math.min(n,c.to==null?n:Math.floor(+c.to||0));var q=f.map(function(d,p){var f=Array.isArray(t[d])?t[d]:null,k=!c.template&&c.at?c.at(w?i[d]:p):b.vals&&b.vals[d]?b.vals[d]:null,h=b.at&&b.at[d]!=null?b.at[d]:i[d];if(!d)return{get:function(){return null;}};var g=r(b,d),e=!f&&d!==b.month?aa(j||b,d):null,n=!f&&d!==b.month&&aj(j||b,d);if(e&&e.k!=="cur"&&e.k!=="pct"&&e.k!=="acc"&&e.k!=="num"&&e.k!=="dur")e=null;var o=C(j||b,d),m={},l=!e||e.d!=null?e:function(d){var c=String(d).split("."),b=c.length>1?c[1].length:0;return m[b]||(m[b]=a.cells?a.cells.rules.nfShown(e,a.cells.rules.tnum(M(d,e,o))):e);};if(g>=0&&!f&&d!==b.month)return{nf:l,per:n,fig:1,get:function(c){var a=b.rows[c];return a[g]!=null?a[g]:a[h];}};if(g>=0&&f&&Z(b,d)<0)return{get:function(c){var a=b.rows[c];return a[g]!=null?a[g]:A(f[a[h]]);}};if(g>=0)return{days:1,get:k?function(a){return k[a];}:function(e){var a=b.rows[e],c=a[g];return c!=null?c:f&&d!==b.month?A(f[a[h]]):a[h];}};return{get:k?function(a){return k[a];}:function(a){return b.rows[a][h];},nf:l,per:n,names:d===b.month?null:f,fig:d!==b.month&&!f};});var x=new Array(Math.max(0,y-m)),g,h,u,o,d,e,s;for(g=m;g<y;g++){u=k?k[g]:g;o=new Array(q.length);for(h=0;h<q.length;h++){e=q[h];d=e.get(u);o[h]=d==null||d===""?"":e.days?(typeof d==="number"?{v:d,d:d===Math.floor(d)?1:2}:String(d)):e.names?A(e.names[d]):e.fig&&typeof d==="number"?(s=e.per?+(d/100).toPrecision(15):d,e.nf?{v:s,nf:typeof e.nf==="function"?e.nf(d):e.nf}:s):e.fig?(isFinite(+d)&&String(d).trim()?+d:String(d)):String(d);}
x[g-m]=o;}
return{head:f.map(function(a){return v[a]==null?String(a):String(v[a]);}),rows:x,said:{rows:n,all:l,cols:f.length}};}
var u=100000,V=1250000;function aZ(c,d){var b=[],a;for(a=0;a<c.length;a+=d)b.push(c.slice(a,a+d));return b;}
function f(a){return!!a&&typeof a==="object"&&!Array.isArray(a)&&a.n>=0&&a.parts>=0;}
var v=["fm","f","at","nf","bd","runs","r","mg","hr","wr","ov","fa"],B=["words","made"],as=25000;function a9(b){var c=1,a;for(a=0;a<b.length&&a<50;a++)if(Array.isArray(b[a])&&b[a].length>c)c=b[a].length;return c;}
function aH(a){var b=[];if(a.dims&&typeof a.dims==="object"&&!Array.isArray(a.dims))Object.keys(a.dims).forEach(function(d){var c=a.dims[d];if(Array.isArray(c)&&c.length>u)b.push({at:"dims",g:d,list:c,per:u});});if(Array.isArray(a.typed)&&a.typed.length)b.push({at:"typed",list:a.typed,per:Math.max(1,Math.floor(V/a9(a.typed)))});if(a.sheet&&typeof a.sheet==="object"&&Array.isArray(a.sheet.rows)&&a.sheet.rows.length)b.push({at:"sheet",list:a.sheet.rows,per:Math.max(1,Math.floor(V/4/a9(a.sheet.rows)))});if(a.sheet&&typeof a.sheet==="object")v.forEach(function(d){var c=a.sheet[d];if(Array.isArray(c)&&c.length>as)b.push({at:"sheet",g:d,list:c,per:u});});B.forEach(function(c){if(a[c]&&typeof a[c]==="object")Object.keys(a[c]).forEach(function(e){var d=a[c][e];if(Array.isArray(d)&&d.length>as)b.push({at:c,g:e,list:d,per:u});});});return b;}
function bx(c){var a=c&&typeof c==="object"?c.data:null,b=a&&typeof a==="object"&&Array.isArray(a.rows)?a.rows:null;return b&&b.length?[b].concat(aH(a).map(function(a){return a.list;})):[];}
function bJ(d){var a=d&&typeof d==="object"?d.data:null,e=a&&typeof a==="object"&&Array.isArray(a.rows)?a.rows:null;if(!e||!e.length)return{head:d,parts:[]};var i=Math.max(1,Math.min(u,Math.floor(V/Math.max(1,Array.isArray(a.cols)?a.cols.length:(e[0]||[]).length)))),f=aZ(e,i);var g={},b={},h=f.length,c={};aH(a).forEach(function(a){var b=aZ(a.list,a.per);c[a.at+(a.g==null?"":":"+a.g)]={n:a.list.length,parts:b.length};f=f.concat(b);});Object.keys(a).forEach(function(d){if(d==="rows"){b.rows={n:e.length,parts:h};return;}
if(d==="typed"&&c.typed){b.typed=c.typed;return;}
if(d==="sheet"&&a.sheet&&typeof a.sheet==="object"&&(c.sheet||v.some(function(a){return c["sheet:"+a];}))){b.sheet={};Object.keys(a.sheet).forEach(function(d){b.sheet[d]=d==="rows"&&c.sheet?c.sheet:c["sheet:"+d]||a.sheet[d];});return;}
if(B.indexOf(d)>=0&&a[d]&&typeof a[d]==="object"){b[d]={};Object.keys(a[d]).forEach(function(e){b[d][e]=c[d+":"+e]||a[d][e];});return;}
if(d!=="dims"||!a.dims||typeof a.dims!=="object"||Array.isArray(a.dims)){b[d]=a[d];return;}
b.dims={};Object.keys(a.dims).forEach(function(d){b.dims[d]=c["dims:"+d]||a.dims[d];});});Object.keys(d).forEach(function(a){g[a]=a==="data"?b:d[a];});return{head:g,parts:f};}
function aQ(c){var a=c&&typeof c==="object"?c.data:null,b=0;if(!a||typeof a!=="object"||!f(a.rows))return 0;b=a.rows.parts;if(a.dims&&typeof a.dims==="object")Object.keys(a.dims).forEach(function(c){if(f(a.dims[c]))b+=a.dims[c].parts;});if(f(a.typed))b+=a.typed.parts;if(a.sheet&&typeof a.sheet==="object"&&f(a.sheet.rows))b+=a.sheet.rows.parts;if(a.sheet&&typeof a.sheet==="object")v.forEach(function(c){if(f(a.sheet[c]))b+=a.sheet[c].parts;});B.forEach(function(c){if(a[c]&&typeof a[c]==="object")Object.keys(a[c]).forEach(function(d){if(f(a[c][d]))b+=a[c][d].parts;});});return b;}
function dc(d,n){if(!aQ(d))return d;var a=d.data,l=0,k={},j={};var b=function(f){var c=new Array(f.n),e=0,b,a,d;for(b=0;b<f.parts;b++){d=n[l++]||[];for(a=0;a<d.length;a++)c[e++]=d[a];}c.length=e;return c;};var m=b(a.rows),c=null,i=null,g=null,e={};if(a.dims&&typeof a.dims==="object"&&!Array.isArray(a.dims)){c={};Object.keys(a.dims).forEach(function(d){c[d]=f(a.dims[d])?b(a.dims[d]):a.dims[d];});}
if(f(a.typed))i=b(a.typed);if(a.sheet&&typeof a.sheet==="object"&&(f(a.sheet.rows)||v.some(function(b){return f(a.sheet[b]);}))){var h={};if(f(a.sheet.rows))h.rows=b(a.sheet.rows);v.forEach(function(c){if(f(a.sheet[c]))h[c]=b(a.sheet[c]);});g={};Object.keys(a.sheet).forEach(function(b){g[b]=h[b]||a.sheet[b];});}
B.forEach(function(c){if(a[c]&&typeof a[c]==="object"){e[c]={};Object.keys(a[c]).forEach(function(d){e[c][d]=f(a[c][d])?b(a[c][d]):a[c][d];});}});Object.keys(a).forEach(function(b){j[b]=b==="rows"?m:e[b]?e[b]:b==="dims"&&c?c:b==="typed"&&i?i:b==="sheet"&&g?g:a[b];});Object.keys(d).forEach(function(a){k[a]=a==="data"?j:d[a];});return k;}
function x(b,a,i){a=a||{};var c=function(b){return Object.prototype.hasOwnProperty.call(a,b)&&!!a[b]&&typeof a[b]==="object";};b=String(b==null?"":b);if(!c(b))return[];var d=function(d){var b=a[d];return b.of&&c(String(b.of))?String(b.of):d;},f=[],h={};var g=function(a){if(c(a)&&!h[a]){h[a]=1;f.push(a);}};var e=d(b);g(e);[a[e],a[b]].forEach(function(a){(Array.isArray(a.links)?a.links:[]).concat(!i&&Array.isArray(a.reads)?a.reads:[]).forEach(function(a){if(a&&a.to!=null&&c(String(a.to)))g(d(String(a.to)));});});return f;}
function ak(c,b){var a=x(c,b)[0];if(a==null)return[];return[a].concat(Object.keys(b).filter(function(c){return c!==a&&x(c,b).indexOf(a)>=0;}));}
function aD(b){var c={},a;for(a in b)if(Object.prototype.hasOwnProperty.call(b,a))c[a]=a==="rows"?{n:S(b),parts:0}:b[a];return c;}
function ai(d,e,a){var c=a&&Array.isArray(a.cols)&&Array.isArray(a.sums)&&a.dims&&a.labels?ab(d,e,p(aD(a))):{id:String(d),cols:[]};return{id:c.id,name:b(e,120),cols:c.cols};}
function h(b,f){var e=0,a=String(f),c=function(a){return(b.cols||[]).indexOf(a)>=0||(b.calc||[]).some(function(b){return b&&b.id&&b.name&&i(b)===a;});};while(!c(a)&&b.keys&&d(b.keys,a)&&e++<20)a=String(b.keys[a]);return c(a)?a:"";}
var bc=20;function P(a){var b={};if(a&&Array.isArray(a.cols)&&Array.isArray(a.sums)&&a.dims&&a.labels)ab("","",p(aD(a))).cols.forEach(function(a){b[a.key]=a.label;});return b;}
function aw(a){return(a&&Array.isArray(a.called)?a.called:[]).filter(function(a){return a&&typeof a==="object"&&!Array.isArray(a);});}
function bz(e,a,b){if(!e||!a||(e===a&&!b)||e.of||a.of)return a;b=b||P(e);var g=P(a),f={},c=aw(e);Object.keys(g).forEach(function(a){if(d(b,a)&&b[a]!==g[a])f[a]=b[a];});if(Object.keys(f).length)c=[f].concat(c).slice(0,bc);if(c.length)a.called=c;else delete a.called;return a;}
function by(c){var a=P(c);return aw(c).map(function(c){a=Object.assign({},a);Object.keys(c).forEach(function(e){if(d(a,e))a[e]=b(c[e],120);});return a;});}
function bD(d,c){var f=d.typed,b,h,k,j=d.cols.indexOf(c)<0,e=j?p(Object.assign({},d,{calc:d.calc.filter(function(a){return a&&(a.kind==="fm"||i(a)===c);})})):d;b=!j&&Array.isArray(f)&&f.length===d.rows.length+1?w(f[0]).indexOf(d.labels[c]):-1;var m=b>=0&&(d.sums||[]).indexOf(c)>=0&&a.cells&&a.cells.powered;if(b>=0)return{vals:f.slice(1).map(function(a){return a[b]===""||a[b]==null?null:m?m(a[b]):a[b];})};b=e.cols.indexOf(c);if(b<0)return{vals:[]};h=e.dims[c];var q=a.names&&(e.face||{})[c]===1;var n=(e.sums||[]).indexOf(c)>=0&&aj(d,c)?C(d,c):null;var g=r(e,c),l=e.month===c?function(a){return/^\d{4}-\d{2}$/.test(String(a[b]))?I[+String(a[b]).slice(5,7)-1]+" "+String(a[b]).slice(0,4):null;}:h?function(d){var c=h[d[b]];return c==null||c==="Not given"?null:q?a.names.bare(c):String(c);}:function(a){return a[b]==null?null:n?M(a[b],n):a[b];};k=e.rows.map(g<0?l:function(a){return a[g]==null?l(a):$(a[g]);});var o=!j&&a.ingest&&a.ingest.page&&a.ingest.page.under?a.ingest.page.under(d,c):null;if(o)o.forEach(function(b,a){k[a]=null;});return{vals:k};}
function aL(c,e,f){var b=[String(e)],d={},a;c=String(c);while(b.length){a=b.pop();if(a===c)return true;if(d[a])continue;d[a]=1;((f[a]||{}).reads||[]).forEach(function(a){if(a)b.push(String(a.to));});}return false;}
function aS(d,c,a){var e=c[d]||{};return Object.keys(c).map(function(j){var f=c[j],g=f&&!f.of&&Array.isArray(f.reads)?f.reads.filter(function(b){return b&&b.to===d&&(a==null||b.key===a||h(e,b.key)===a);}):[],i=g.length?(q(f)||{}).labels||{}:{};return g.length?{id:j,name:b(f.title,120),cols:g.map(function(a){return b(i[a.at],120);}).filter(function(a,c,b){return a&&b.indexOf(a)===c;}),cells:g.some(function(a){return a.key==="!";})}:null;}).filter(Boolean);}
function bV(f,a){a=a||{};var b={},c=[],d=[String(f)],e;b[String(f)]=1;var g=function(f){var g=a[f];if(b[f]||!g||g.of||!Array.isArray(g.reads)||!g.reads.some(function(a){return a&&String(a.to)===e;}))return;b[f]=1;c.push(f);d.push(f);};while(d.length){e=d.shift();Object.keys(a).forEach(g);}
return{tabs:c,pages:Object.keys(a).filter(function(b){return!!a[b]&&!!a[b].of&&c.indexOf(String(a[b].of))>=0;})};}
function aG(a){return a.length<2?a.join(""):a.length<=3?a.slice(0,-1).join(", ")+" and "+a[a.length-1]:a.slice(0,2).join(", ")+" and "+(a.length-2)+" more";}
function bW(c,b,d,f){var a=[],e=f?"data source":"tab";if(!c||!c.length)return"";a.push("When you save, the "+(c.length===1?e+" "+c[0]+" follows.":e+"s "+aG(c)+" follow."));if(b&&b.length)a.push(b.length===1?"So does the dashboard "+b[0]+".":"So do the dashboards "+aG(b)+".");if(d>0)a.push(d===1?"So does 1 chart on a slide or another page.":"So do "+d+" charts on slides or other pages.");return a.join(" ");}
function aC(c,d,a){return(c||[]).map(function(c){var e=d[c.to],i=e&&!e.of?h(e,c.key):"",f;if(c&&c.key==="!"){if(!e||e.of)return c;f=a?a(String(c.to))||{}:c;return Object.assign({},c,{name:b(e.title,120),head:"!"},f.tab&&f.book?{tab:b(f.tab,120),book:b(f.book,12)}:null);}
var g=i?ai(c.to,e.title,e).cols.filter(function(a){return a.key===i;})[0]:null;return g?Object.assign({},c,{name:b(e.title,120),head:b(g.label,120)}):c;});}
function aX(a){var b=a&&a.source?a.source.shape:"";return typeof b==="string"?b.slice(0,12):"";}
function cI(a,d,e){a=String(a||"");if(!d)return a;var c=(a||"0000000000").slice(0,5),b=(String(e||"")+"0000000000").replace(/[^a-z0-9]/g,"0");return(d&2?b.slice(5,10):c)+b.slice(0,5);}
function Q(a){var b=a&&a.typed;if(Array.isArray(b)&&b.length&&(b.length>1||(a.source&&a.source.whole))){var e=aV(a),f=/^[-+(]?[^\p{L}\d]{0,3}\d[\d\s.,'\u2019]*[^\p{L}\d]{0,3}\)?$/u;return{n:b.length,h:a.cols&&a.cols.length?E(a):-1,m:b.reduce(function(a,b){return Math.max(a,b.length);},0),at:function(a){return e?e[a]:a;},cell:function(c,d){var a=b[c][d];a=a==null?"":String(a).trim();return f.test(a)?"\u0001"+a:a;}};}
if(!a||!Array.isArray(a.cols)||!Array.isArray(a.rows))return null;var c=a.labels||{},d={};(a.sums||[]).forEach(function(a){d[a]=1;});return{n:a.rows.length+1,h:0,m:a.cols.length,at:function(a){return a;},cell:function(f,g){var b=a.cols[g],e;if(!f)return String(c[b]==null?b:c[b]).trim();e=a.rows[f-1][g];if(e==null)return"";if(d[b]||(b!=="month"&&!(a.dims||{})[b]))return"\u0001"+e;return b==="month"?String(e):String(a.dims[b][e]==null?"":a.dims[b][e]);}};}
var ba=(function(){var a="(?:19|2[01])\\d\\d",b="(?:(?:FY|CY|AY|GJ|EF|AF)[ '\u2019.-]?(?:"+a+"|\\d\\d)|['\u2019]\\d\\d)",g=new RegExp("^(?:(?:FY|CY|AY|GJ|EF|AF)[ .-]?)?("+a+"|\\d\\d) ?[/\u2013-] ?("+a+"|\\d\\d)$","i"),c="(?:Q|H|T|S|W|KW|CW|P|M)\\d{1,2}",e="(?:jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec|janv|f\u00e9vr?|mars|avr|mai|juin|juil|ao\u00fbt|d\u00e9c|ene|abr|ago|dic|m\u00e4rz?|okt|dez)\\.?";var h=new RegExp("^(?:"+a+"|"+b+"|"+c+"[ /-]?(?:"+a+"|"+b+")|(?:"+a+"|"+b+")[ /-]?"+c+"|(?:"+a+"|"+b+") ?[AEBFP]|"+c+"[ /'\u2019-]{1,2}\\d\\d ?[AEBFP]?|"+e+"[ /'\u2019-]{1,2}\\d\\d)$","i"),f=new RegExp("^(?=.*(?:^|[ (])(?:"+a+"|"+b+")(?:$|[ ),:]))(?:[\\p{L}.&(),:'\u2019-]+|\\(?(?:"+a+"|"+b+")[),:]*)(?: (?:[\\p{L}.&(),:'\u2019-]+|\\(?(?:"+a+"|"+b+")[),:]*))+$","iu");var i=/^(?:(?:fiscal|financial|calendar|business|school|budget) )?(?:year|yr|fy|cy)$|^(?:ann\u00e9e|exercice)(?: (?:fiscale?|comptable|civile|budg\u00e9taire))?$|^(?:a\u00f1o|ejercicio)(?: (?:fiscal|natural|contable))?$/i;var d=/^(?:\d{1,4}([.\/-])\d{1,2}\1\d{1,4}|(?:19|2[01])\d\d[-\/]\d{1,2}|\d{1,2}[-\/](?:19|2[01])\d\d|(?:\d{1,2}\.?\s+)?\p{L}{3,}\.?,?\s+(?:\d{1,2},?\s+)?(?:19|2[01])\d\d)(?:[T\s]+\d{1,2}:\d\d(?::\d\d)?)?$/u;return function(c,e){var a=c.replace("\u0001","").replace(/\s+/g," "),b;if(h.test(a)||d.test(a)||(/^\d\d$/.test(a)&&i.test(e)))return true;if(c.charAt(0)==="\u0001")return false;b=g.exec(a);return b?(+b[2]%100)===(+b[1]+1)%100:f.test(a);};})();var ar=/^(?:(?:Q|H|T|S|W|KW|CW|P|M)[ .-]?\d{1,2}|\d{1,2}|\d{1,2}(?:st|nd|rd|th|er|e|\.|\u00ba|\u00aa)? ?(?:quarter|quartal|trimestre|trim\.?|half|halbjahr|semestre|semester)|(?:jan(?:uary|uar|vier|v)?|ene(?:ro)?|feb(?:ruary|ruar|rero)?|f\u00e9v(?:rier|r)?|mar(?:ch|s|zo)?|m\u00e4rz?|apr(?:il)?|avr(?:il)?|abr(?:il)?|may(?:o)?|mai|june?|juni?|juin|junio|july?|juli|juillet|juil|julio|aug(?:ust)?|ao\u00fbt|ago(?:sto)?|sept?(?:ember|embre|tembre|tiembre)?|oct(?:ober|obre|ubre)?|okt(?:ober)?|nov(?:ember|embre|iembre)?|dec(?:ember)?|d\u00e9c(?:embre)?|dic(?:iembre)?|dez(?:ember)?)\.?)$/i;function N(c){var d=[],a,b;for(a=c.h+1;a<c.n;a++)for(b=0;b<c.m;b++)if(c.cell(a,b)){d.push(a);break;}return d;}
function cF(d,r,b,w){var l=d.m,e=function(a,c,b){return b<a.m?a.cell(c,b):"";},g=function(a){return a.charAt(0)==="\u0001"||/^[-+]?\d/.test(a);},n=function(b){var a=/^[^\p{L}\d]*0*(\d+)[^\p{L}\d]*$/u.exec(b.replace("\u0001",""));return a?+a[1]:NaN;};var s=function(h){var f=null,c,a;for(c=0;c<b.length;c++){a=e(d,b[c],h);if(!a||!g(a))continue;if(f===null?n(a)!==1:n(a)!==f+1)return false;f=n(a);}return f!==null;};var o=[],m=function(a){if(o[a]===undefined)o[a]=t(a);return o[a];},t=function(i){var f=false,a,c,h=d.h>=0?d.cell(d.h,i).replace("\u0001",""):"";for(a=0;a<b.length;a++){c=e(d,b[a],i);if(!c)continue;if(ba(c,h))f=true;else if(g(c)||a<b.length-1)return false;}return f;};var v=function(){var f,a,c,h;for(f=0;f<l;f++){for(a=0;a<b.length;a++){c=e(d,b[a],f);if(c&&!g(c))break;}if(a===b.length||m(f))continue;h=new Set();for(a=0;a<b.length;a++){c=e(d,b[a],f);if(!c||g(c)||h.has(c))return-1;h.add(c);}return f;}return-1;};var i=[],f=[],h=[],a,u=v(),p=function(d,h){for(var c="",a=0,b;a<f.length;a++){b=e(d,h,f[a]);c+=(i[f[a]]&&g(b)?"":b)+"\u0002";}return c;};var q=function(e,d){var c=new Set(),a,b;for(a=0;a<d.length;a++){b=p(e,d[a]);if(c.has(b))return d[a];c.add(b);}return-1;},j="",c,k;for(a=0;a<l;a++)if(m(a)||a===u)h.push(a);if(b.length===1)for(a=0,c=-1;a<l;a++)if(e(d,b[0],a)){if(c>=0&&h.indexOf(c)<0)h.push(c);c=a;}
for(a=0;a<l;a++){i[a]=h.indexOf(a)<0&&!(a&&m(a-1))&&s(a);f.push(a);c=q(d,b);k=c<0?q(r,w):-1;if(c<0&&k<0&&f.some(function(a){return!i[a];})){h.forEach(function(a){if(f.indexOf(a)<0)f.push(a);});return{cols:f.filter(function(a){return!i[a];}),key:p,twice:j};}
if(!j&&!i[a]&&(c>=0||k>=0))j=String(c>=0?e(d,c,a):e(r,k,a)).replace("\u0001","");}
return{cols:null,key:null,twice:j};}
function a0(p,o){var a=Q(p),b=Q(o),j,c,f;if(!a||!b)return{went:a||b?3:0};if((a.h<0)!==(b.h<0))return{went:3};if(a.h>=0){for(c=0;c<a.m;c++)if(c>=b.m?a.cell(a.h,c):a.cell(a.h,c)!==b.cell(b.h,c))return{went:3};if(a.at(a.h)!==b.at(b.h))return{went:1};}
var d=N(a),h=N(b),e=d.length?cF(a,b,d,h):null,i=new Map(),k=new Set(),g=e?{went:0,by:e.cols?e.cols.map(function(b){return a.h>=0?a.cell(a.h,b).replace("\u0001",""):"";}):null,twice:e.twice}:{went:0};h.forEach(function(a){i.set(b.at(a),a);});var n=function(d,f){if(e.key)return e.key(a,d)===e.key(b,f);for(var c=0;c<a.m;c++)if(a.cell(d,c)!==(c<b.m?b.cell(f,c):""))return false;return true;};var l=function(){var c=e.cols[0];return d.every(function(e){var d=i.get(a.at(e));return d!==undefined&&a.cell(e,c)===(c<b.m?b.cell(d,c):"");});};var m=function(k){var h=null,j=function(a){return a.charAt(0)==="\u0001"?null:a.match(/\d+/g);},c,e,f,g;for(c=0;c<d.length;c++){e=j(a.cell(d[c],k));f=j(b.cell(i.get(a.at(d[c])),k));if(!e&&!f)continue;if(!e||!f||e.length!==f.length)return false;g=e.map(function(b,a){return+f[a]-+b;}).join();if(h===null)h=g;if(g!==h||!/[1-9]/.test(g))return false;}return h!==null;};for(f=0;f<d.length;f++){j=i.get(a.at(d[f]));if(j===undefined||!n(d[f],j)){g.went=1;if(e.cols&&!l())g.twice="";return g;}k.add(a.at(d[f]));}
if(e&&e.cols&&d.every(function(b){return e.cols.every(function(c){return ar.test(a.cell(b,c).replace("\u0001",""));});}))for(c=0;c<Math.min(a.m,b.m);c++)if(e.cols.indexOf(c)<0&&m(c)){g.went=1;g.by.push(a.h>=0?a.cell(a.h,c).replace("\u0001",""):"");return g;}
if(d.length){c=a.at(d[d.length-1]);for(f=0;f<h.length;f++)if(b.at(h[f])<c&&!k.has(b.at(h[f]))){g.went=1;break;}}return g;}
function cN(b,a){return a0(b,a).went;}
function bt(r,q){var a=Q(r),c=Q(q),i=[],b,f,k=new Map(),g=new Map(),h=new Map(),n,o=new Map(),d,j=false,m=function(a){return a.charAt(0)==="\u0001"||/^[-+]?\d/.test(a);};if(!a||!c||a.h<0||c.h<0)return null;b=N(a);f=N(c);var name=function(g,h){var d="",e=false;for(var c=0;c<a.m;c++){var b=c<g.m?g.cell(h,c):"",f=!!b&&ba(b,a.cell(a.h,c).replace("\u0001",""));if(b&&!m(b)&&!f)e=true;d+=(b&&(!m(b)||f)?b:"")+"\u0002";}return e?d:"";},l=function(b,a){b.set(a,(b.get(a)||0)+1);};b.forEach(function(b){l(g,name(a,b));});f.forEach(function(a){l(h,name(c,a));k.set(c.at(a),a);});if(!b.length||g.has("")||h.has(""))return null;for(d=0;d<b.length;d++){var e=name(a,b[d]),p=k.get(a.at(b[d]));o.set(a.at(b[d]),1);if(g.get(e)>1||h.get(e)>1){i.push(a.at(b[d]));continue;}if(p===undefined||name(c,p)!==e)return null;j=true;if(ar.test(e.split("\u0002").filter(Boolean)[0]||""))return null;}
n=a.at(b[b.length-1]);return j&&i.length&&!f.some(function(a){return c.at(a)<n&&!o.has(c.at(a));})?i:null;}
function ct(a,c,b){return(Array.isArray(a)?a:[]).concat([{w:String(c||""),out:[]}]).slice(-8).map(function(a){return{w:a.w,out:a.out.concat(b).filter(function(c,a,b){return b.indexOf(c)===a;}).sort(function(a,b){return a-b;})};});}
function cs(b,c,a){return(Array.isArray(b)?b:[]).some(function(b){return b&&b.w===String(c||"")&&Array.isArray(b.out)&&!b.out.some(function(b){return b>=a[0]&&b<=a[1];});});}
function cP(a){var d=function(a){return b(a,40).replace(/[\u201c\u201d]/g,"'");},c=a.by&&a.by.length&&a.by.every(function(a){return a;})?a.by.slice(0,4).map(d).join(", "):"",e=a.twice?", because \u201c"+d(a.twice)+"\u201d stands more than once. Give each row a name of its own, and a newer file is followed":"";if(a.went!==1||(!c&&!(e&&a.by===null)))return"";return"In the newer file not every row stands where it stood. "+(c?"Its rows are named by \u201c"+c+"\u201d":"Nothing names its rows")+e+". Write the formula again.";}
function b1(d){var c=[],a={};Object.keys(d).forEach(function(e){((d[e]||{}).reads||[]).forEach(function(e){var f=e&&d[e.to],g=e&&e.to+"|"+e.key;if(!e||!e.name||!e.head||a[g]||(f&&!f.of&&(e.key==="!"||h(f,e.key))))return;a[g]=1;c.push(Object.assign({id:String(e.to),key:String(e.key),name:f&&!f.of?b(f.title,120):e.name,head:e.head},e.key==="!"&&e.tab&&e.book?{tab:String(e.tab),book:String(e.book)}:null));});});return c;}
function cB(e,f,c,g,d,h){var b=w(f||[]),a=[];e.forEach(function(e){if(aL(g,e.to,d))return;var f=c.cols.filter(function(a){return c.labels[a]===b[e.c];})[0]||"";if(!a.some(function(a){return a.at===f&&a.to===e.to&&a.key===e.key;}))a.push(Object.assign({},(h||[]).filter(function(a){return a.to===e.to&&a.key===e.key;})[0],{at:f,to:e.to,key:e.key}));});return aC(a,d);}
var bd={tpl:1,charts:1,filters:1,of:1,rows:1,dims:1,typed:1,title:1};function ay(a){return a==null||typeof a!=="object"?a:JSON.parse(JSON.stringify(a));}
function A(name){return name==null||name==="Not given"?"":name==="Not given\u200b"?"Not given":String(name);}
function r(a,c){var b=a&&Array.isArray(a.said)?a.said.indexOf(c):-1;return b<0?-1:a.cols.length+b;}
function Z(a,b){return(a&&a.told||[]).indexOf(b)>=0||(a&&a.sums||[]).indexOf(b)>=0?-1:r(a,b);}
function $(b){if(typeof b!=="number")return String(b==null?"":b);var c=Math.floor(b),a=Math.round((b-c)*86400),d=function(a){return(a<10?"0":"")+a;};if(a===86400){c++;a=0;}
var e=new Date((c-25569)*86400000);return e.getUTCDate()+" "+I[e.getUTCMonth()]+" "+e.getUTCFullYear()+(a?" "+d(Math.floor(a/3600))+":"+d(Math.floor(a/60)%60)+(a%60?":"+d(a%60):""):"");}
function aa(a,c){if(!a)return null;var e=a.look&&a.look.wear,f=a.sheet,g=a.typed,b,h;if(e&&d(e,c)&&e[c].nf)return e[c].nf;if(f&&Array.isArray(f.wr)&&Array.isArray(g)&&g.length){h=w(g[E(a)]||[]).indexOf((a.labels||{})[c]);b=f.wr.filter(function(a){return Array.isArray(a)&&a[0]===h;})[0];b=b&&b[1]&&b[1].nf||null;if(!a.source||!a.source.whole||JSON.stringify(b)!==JSON.stringify((a.source.wear||{})[c]||null))return b;}
return a.forms&&d(a.forms,c)?a.forms[c]:null;}
function dd(a){var c=w((a.typed||[])[E(a)]||[]),b={};(a.sums||[]).forEach(function(e){var d=c.indexOf((a.labels||{})[e]);a.sheet.wr.forEach(function(a){if(d>=0&&a[0]===d)b[e]=a[1].nf;});});return Object.keys(b).length?b:null;}
function M(b,c,d){return(c||d)&&a.cells?a.cells.rules.figWords(b,c,d):b==null?"":String(b);}
function C(a,b){return a&&a.forms&&d(a.forms,b)?a.forms[b]:null;}
function aj(b,c){var a=C(b,c);return!!a&&a.k==="pct";}
function bK(b,a){return!!b&&!!a&&(a.said||[]).some(function(c){return Z(a,c)>=0&&(b.cols||[]).indexOf(c)>=0&&(b.said||[]).indexOf(c)<0;});}
function ck(a){return new Date((Math.floor(a)-25569)*86400000).toISOString().slice(0,7);}
function bU(a){return Date.UTC(+a.slice(0,4),+a.slice(5)-1,1)/86400000+25569;}
function bb(a){var c=[],b,d;if(!a||!Array.isArray(a.rows)||!Array.isArray(a.cols))return c;b=q(a).labels;d=Array.isArray(a.typed)&&a.typed.length>1?"Change a cell in Edit and save to have them read again.":"Upload the file again or bring back an earlier version to have them as they were.";a.cols.forEach(function(g){var k=a.cols.indexOf(g),h=r(a,g),f=0,e,j,m=(a.dims||{})[g],n=Array.isArray(m)?m.indexOf("null"):-1,i=(a.sums||[]).indexOf(g)>=0,l=i?(a.words||{})[g]:null,o={};if(i&&Array.isArray(l))l.forEach(function(c){var b=a.rows[c];if(b&&b[k]===0&&(h<0||b[h]==null)){f++;o[c]=1;}});if(i&&h>=0)for(e=0;e<a.rows.length;e++){j=a.rows[e];if(j[k]===0&&!o[e]&&(typeof j[h]==="number"||(typeof j[h]==="string"&&!/[0-9]/.test(j[h]))))f++;}
if(!i&&n>=0)for(e=0;e<a.rows.length;e++)if(a.rows[e][k]===n)f++;if(f)c.push({key:g,name:String(b[g]==null?g:b[g]),n:f,said:(i?(f===1?"1 cell that held no figure stands as 0":f+" cells that held no figure stand as 0")+" since its kind was changed, and its empty cells may too. ":(f===1?"1 empty cell is named null":f+" empty cells are named null")+" since its kind was changed. ")+d});});return c;}
function aW(b,a){var c=r(b,a),i=Array.isArray(b.sums)?b.sums:[],f=Array.isArray((b.dims||{})[a])?b.dims[a]:[],d=a!=="month"&&i.indexOf(a)>=0,g=d?aa(b,a):null,h=d?C(b,a):null;var e=a==="month"?function(a){return/^\d{4}-\d{2}$/.test(String(a))?I[+String(a).slice(5,7)-1]+" "+String(a).slice(0,4):"";}:d?function(a){return M(a,g,h);}:function(a){return A(f[a]);};return c<0?e:function(b,a){return a[c]==null?e(b):$(a[c]);};}
function Y(a,c){c=c||{};if(!a||!Array.isArray(a.cols)||!Array.isArray(a.rows))return null;var g=a.cols,h=a.labels||{},i=a.rows.length;var l=Math.max(0,Math.floor(+c.from||0)),m=Math.min(i,c.to==null?i:Math.floor(+c.to||0)),j=c.head===false?[]:[g.map(function(a){return String(h[a]==null?a:h[a]);})];var e=g.map(function(b){return aW(a,b);});for(var d=l;d<m;d++){var k=a.rows[d],f=new Array(e.length);for(var b=0;b<e.length;b++)f[b]=e[b](k[b],k);j.push(f);}
return j;}
function bH(a,b){b=b||{};if(!a||typeof a!=="object"||a.of||!Array.isArray(a.cols)||!a.cols.length)return[];if(b.typed)return[{as:"file",name:"A copy",line:""}];return[{as:"sheet",name:"A free sheet",line:"Every cell is yours to change, with formulas anywhere."},{as:"file",name:"Another file source",line:"Keeps the file's columns as they are read; a newer file can be loaded into it later."}];}
function bG(name,a){return a7((b(name,55)||"Data source")+" copy",a);}
function bF(a,i,d){d=d||{};if(!a||typeof a!=="object"||a.of||!Array.isArray(a.cols)||!a.cols.length||!Array.isArray(a.rows))return null;var h=i==="sheet",c={};Object.keys(a).forEach(function(b){if(!bd[b])c[b]=ay(a[b]);});c.title=b(d.title,60)||b(a.title,60);var g=c.source&&typeof c.source==="object"?c.source:{file:"",rows:a.rows.length};if(!g.loaded&&d.loaded)g.loaded=String(d.loaded);if(h){delete c.reads;c.typed=Array.isArray(d.typed)?d.typed:Y(a);c.rows=[];c.dims={};Object.keys(a.dims||{}).forEach(function(a){c.dims[a]=[];});delete c.sheet;c.source={file:"Typed figures.csv",rows:a.rows.length};return c;}
c.source=g;var f=new Array(a.rows.length);for(var e=0;e<f.length;e++)f[e]=a.rows[e].slice();c.rows=f;c.dims={};Object.keys(a.dims||{}).forEach(function(b){c.dims[b]=Array.isArray(a.dims[b])?a.dims[b].slice():ay(a.dims[b]);});if(Array.isArray(a.typed))c.typed=a.typed.map(function(a){return Array.isArray(a)?a.slice():a;});return c;}
var ap=4,bh={compact:1,tall:1};function af(a){return Array.isArray(a)?a.map(function(a){return String(a&&typeof a==="object"?a.key:a);}):null;}
function O(k,u){var b=k&&typeof k==="object"?k:{},c=af(u),f={},e={},r={},t=function(b){var a={};return(Array.isArray(b)?b:[]).filter(function(b){if(typeof b!=="string"||b.length>120||a["k"+b]||(c&&!f["k"+b]))return false;a["k"+b]=1;return true;}).slice(0,2000);};if(c)c.forEach(function(a){f["k"+a]=1;});var g=t(b.order),h=t(b.hide),j={},m=0;if(c){g.forEach(function(a){r["k"+a]=1;});g=g.concat(c.filter(function(a){return!r["k"+a];}));if(g.join("\n")===c.join("\n"))g=[];if(h.length>=c.length)h=[];}
Object.keys(b.cw&&typeof b.cw==="object"?b.cw:{}).slice(0,2000).forEach(function(a){var d=+b.cw[a];if(a.length>120||(c&&!f["k"+a])||!(d>0)||!isFinite(d))return;j[a]=Math.max(0.4,Math.min(12,Math.round(d*100)/100));m++;});var i=Math.floor(+b.hold)||0;i=Math.max(0,c?Math.min(i,c.length-h.length-1):Math.min(i,2000));var l={},n=0;Object.keys(b.mine&&typeof b.mine==="object"?b.mine:{}).slice(0,200).forEach(function(a){var d={},e=(Array.isArray(b.mine[a])?b.mine[a]:[]).map(String).filter(function(a){if(!a||a.length>500||d["k"+a])return false;return(d["k"+a]=1);}).slice(0,1000);if(a.length>120||(c&&!f["k"+a])||e.length<2)return;l[a]=e;n++;});if(n)e.mine=l;var s={},p=0;Object.keys(b.tot&&typeof b.tot==="object"?b.tot:{}).slice(0,200).forEach(function(a){if(!/^f[a-z0-9]{1,24}$/i.test(a)||(c&&!f["k"+a])||typeof b.tot[a]!=="string"||!d(W,b.tot[a]))return;s[a]=b.tot[a];p++;});if(p)e.tot=s;var q={},o=0;Object.keys(b.per&&typeof b.per==="object"?b.per:{}).slice(0,2000).forEach(function(a){if(a.length>120||(c&&!f["k"+a])||!(b.per[a]===1||b.per[a]===2||b.per[a]===3))return;q[a]=b.per[a];o++;});if(o)e.per=q;if(g.length)e.order=g;if(h.length)e.hide=h;if(m)e.cw=j;if(i>0)e.hold=i;if(bh[b.rows]===1)e.rows=b.rows;if(a.cells&&a.cells.wornKept)Object.assign(e,a.cells.wornKept(b,c?function(a){return!!f["k"+a];}:null));return e;}
function aJ(e,f){var b=af(e)||[],a=O(f,b),d={},c={};b.forEach(function(b,a){d["k"+b]=a;});(a.hide||[]).forEach(function(a){c["k"+a]=1;});return{cols:(a.order||b).filter(function(a){return!c["k"+a];}).map(function(b){return{key:b,at:d["k"+b],w:(a.cw&&a.cw[b])||0};}),hold:a.hold||0,rows:a.rows||"normal",hidden:b.filter(function(a){return c["k"+a];})};}
function m(a){return function(e,d){var b=af(d)||[],c=JSON.parse(JSON.stringify(O(e,b)));a.apply(null,[c,b,aJ(b,c).cols.map(function(a){return a.key;})].concat(Array.prototype.slice.call(arguments,2)));return O(c,b);};}
var aK=function(a,d,e,b,c){a.cw=a.cw||{};if(+c>0)a.cw[String(b)]=+c;else delete a.cw[String(b)];};function cg(e,d){var a=e&&typeof e==="object"?e:{},c=function(a){return typeof a==="string"&&Object.prototype.hasOwnProperty.call(d,a)?d[a]:a;},b;if(!d||!Object.keys(d).length)return a;b=Object.assign({},a);["order","hide"].forEach(function(d){if(Array.isArray(a[d]))b[d]=a[d].map(c);});["cw","wear","top","end","mine","per"].forEach(function(f){var d=a[f],e={};if(!d||typeof d!=="object")return;Object.keys(d).forEach(function(a){e[c(a)]=d[a];});b[f]=e;});if(a.tb&&typeof a.tb==="object"){b.tb=Object.assign({},a.tb);["cv","fl"].forEach(function(d){if(Array.isArray(a.tb[d]))b.tb[d]=a.tb[d].map(function(a){if(!a||typeof a!=="object")return a;var b=Object.assign({},a,{c:c(a.c)});if(d==="cv"&&a.f!==undefined)b.f=c(a.f);return b;});});}
return b;}
var bg={clean:O,apply:aJ,follow:cg,FIT:ap,hide:m(function(a,e,d,c){var b=d.indexOf(String(c));if(b<0||d.length<2)return;a.hide=(a.hide||[]).concat([String(c)]);if(b<(a.hold||0))a.hold--;}),show:m(function(a,c,d,b){a.hide=(a.hide||[]).filter(function(a){return a!==String(b);});}),showAll:m(function(a){delete a.hide;}),move:m(function(g,h,e,c,b){c=String(c);var d=e.indexOf(c),a=g.order||h.slice();b=Math.max(0,Math.min(e.length,Math.floor(+b)||0));if(d<0||b===d||b===d+1)return;var f=b<e.length?e[b]:null;a=a.filter(function(a){return a!==c;});a.splice(f==null?a.length:a.indexOf(f),0,c);g.order=a;}),size:m(aK),fit:m(function(c,b,d,a,e){aK(c,b,d,a,Math.min(ap,+e||0));}),hold:m(function(a,c,d,b){a.hold=Math.floor(+b)||0;}),rows:m(function(b,c,d,a){b.rows=a;})};function aI(a){return!a||!f(a.rows);}
function ca(e){var a=(e.used||[]).map(function(a){return b(a,60);}).filter(function(a,c,b){return a&&b.indexOf(a)===c;}),c=a.length,d=+e.far||0;return{why:"Its data is kept as it was brought in"+(c===1?", because "+a[0]+" reads it":c===2?", because "+a[0]+" and "+a[1]+" read it":c>2?", because "+a[0]+", "+a[1]+" and "+(c-2)+" more read it":d?(d===1?", because a chart on a slide or another page reads it":", because charts on slides or other pages read it"):e.unread?", because your slides have not been read yet and one may read it":"")+".",way:"To change it, copy this data source or correct the file."};}
var g=a.cutSourcesColumnsChangesHeadings.workbookFormulas({formula:function(){var b=a.formula;return b?{come:b.come,tongues:b.tongues,ready:b.ready,dayNames:b.dayNames,born:b.born,later:b.later,shift:b.shift,fars:b.fars,before:b.before,moved:b.moved,lex:b.lex,here:b.here}:null;},cells:function(){var b=a.cells;return b?{sheet:b.sheet,result:b.result,trial:b.trial}:null;},numSay:function(b){return a.formula.numSay(b);},tnum:function(b){return a.cells.rules.tnum(b);},tdate:function(b){return a.cells.rules.tdate(b);},sheets:function(name,b,c){return a.ingest.sheets(name,b,c);},words:function(a){return Y(a);},saidAt:r,shapeOf:aX,edited:function(a){return L(a);}});var cL=g.sheets,c7=g.tongued,bY=g.formulas,cO=g.stoodFm,bZ=g.formulasAll,b0=g.formulasWhy,cG=g.rowsOld,c6=g.tongueSaid,cl=g.namesOld,ci=g.macros,b_=g.formulasSaid,b$=g.formulasOther;var K=100,bm=" \u00b7 ";function y(a){return/^[a-z0-9]{4,12}$/.test(String(a==null?"":a));}
function l(b){var a={};(Array.isArray(b)?b:[]).forEach(function(b){if(b&&y(b.id))a[b.id]=b;});return a;}
function o(a){return e(a).toLowerCase();}
function j(e,d,c){c=c||l(e);var a=c[String(d)],b;if(!a)return null;b=a.tab&&typeof a.tab==="object"?c[String(a.tab.of)]:null;return b&&Array.isArray(b.tabs)&&b.tabs.indexOf(a.id)>=0?b:a;}
function n(c,d,b){b=b||l(c);var a=j(c,d,b);if(!a)return[];if(!Array.isArray(a.tabs))return[{id:String(a.id),name:"",title:String(a.title)}];return a.tabs.filter(function(d,f,e){var c=b[d];return c&&c.tab&&typeof c.tab==="object"&&c.tab.of===a.id&&e.indexOf(d)===f;}).map(function(a){return{id:String(a),name:e(b[a].tab.name),title:String(b[a].title)};});}
function cW(a){var b=l(a),c=[];(Array.isArray(a)?a:[]).forEach(function(d){if(!d||!b[d.id]||j(a,d.id,b)!==d)return;var e=n(a,d.id,b);if(e.length)c.push({id:String(d.id),first:e[0].id,n:e.length,p:d});});return c;}
function cS(a){var b=l(a);return(Array.isArray(a)?a:[]).filter(function(c){return c&&(!b[c.id]||j(a,c.id,b)===c);});}
function a3(d,c,b){var a=j(d,c,b);return a&&typeof a.deck==="string"?a.deck:"";}
function cQ(a){var b=l(a);return(Array.isArray(a)?a:[]).filter(function(c){return c&&!a3(a,c.id,b);});}
function cT(a,d,c){var b=j(a,d);return(Array.isArray(a)?a:[]).map(function(d){if(!b||d!==b)return d;var a=Object.assign({},d);if(y(c))a.deck=String(c);else delete a.deck;return a;});}
function a5(a,b,c){a=e(a);b=e(b);return c>1&&b?a+bm+b:a;}
function z(a){var b=l(a);return(Array.isArray(a)?a:[]).map(function(c){var d=c&&b[c.id]?j(a,c.id,b):null;if(!d||d===c)return c;var e=a5(d.title,c.tab.name,n(a,d.id,b).length);return e===c.title?c:Object.assign({},c,{title:e});});}
function F(f,g){var d={},c=e(g)||"Sheet",b=c,a=1;(Array.isArray(f)?f:[]).forEach(function(a){d[o(a)]=1;});while(d[b.toLowerCase()]){a++;b=c.slice(0,59-String(a).length)+" "+a;}return b;}
function a4(c,a,d){return{id:String(a.id),title:e(a.name),file:b(a.file,200),when:a.when||d,alone:true,tab:{of:String(c),name:e(a.name)}};}
function cX(f,a,c){var d=(Array.isArray(f)?f:[]).slice();c=(Array.isArray(c)?c:[]).filter(function(a){return a&&y(a.id)&&e(a.name);});if(!a||!y(a.id)||!c.length)return d;d.push({id:String(a.id),title:e(a.title),file:b(a.file,200),when:a.when,alone:true,tabs:c.map(function(a){return String(a.id);})});c.forEach(function(b){d.push(a4(a.id,b,a.when));});return z(d);}
function a1(m,p,c,b){b=b||{};var d=(Array.isArray(m)?m:[]).slice(),f=l(d),a=j(d,p,f),e=a?n(d,a.id,f):[];if(!a||!c||!y(c.id)||f[c.id])return{why:"none"};if(e.length>=K)return{why:"full",said:"A data source holds up to "+K+" tabs."};var name=F(e.map(function(a){return a.name;}),c.name),k=d.indexOf(a);if(!Array.isArray(a.tabs)){if(!y(b.owner)||f[b.owner])return{why:"none"};var h=F([name],b.first||"Sheet 1"),g={id:String(b.owner),title:String(a.title),file:a.file,when:a.when,alone:true,tabs:[a.id]},i=Object.assign({},a,{tab:{of:g.id,name:h}});["seen","aside","back","deck"].forEach(function(b){if(a[b]){g[b]=a[b];delete i[b];}});d.splice(k,1,g,i);a=g;e=[{id:i.id,name:h}];name=F([h],c.name);}else{a=Object.assign({},a,{tabs:e.map(function(a){return a.id;})});d[k]=a;}
var o=b.at>=0&&b.at<=e.length?Math.floor(b.at):e.length;a.tabs=a.tabs.slice();a.tabs.splice(o,0,String(c.id));d.push(Object.assign(a4(a.id,{id:c.id,name:name,file:c.file,when:c.when},a.when),b.keep||{},{id:String(c.id),tab:{of:a.id,name:name}}));return{list:z(d),owner:a.id,name:name};}
function c$(i,h){var a=(Array.isArray(i)?i:[]).slice(),d=l(a),b=d[String(h)],c=b?j(a,h,d):null,g=c?n(a,c.id,d):[];if(!b||c===b||g.length<2)return{why:"last",said:"A data source has at least one tab."};var e=g.map(function(a){return a.id;}),f=e.indexOf(b.id);e.splice(f,1);a[a.indexOf(c)]=Object.assign({},c,{tabs:e});a.splice(a.indexOf(b),1);return{list:z(a),at:f,was:b};}
function cR(b,a,d){var c=a&&a.tab?a1(b,a.tab.of,{id:a.id,name:a.tab.name,file:a.file,when:a.when},{at:d,keep:a}):{why:"none"};return c.list||(Array.isArray(b)?b:[]);}
function cY(h,g,e){var a=(Array.isArray(h)?h:[]).slice(),f=l(a),c=j(a,g,f);if(!c||!Array.isArray(c.tabs))return a;var b=n(a,c.id,f).map(function(a){return a.id;}),d=b.indexOf(String(g));e=Math.max(0,Math.min(b.length-1,Math.floor(+e)||0));if(d<0||d===e)return a;b.splice(d,1);b.splice(e,0,String(g));a[a.indexOf(c)]=Object.assign({},c,{tabs:b});return a;}
function c1(h,g,name){var b=(Array.isArray(h)?h:[]).slice(),d=l(b),a=d[String(g)],c=a?j(b,g,d):null;name=e(name);if(!a||!c||c===a)return{why:"none"};if(!name)return{why:"empty"};var f=n(b,c.id,d).filter(function(b){return b.id!==a.id&&b.name.toLowerCase()===name.toLowerCase();})[0];if(f)return{why:"taken",said:"Another tab is called "+f.name+"."};b[b.indexOf(a)]=Object.assign({},a,{tab:Object.assign({},a.tab,{of:c.id,name:name})});return{list:z(b),name:name};}
function c2(d,f,c){var a=(Array.isArray(d)?d:[]).slice(),b=j(a,f);c=e(c);if(!b||!c)return a;a[a.indexOf(b)]=Object.assign({},b,{title:c});return z(a);}
function cV(b,d,a,e){var c=n(b,d).map(function(a){return a.id;});a=Array.isArray(a)?a:[];return(Array.isArray(b)?b:[]).map(function(b){if(!b||c.indexOf(b.id)<0||!b.tab)return b;var f=a.indexOf(b.id)>=0;if(f===!!b.tab.gone)return b;var d=Object.assign({},b.tab);if(f)d.gone=String(e);else delete d.gone;return Object.assign({},b,{tab:d});});}
function c3(f,d){var c=d[0].rec,e=0,a=null;d.forEach(function(c){e+=c.rec.rows;var b=ac(c.health);if(b&&(!a||b.found>a.h.found))a={h:b,name:c.name};});return Object.assign({},c,{id:String(f.id),name:b(f.title,80),rows:e,tabs:d.length,health:a?a.h:null,healthAt:a&&a.h.found?a.name:"",tabNames:d.map(function(a){return a.name;}),meta:[c.file||"",al(d.length,"tab","tabs"),aU(e),c.when?"loaded "+c.when:""].filter(function(a){return a;}).join(" \u00b7 ")});}
function al(a,c,b){return a.toLocaleString("en-US")+" "+(a===1?c:b);}
function a2(e,f){var c=[],a=e&&e.pivot,d=Math.max(0,Math.floor(+(e&&e.drawn)||0));if(a&&a.alone)c.push("A summary made from "+(a.inside?(a.from?"the sheet "+b(a.from,120):"a table of this file"):"data outside this file")+(f?": it comes in as the values it shows.":". It comes in as the values it shows."));else if(a&&a.beside)c.push(a.beside===1?"1 summary beside the table is left out.":Math.floor(+a.beside)+" summaries beside the table are left out.");if(d)c.push(d===1?"1 chart on this sheet is not brought in.":d+" charts on this sheet are not brought in.");return c;}
function cZ(i,f){var a=f&&f.max>=0?f.max:K,d=0,c=[],g=[];var h=(Array.isArray(i)?i:[]).map(function(f,o){f=f||{};var i=!!f.data,p=!!(f.pivot&&f.pivot.alone),h={at:o,sheet:String(f.sheet==null?"":f.sheet),can:i,on:i&&!f.offered&&d<a,hidden:!!f.hidden,why:i?"":b(f.why,300)||"This sheet could not be read.",name:"",line:"",notes:a2(f)};if(p)h.summary=true;if(!i)return h;if(h.on)d++;var k=e(h.sheet)||"Sheet "+(o+1);h.name=F(c,k);c.push(h.name);if(h.name!==k)g.push("The sheet \u201c"+k+"\u201d comes in as \u201c"+h.name+"\u201d: \u201c"+c.filter(function(a){return a.toLowerCase()===k.toLowerCase();})[0]+"\u201d is the same name but for capitals.");var n=f.hid||{},m=Math.max(0,Math.floor(+n.rows||0)),l=Math.max(0,Math.floor(+n.cols||0)),j=[];if(m)j.push(al(m,"hidden row","hidden rows"));if(l)j.push(al(l,"hidden column","hidden columns"));if(j.length)h.line=j.join(" and ")+(m+l===1?" is":" are")+" read too.";return h;});return{items:h,said:g,max:a,full:"A data source holds up to "+a+" tabs. Leave one out first."};}
function am(c,d){var a=(c||[]).map(k).filter(Boolean).sort().join("\u0001"),b=(d||[]).map(k).filter(Boolean).sort().join("\u0001");return!!a&&a===b;}
function c_(b,a){b=Array.isArray(b)?b:[];a=Array.isArray(a)?a:[];var d={same:[],asked:[],fresh:[],gone:[]},j={},c={},f=function(b){return!j[b]&&a[b]&&Array.isArray(a[b].heads);};var e=function(a){return String(a.sheet||a.name||"");},g=function(b,a,e){j[a]=c[b.id]=1;d.same.push(e?{id:b.id,at:a,first:true}:{id:b.id,at:a});};b.forEach(function(d){var c=e(d),b;if(!c)return;for(b=0;b<a.length;b++)if(f(b)&&String(a[b].sheet)===c){g(d,b);return;}});b.forEach(function(d){if(c[d.id]||!e(d))return;var h=o(e(d)),j=b.filter(function(a){return!c[a.id]&&o(e(a))===h;}),i=a.map(function(b,a){return a;}).filter(function(b){return f(b)&&o(a[b].sheet)===h;});if(j.length===1&&i.length===1)g(d,i[0]);});b.forEach(function(h){var d=o(String(h.name||""));if(c[h.id]||!d||d===o(e(h))||b.filter(function(a){return!c[a.id]&&o(String(a.name||""))===d;}).length!==1)return;var i=a.map(function(b,a){return a;}).filter(function(b){return f(b)&&o(a[b].sheet)===d;});if(i.length===1)g(h,i[0]);});var h={};b.forEach(function(b,a){h[b.id]=a;});d.same.sort(function(a,b){return h[a.id]-h[b.id];});var i=function(b){return f(b)&&!a[b].pivot;};if(b.length===1&&!d.same.length){var k=a.map(function(b,a){return a;}).filter(i)[0];if(k!=null)g(b[0],k,true);}
b.forEach(function(f){if(c[f.id])return;var e=a.map(function(b,a){return a;}).filter(function(b){return i(b)&&am(a[b].heads,f.heads);});if(e.length!==1||b.filter(function(b){return!c[b.id]&&am(a[e[0]].heads,b.heads);}).length!==1)return;d.asked.push({id:f.id,at:e[0]});});d.asked.forEach(function(a){j[a.at]=c[a.id]=1;});a.forEach(function(b,a){if(i(a))d.fresh.push(a);});b.forEach(function(a){if(!c[a.id])d.gone.push(a.id);});return d;}
function c0(d,f,e){var b={};(f||[]).forEach(function(a){b[a.id]=a.name||a.sheet||"";});var c=d.gone.map(function(a){return b[a];}),a=d.fresh.map(function(a){return String(e[a].sheet);});return{gone:c.length?"No longer in the file: "+c.join(", ")+(c.length===1?". It keeps its last rows.":". They keep their last rows."):"",fresh:a.length?"New in this file: the "+(a.length===1?"sheet "+a[0]+". Tick it to add it as a tab.":"sheets "+a.join(", ")+". Tick one to add it as a tab."):"",asked:d.asked.map(function(a){return{id:a.id,at:a.at,said:"The sheet "+e[a.at].sheet+" has the same columns as the tab "+b[a.id]+", which is not in this file. Is it the same, under a new name?"};})};}
function cU(b){var a={};return(Array.isArray(b)?b:[]).map(function(f,g){var e=String(f==null?"":f),d=e.replace(/[\[\]:*?\/\\"']/g," ").replace(/\s+/g," ").trim().slice(0,30).trim()||"Sheet "+(g+1),b=d,c=1;while(a[b.toLowerCase()]){c++;b=d.slice(0,29-String(c).length).trim()+" "+c;}a[b.toLowerCase()]=1;return{name:b,cut:b!==e};});}
var bl={MAX:K,owner:function(b,a){return j(b,a);},list:function(b,a){return n(b,a);},heads:cW,counted:cS,deck:function(b,a){return a3(b,a);},apart:cQ,decked:cT,named:a5,titled:z,make:cX,add:a1,out:c$,back:cR,move:cY,rename:c1,retitle:c2,free:F,gone:cV,tile:c3,offer:cZ,beside:a2,plan:c_,planSaid:c0,same:am,fileNames:cU};a.sources={UNREAD:X,fileDays:aA,rowsAt:aV,shapeOf:aX,shapeNext:cI,stood:cN,stoodBy:a0,stoodSaid:cP,rowsOld:cG,namesOld:cl,sheets:cL,tongueSaid:c6,tongued:c7,filed:C,covers:bI,isRate:b8,perOf:cw,perMade:cv,perLaid:cu,handKind:aB,readAs:cA,ownReaders:aO,unmade:da,anew:au,ownKey:i,ranges:aR,stoodFm:cO,fmKeys:D,fmStands:_,asFormula:bu,lost:ch,TYPED:{k:"num",th:0},says:aW,zeroed:bb,saidAt:r,dayAt:Z,dayWords:$,formOf:aa,worn:dd,figWords:M,monthIn:ck,firstDay:bU,daysCome:bK,kept:ca,labelled:w,headAt:E,headLow:b3,headFirst:b2,headRow:b4,headless:b5,offered:ai,keyNow:h,columnOf:bD,loops:aL,readBy:aS,readsOf:cB,written:A,known:aC,gone:b1,uses:db,elsewhere:bQ,needed:cn,deeper:bL,leads:ce,changes:bA,editsKept:bO,formula:bX,origin:cq,columnLine:bC,look:bg,asked:av,filters:bS,parts:bJ,whole:dc,pieces:aQ,bulk:bx,SHEET_LISTS:v,MAPS:B,PART:u,needs:x,readers:ak,rowsOf:S,loaded:aI,brief:bv,briefOf:bw,issuesOf:b9,health:b6,healthOf:ac,sheet:cJ,of:cp,acts:bp,line:aE,when:U,KINDS:H,DIVIDED:t,ratio:cz,divided:bM,KIND_SETS:ao,kindRows:cc,kindCounts:cb,route:R,idOf:ad,record:cC,derive:p,header:k,tidy:e,heads:ab,linkable:cf,columnStart:bE,names:ah,naming:cm,renamed:q,links:aF,adopt:bq,rekey:aT,tiles:c5,menu:cj,find:bT,alone:at,titled:a7,column:bB,cells:Y,copy:bF,copyWays:bH,copyName:bG,state:a$,stateSaid:a_,edits:bN,alike:br,editsSaid:bP,edited:L,editedSaid:az,replaceSaid:cE,KEEP_MINE:be};a.sources.ticked=a6;a.sources.tickOnes=c4;a.sources.sameFormula=cH;a.sources.laidOver=cd;a.sources.fillsKept=bR;a.sources.refilled=cD;a.sources.formulas=bY;a.sources.formulasOther=b$;a.sources.formulasAll=bZ;a.sources.formulasSaid=b_;a.sources.macros=ci;a.sources.formulasWhy=b0;a.sources.calledNext=bz;a.sources.namesNow=P;a.sources.calledBy=by;a.sources.follows=bV;a.sources.followsSaid=bW;a.sources.tabs=bl;a.sources.apartRows=bt;a.sources.pastNext=ct;a.sources.pastFits=cs;a.sources.twins=c8;a.sources.twinsSaid=c9;a.sources.anewHolds=bs;a.sources.piled=cx;a.sources.piledSaid=cy;a.sources.PILED=bi;a.sources.PILED_ADD=bj;a.sources.PILED_DOWN=bk;})();
