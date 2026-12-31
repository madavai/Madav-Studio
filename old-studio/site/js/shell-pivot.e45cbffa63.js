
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
function pivotRules(ask) {
var SEP = "", CUT = "", REST = "~", DENSE = 1048576, PCT = { row: 1, col: 1, tot: 1, par: 1, rup: 1, pdf: 1 };
function column(vals) {
var n2 = vals.length, v = new Float64Array(n2), has = new Uint8Array(n2), S = ask.exact().S, unit2 = true, most = 0, held = 0, i, x, u;
for (i = 0; i < n2; i++) {
x = vals[i];
if (typeof x !== "number" || !isFinite(x)) continue;
has[i] = 1;
held++;
v[i] = x;
if (unit2) {
u = Math.round(x * S);
most += Math.abs(u);
if (u / S !== x || most > 9007199254740991) unit2 = false;
}
}
if (unit2) for (i = 0; i < n2; i++) v[i] = Math.round(v[i] * S);
return { v, has, unit: unit2, gaps: held < n2 };
}
function pairs(every, pair) {
var a = new Array(every.length), b = new Array(every.length), i, p;
for (i = 0; i < a.length; i++) {
p = pair(every[i]);
a[i] = p ? p[0] : null;
b[i] = p ? p[1] : null;
}
return [column(a), column(b)];
}
function regroup(G, fn) {
var to = new Int32Array(G.keys.length), keys = [], at2 = {}, i, k;
for (i = 0; i < G.keys.length; i++) {
k = String(fn(G.keys[i]));
if (!Object.prototype.hasOwnProperty.call(at2, k)) {
at2[k] = keys.length;
keys.push(k);
}
to[i] = at2[k];
}
var out = new Int32Array(G.at.length);
for (i = 0; i < out.length; i++) out[i] = G.at[i] < 0 ? -1 : to[G.at[i]];
return { at: out, keys };
}
function bins(col, w) {
var n2 = col.v.length, at2 = new Int32Array(n2), keys = [], seen =   new Map(), s = col.unit ? ask.exact().S : 1, whole2 = true, i, b, g, x;
for (i = 0; i < n2; i++) {
if (!col.has[i]) {
g = seen.get("");
if (g === void 0) {
g = keys.length;
seen.set("", g);
keys.push("");
}
at2[i] = g;
continue;
}
x = col.v[i] / s;
if (whole2 && x % 1) whole2 = false;
b = Math.floor(x / w);
g = seen.get(b);
if (g === void 0) {
g = keys.length;
seen.set(b, g);
keys.push(String(Math.round(b * w * 1e6) / 1e6));
}
at2[i] = g;
}
return { at: at2, keys, whole: whole2 && w % 1 === 0 };
}
function step(lo, hi) {
var span = hi - lo || Math.abs(hi) || 1, p = Math.pow(10, Math.floor(Math.log(span / 8) / Math.LN10)), f = span / 8 / p;
return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p;
}
function narrow(ln, tests) {
if (!tests.length) return ln;
var out = new Int32Array(ln.length), n2 = 0, i, j, t, m, ok;
for (i = 0; i < ln.length; i++) {
ok = true;
for (j = 0; j < tests.length; j++) {
t = tests[j];
m = t.at[ln[i]];
if (m >= 0 && t.drop[m]) {
ok = false;
break;
}
}
if (ok) out[n2++] = ln[i];
}
return out.subarray(0, n2);
}
function moves(x) {
return x.as === "dif" || x.as === "pdf";
}
function periods(pv, timed) {
var e = pv.c[pv.c.length - 1];
return e && timed(e) && pv.v.some(moves) ? pv.c.filter(timed) : null;
}
function two(pv, ln, each, n2) {
if (pv.v.every(moves)) return { ln: each, on: null };
var a = new Uint8Array(n2), b = new Uint8Array(n2), out = [], i;
for (i = 0; i < ln.length; i++) a[ln[i]] = 1;
for (i = 0; i < each.length; i++) b[each[i]] = 1;
for (i = 0; i < n2; i++) if (a[i] || b[i]) out.push(i);
var on = pv.v.map(function(x) {
return moves(x) ? b : a;
});
on.all = a;
return { ln: Int32Array.from(out), on };
}
function some(v, m) {
var n2 = m.length, o = Object.assign({}, v, { on: m }), i;
if (v.g) {
var no = v.none == null || v.none < 0 ? v.g.keys.length : v.none, at2 = new Int32Array(n2);
for (i = 0; i < n2; i++) at2[i] = m[i] ? v.g.at[i] : no;
o.g = { at: at2, keys: v.g.keys };
o.none = no;
return o;
}
o.has = new Uint8Array(n2);
if (v.v) o.v = new Float64Array(n2);
for (i = 0; i < n2; i++) if (m[i]) {
o.has[i] = v.has ? v.has[i] : 1;
if (v.v) o.v[i] = v.v[i];
}
o.gaps = true;
return o;
}
function work(pv, S) {
var nr = pv.r.length, nc = pv.c.length, F = S.fields, add = S.add || ask.exact().add, X = ask.exact().S, V = S.vals, ln = S.ln, N, x, f, ON = S.on || null;
if (ON) V = V.map(function(v, i) {
return v && some(v, ON[i]);
});
if (F.length) {
var keep = new Int32Array(ln.length), kn = 0;
for (x = 0; x < ln.length; x++) {
for (f = 0; f < F.length; f++) if (F[f].at[ln[x]] < 0) break;
if (f === F.length) keep[kn++] = ln[x];
}
ln = keep.subarray(0, kn);
}
N = ln.length;
var sig = JSON.stringify([pv.r, pv.c, pv.v[0] || 0]);
function root() {
return { n: 1, par: [-1], key: [""], at: null, F: null, up: null, paths: [""] };
}
function paths(L) {
if (!L.paths || L.paths.length < L.n) {
var up2 = paths(L.up), a = L.paths || (L.paths = []), i;
for (i = a.length; i < L.n; i++) a.push((L.up.up ? up2[L.par[i]] + SEP : "") + L.key[i]);
L.find = null;
}
return L.paths;
}
function find(L, p) {
if (!L.find) {
var a = paths(L), m = L.find =   new Map(), i;
for (i = 0; i < a.length; i++) m.set(a[i], i);
}
var id = L.find.get(p);
return id === void 0 ? -1 : id;
}
function kids(L) {
if (!L.kids || L.kn !== L.n) {
var k = L.kids = [], i;
for (i = 0; i < L.up.n; i++) k.push([]);
for (i = 0; i < L.n; i++) k[L.par[i]].push(i);
L.kn = L.n;
}
return L.kids;
}
function pairOf(A, B) {
var nB = B.n, size = A.n * nB, at2 = new Int32Array(N), n2 = 0, idx = null, ka = null, kb = null, i, k, s, a, b;
if (size <= DENSE) {
n2 = size;
for (i = 0; i < N; i++) at2[i] = (A.at ? A.at[i] : 0) * nB + (B.at ? B.at[i] : 0);
} else {
idx =   new Map();
ka = [];
kb = [];
for (i = 0; i < N; i++) {
a = A.at ? A.at[i] : 0;
b = B.at ? B.at[i] : 0;
k = a * nB + b;
s = idx.get(k);
if (s === void 0) {
s = n2++;
idx.set(k, s);
ka.push(a);
kb.push(b);
}
at2[i] = s;
}
}
var lines = new Int32Array(n2);
for (i = 0; i < N; i++) lines[at2[i]]++;
return { at: at2, n: n2, nA: A.n, nB, idx, ka, kb, lines, vals: [], A, B };
}
function occOf(Pr) {
if (!Pr.occ) {
var o = [], s;
for (s = 0; s < Pr.n; s++) if (Pr.lines[s]) o.push(s);
Pr.occ = Int32Array.from(o);
}
return Pr.occ;
}
function rolled(Fp, A, B, par, cols) {
var nB = B.n, size = A.n * nB, dense = size <= DENSE, occ = occOf(Fp), m = occ.length, to = new Int32Array(m), lines = dense ? new Int32Array(size) : [], idx = dense ? null :   new Map(), ka = dense ? null : [], kb = dense ? null : [], mine = [], n2 = dense ? size : 0, x2, s, a, b, k, t;
for (x2 = 0; x2 < m; x2++) {
s = occ[x2];
if (Fp.idx) {
a = Fp.ka[s];
b = Fp.kb[s];
} else {
a = s / Fp.nB | 0;
b = s - a * Fp.nB;
}
if (cols) b = par ? par[b] : 0;
else a = par ? par[a] : 0;
if (dense) t = a * nB + b;
else {
k = a * nB + b;
t = idx.get(k);
if (t === void 0) {
t = n2++;
idx.set(k, t);
lines.push(0);
ka.push(a);
kb.push(b);
}
}
if (!lines[t]) mine.push(t);
lines[t] += Fp.lines[s];
to[x2] = t;
}
return { at: null, n: n2, nA: A.n, nB, idx, ka, kb, lines: dense ? lines : Int32Array.from(lines), vals: [], A, B, from: Fp, to, occ: Int32Array.from(mine) };
}
function atOf(Pr) {
if (Pr.at) return Pr.at;
var A = Pr.A, B = Pr.B, nB = Pr.nB, at2 = Pr.at = new Int32Array(N), i;
if (!Pr.idx) for (i = 0; i < N; i++) at2[i] = (A.at ? A.at[i] : 0) * nB + (B.at ? B.at[i] : 0);
else for (i = 0; i < N; i++) at2[i] = Pr.idx.get((A.at ? A.at[i] : 0) * nB + (B.at ? B.at[i] : 0));
return at2;
}
function slot(Pr, a, b) {
if (a >= Pr.nA || b >= Pr.nB) return -1;
if (!Pr.idx) return a * Pr.nB + b;
var s = Pr.idx.get(a * Pr.nB + b);
return s === void 0 ? -1 : s;
}
function fill(Pr, v, vi2) {
var o = fill0(Pr, v, vi2), a, i;
if (v.on && !o.l) {
a = atOf(Pr);
o.l = new Int32Array(Pr.n);
for (i = 0; i < N; i++) if (v.on[ln[i]]) o.l[a[i]]++;
}
return o;
}
function fill0(Pr, v, vi2) {
var n2 = Pr.n, at2 = null, col = v.v, has = v.has, ag = v.ag, o = { ag }, i, j, s, y, d2;
if (v.g) {
var none = v.none == null ? -1 : v.none;
if (ag !== "diff") {
o.ag = "count";
if (none < 0) {
o.c = Pr.lines;
return o;
}
if (Pr.from && vi2 != null) return up(Pr, filled(Pr.from, vi2));
at2 = atOf(Pr);
o.c = new Int32Array(n2);
for (i = 0; i < N; i++) if (v.g.at[ln[i]] !== none) o.c[at2[i]]++;
return o;
}
at2 = atOf(Pr);
o.set = new Array(n2);
for (i = 0; i < N; i++) {
j = v.g.at[ln[i]];
if (j === none) continue;
s = at2[i];
(o.set[s] || (o.set[s] =   new Set())).add(j);
}
return o;
}
if ((ag === "count" || !col) && !has) {
o.ag = "count";
o.c = Pr.lines;
return o;
}
if (Pr.from && vi2 != null && (ag === "count" || !col || ag === "min" || ag === "max" || (ag === "sum" || ag === "avg") && v.unit)) return up(Pr, filled(Pr.from, vi2));
at2 = atOf(Pr);
if (ag === "count" || !col) {
o.ag = "count";
o.c = new Int32Array(n2);
for (i = 0; i < N; i++) if (has[ln[i]]) o.c[at2[i]]++;
return o;
}
if (ag === "sum" || ag === "avg") {
o.s = new Float64Array(n2);
if (ag === "avg" || has && v.gaps) o.c = new Int32Array(n2);
if (v.unit) {
o.u = new Float64Array(n2);
for (i = 0; i < N; i++) {
j = ln[i];
o.u[at2[i]] += col[j];
}
for (s = 0; s < n2; s++) o.s[s] = o.u[s] / X;
} else for (i = 0; i < N; i++) {
j = ln[i];
if (!has || has[j]) o.s[at2[i]] = add(o.s[at2[i]], col[j]);
}
if (o.c) {
for (i = 0; i < N; i++) if (!has || has[ln[i]]) o.c[at2[i]]++;
}
return o;
}
if (ag === "div") {
o.s = new Float64Array(n2);
o.c = new Float64Array(n2);
o.k = v.by || 1;
[[v.two[0], o.s], [v.two[1], o.c]].forEach(function(q) {
var w = q[0], to = q[1], i2, j2;
for (i2 = 0; i2 < N; i2++) {
j2 = ln[i2];
if (has[j2]) to[at2[i2]] = w.unit ? to[at2[i2]] + w.v[j2] : add(to[at2[i2]], w.v[j2]);
}
if (w.unit) for (i2 = 0; i2 < n2; i2++) to[i2] /= X;
});
return o;
}
d2 = v.unit ? X : 1;
if (ag === "min" || ag === "max") {
o.x = new Float64Array(n2).fill(ag === "min" ? Infinity : -Infinity);
for (i = 0; i < N; i++) {
j = ln[i];
if (has && !has[j]) continue;
y = col[j] / d2;
s = at2[i];
if (ag === "min" ? y < o.x[s] : y > o.x[s]) o.x[s] = y;
}
return o;
}
if (ag === "diff") {
o.set = new Array(n2);
for (i = 0; i < N; i++) {
j = ln[i];
if (has && !has[j]) continue;
s = at2[i];
(o.set[s] || (o.set[s] =   new Set())).add(col[j]);
}
return o;
}
o.list = new Array(n2);
for (i = 0; i < N; i++) {
j = ln[i];
if (has && !has[j]) continue;
s = at2[i];
(o.list[s] || (o.list[s] = [])).push(col[j] / d2);
}
return o;
}
function filled(Pr, vi2) {
if (Pr.vals[vi2]) return Pr.vals[vi2];
var v = V[vi2], ag = agOf(vi2), w;
for (w = 0; w < vi2; w++) if (V[w] && Pr.vals[w] && V[w].on === v.on && agOf(w) === ag && (v.g ? V[w].g === v.g : !V[w].g && V[w].v === v.v && V[w].has === v.has && !!V[w].unit === !!v.unit)) return Pr.vals[vi2] = Pr.vals[w];
return Pr.vals[vi2] = fill(Pr, Object.assign({}, v, { ag }), vi2);
}
function up(Pr, f2) {
var n2 = Pr.n, occ = Pr.from.occ, to = Pr.to, m = occ.length, o = { ag: f2.ag }, x2, t, y;
if (f2.c) {
o.c = new Int32Array(n2);
for (x2 = 0; x2 < m; x2++) o.c[to[x2]] += f2.c[occ[x2]];
}
if (f2.u) {
o.u = new Float64Array(n2);
for (x2 = 0; x2 < m; x2++) o.u[to[x2]] += f2.u[occ[x2]];
o.s = new Float64Array(n2);
for (t = 0; t < n2; t++) o.s[t] = o.u[t] / X;
}
if (f2.l) {
o.l = new Int32Array(n2);
for (x2 = 0; x2 < m; x2++) o.l[to[x2]] += f2.l[occ[x2]];
}
if (f2.x) {
o.x = new Float64Array(n2).fill(f2.ag === "min" ? Infinity : -Infinity);
for (x2 = 0; x2 < m; x2++) {
y = f2.x[occ[x2]];
t = to[x2];
if (f2.ag === "min" ? y < o.x[t] : y > o.x[t]) o.x[t] = y;
}
}
return o;
}
function rawOf(o, Pr, s) {
var a, n2, h, m, t, i, L = o.l || Pr.lines;
switch (o.ag) {
case "count":
return L[s] ? o.c[s] : null;
case "sum":
return (o.c ? o.c[s] : L[s]) ? o.s[s] : null;
case "avg":
return o.c[s] ? o.s[s] / o.c[s] : null;
case "div":
return o.c[s] ? o.s[s] * o.k / o.c[s] : null;
case "min":
case "max":
return isFinite(o.x[s]) ? o.x[s] : null;
case "diff":
return L[s] && o.set[s] ? o.set[s].size : null;
}
a = o.list[s];
if (!a || !a.length) return null;
n2 = a.length;
if (o.ag === "med") {
if (!a.sorted) {
a.sort(function(p, q) {
return p - q;
});
a.sorted = 1;
}
h = n2 >> 1;
return n2 % 2 ? a[h] : (a[h - 1] + a[h]) / 2;
}
if (n2 < 2) return null;
for (m = 0, i = 0; i < n2; i++) m += a[i];
m /= n2;
for (t = 0, i = 0; i < n2; i++) t += (a[i] - m) * (a[i] - m);
return Math.sqrt(t / (n2 - 1));
}
function agOf(vi2) {
var v = V[vi2], x2 = pv.v[vi2];
return v.g ? x2.ag === "diff" ? "diff" : "count" : x2.ag || v.own || "sum";
}
var ASKED = {}, PAIRS = {};
function asked(vi2, i, j) {
var id = vi2 + ":" + i + ":" + j;
if (ASKED[id]) return ASKED[id];
var m = ASKED[id] =   new Map(), A = S.ask ? S.ask(vi2, i, j, keptOf(W.R, i), keptOf(W.C, j), sig) : null;
if (!A) return m;
if (!i && !j) {
if (A.total != null) m.set("0|0", A.total);
return m;
}
Object.keys(A.v || {}).forEach(function(k) {
var cut = i && j ? k.indexOf(CUT) : -1, a = i ? node(W.R, i, cut < 0 ? k : k.slice(0, cut)) : 0, b = j ? node(W.C, j, cut < 0 ? k : k.slice(cut + 1)) : 0;
if (a >= 0 && b >= 0 && A.v[k] != null) m.set(a + "|" + b, A.v[k]);
});
return m;
}
function node(Ls, i, p) {
var L = Ls[i], id = find(L, p);
if (id >= 0 || !i) return id;
var cut = p.lastIndexOf(SEP), up2 = node(Ls, i - 1, cut < 0 ? "" : p.slice(0, cut));
if (up2 < 0) return -1;
id = L.n++;
L.par.push(up2);
L.key.push(cut < 0 ? p : p.slice(cut + 1));
L.paths.push(p);
L.find.set(p, id);
return id;
}
function keptOf(Ls, i) {
var out = [], d2;
for (d2 = 1; d2 <= i; d2++) out.push(Ls[d2].kept || null);
return out;
}
function raw(vi2, i, a, j, b) {
if (!V[vi2]) {
var q = asked(vi2, i, j).get(a + "|" + b);
return q === void 0 ? null : q;
}
var Pr = PAIRS[i + ":" + j], s = slot(Pr, a, b);
if (s < 0) return null;
return rawOf(filled(Pr, vi2), Pr, s);
}
function grow(Ls, d2, e, G, cols) {
var prev = Ls[d2 - 1], at2 = new Int32Array(N), par = [], key = [], n1 = G.keys.length + 1, tab = prev.n * n1 <= DENSE ? new Int32Array(prev.n * n1).fill(-1) : null, idx = tab ? null :   new Map(), i, p, m, k, id;
if (tab) for (i = 0; i < N; i++) {
p = prev.at ? prev.at[i] : 0;
m = G.at[ln[i]];
k = p * n1 + m;
id = tab[k];
if (id < 0) {
id = tab[k] = par.length;
par.push(p);
key.push(G.keys[m]);
}
at2[i] = id;
}
else for (i = 0; i < N; i++) {
p = prev.at ? prev.at[i] : 0;
m = G.at[ln[i]];
k = p * n1 + m;
id = idx.get(k);
if (id === void 0) {
id = par.length;
idx.set(k, id);
par.push(p);
key.push(G.keys[m]);
}
at2[i] = id;
}
var L = Ls[d2] = { n: par.length, par, key, at: at2, F: G, up: prev, e };
var cut = !cols && d2 === nr && nr > 1 && pv.cut ? pv.cut : 0;
if (!(e.top || e.min != null || cut) || !pv.v.length || cut && L.n <= cut + 1) return;
var val = new Array(L.n), rootL = root(), Pr, o;
if (V[0]) {
Pr = cols ? pairOf(rootL, L) : pairOf(L, rootL);
o = fill(Pr, Object.assign({}, V[0], { ag: agOf(0) }));
for (i = 0; i < L.n; i++) val[i] = rawOf(o, Pr, i);
} else {
var before = keptOf(Ls, d2 - 1).concat([null]), A = S.ask ? cols ? S.ask(0, 0, d2, [], before, sig + "?") : S.ask(0, d2, 0, before, [], sig + "?") : null, ps = paths(L);
for (i = 0; i < L.n; i++) val[i] = A && A.v && A.v[ps[i]] != null ? A.v[ps[i]] : null;
}
var ks = kids(L), to = new Int32Array(L.n).fill(-1), np = [], nk = [], kept =   new Map(), ups = paths(prev), big = null, hid = [];
if (cut) {
big = new Uint8Array(L.n);
Array.from({ length: L.n }, function(x2, a) {
return a;
}).sort(function(a, b) {
return (val[b] || 0) - (val[a] || 0) || a - b;
}).slice(0, cut).forEach(function(a) {
big[a] = 1;
});
}
ks.forEach(function(list, pa) {
var s = list.slice().sort(function(a, b) {
return (val[b] == null ? -Infinity : val[b]) - (val[a] == null ? -Infinity : val[a]);
}), stay = s;
if (big) stay = s.filter(function(a) {
return big[a];
});
if (e.min != null) stay = stay.filter(function(a) {
return val[a] != null && val[a] >= e.min;
});
if (e.top && stay.length > e.top + (stay.length === s.length ? 1 : 0)) stay = stay.slice(0, e.top);
if (stay.length === s.length) {
list.forEach(function(a) {
to[a] = np.length;
np.push(pa);
nk.push(key[a]);
});
return;
}
var on = {};
stay.forEach(function(a) {
on[a] = 1;
});
var set =   new Set();
list.forEach(function(a) {
if (on[a]) {
to[a] = np.length;
np.push(pa);
nk.push(key[a]);
set.add(key[a]);
}
});
var rest = np.length;
np.push(pa);
nk.push(REST);
list.forEach(function(a) {
if (!on[a]) to[a] = rest;
});
kept.set(ups[pa], set);
if (big) hid.push(rest);
});
for (i = 0; i < N; i++) at2[i] = to[at2[i]];
L.was = L.n;
L.n = np.length;
L.par = np;
L.key = nk;
L.kids = null;
L.paths = null;
L.find = null;
if (kept.size) L.kept = kept;
if (hid.length) {
L.hid = new Uint8Array(L.n);
hid.forEach(function(a) {
L.hid[a] = 1;
});
}
}
var W = { pv, n: N, F, nr, nc, R: [root()], C: [root()] }, d;
for (d = 1; d <= nr; d++) grow(W.R, d, pv.r[d - 1], F[d - 1], false);
for (d = 1; d <= nc; d++) grow(W.C, d, pv.c[d - 1], F[nr + d - 1], true);
var vi, i0, j0;
for (i0 = nr; i0 >= 0; i0--) for (j0 = nc; j0 >= 0; j0--) PAIRS[i0 + ":" + j0] = i0 === nr && j0 === nc ? pairOf(W.R[nr], W.C[nc]) : i0 < nr ? rolled(PAIRS[i0 + 1 + ":" + j0], W.R[i0], W.C[j0], i0 ? W.R[i0 + 1].par : null, false) : rolled(PAIRS[i0 + ":" + (j0 + 1)], W.R[i0], W.C[j0], j0 ? W.C[j0 + 1].par : null, true);
for (vi = 0; vi < pv.v.length; vi++) for (i0 = 0; i0 <= nr; i0++) for (j0 = 0; j0 <= nc; j0++) {
if (V[vi]) raw(vi, i0, 0, j0, 0);
else asked(vi, i0, j0);
}
var vis = null, a0;
if (nr > 1 && W.R[nr].hid) {
vis = [];
for (d = 1; d <= nr; d++) vis[d] = new Uint8Array(W.R[d].n);
for (a0 = 0; a0 < W.R[nr].n; a0++) vis[nr][a0] = W.R[nr].hid[a0] ? 0 : 1;
for (d = nr; d > 1; d--) for (a0 = 0; a0 < W.R[d].n; a0++) if (vis[d][a0]) vis[d - 1][W.R[d].par[a0]] = 1;
}
W.R.concat(W.C).forEach(function(L) {
if (L.up) kids(L);
});
Object.keys(PAIRS).forEach(function(k) {
var Pr = PAIRS[k];
Pr.at = Pr.from = Pr.to = Pr.occ = Pr.ka = Pr.kb = Pr.A = Pr.B = null;
Pr.vals.forEach(function(o) {
if (o) o.u = null;
});
});
function kind(L) {
return L.F && L.F.kind ? L.F.kind : "word";
}
function label(L, id) {
var k = L.key[id];
if (k === REST) return "All others";
var nm = L.F && L.F.names;
return nm ? nm(k) : k;
}
var ORD = {};
function order2(Ls, i, list, so, cols) {
var id = (cols ? "c" : "r") + i + "|" + (list.length ? Ls[i].par[list[0]] : -1) + "|" + (so ? so.name ? "n" + so.dir : so.v + ":" + so.j + ":" + so.b + ":" + so.dir : "");
if (!ORD[id] || ORD[id].n !== list.length) {
ORD[id] = order0(Ls, i, list, so, cols);
ORD[id].n = list.length;
}
return ORD[id];
}
function order0(Ls, i, list, so, cols) {
var L = Ls[i], kd = kind(L), by = "v", dir = -1, val = null;
if (so && !so.name) {
dir = so.dir;
val = function(a) {
return raw(so.v, i, a, so.j, so.b);
};
} else if (kd === "day") by = "k";
else if (kd === "fig") by = "f";
else if (so || S.byName || !pv.v.length) by = "n";
else val = function(a) {
return cols ? raw(0, 0, 0, i, a) : raw(0, i, a, 0, 0);
};
if (by !== "v") dir = so && so.name ? so.dir : 1;
var memo = {}, q, e;
for (q = 0; q < list.length; q++) {
e = list[q];
memo[e] = by === "v" ? val(e) : by === "f" ? +L.key[e] : by === "k" ? L.key[e] : String(label(L, e));
}
var byN = by === "n" && ask.sorter(list.map(function(z) {
return memo[z];
}), L.F && L.F.sheet);
return list.slice().sort(function(a, b) {
var ra = L.key[a] === REST, rb = L.key[b] === REST;
if (ra || rb) return ra === rb ? 0 : ra ? 1 : -1;
if (by === "f" && (L.key[a] === "" || L.key[b] === "")) return L.key[a] === L.key[b] ? 0 : L.key[a] === "" ? 1 : -1;
var x2 = memo[a], y = memo[b];
if (by === "v" && (x2 == null || y == null)) return x2 == null ? y == null ? a - b : 1 : -1;
if (by === "k") return (x2 < y ? -1 : x2 > y ? 1 : 0) * dir;
if (by === "f") return (x2 - y) * dir;
if (by === "n") return (byN ? byN(x2, y) : x2.localeCompare(y)) * dir || a - b;
return (x2 - y) * dir || a - b;
});
}
W.cols = function() {
var out = [], C = W.C;
var away = function(j, a) {
return pv.c[j - 1].rest === 0 && C[j].key[a] === REST;
};
if (nc) order2(C, 1, kids(C[1])[0], null, true).forEach(function(a) {
if (away(1, a)) return;
if (nc > 1) {
order2(C, 2, kids(C[2])[a], null, true).forEach(function(b) {
if (!away(2, b)) out.push({ j: 2, b, up: a });
});
if (pv.sub !== 0) out.push({ j: 1, b: a, sub: true });
} else out.push({ j: 1, b: a, up: 0 });
});
if (!nc || pv.tot !== 0) out.push({ j: 0, b: 0, grand: true });
return out;
};
W.colId = function(c) {
return c.grand ? "*" : c.j + ":" + paths(W.C[c.j])[c.b];
};
W.col = function(id) {
if (id === "*") return { j: 0, b: 0, grand: true };
var cut = id.indexOf(":"), j = +id.slice(0, cut), b = j >= 1 && j <= nc ? find(W.C[j], id.slice(cut + 1)) : -1;
return b < 0 ? null : { j, b };
};
W.folded = function(cols, d2) {
return !!(cols ? W.C : W.R)[d2 + 1].kept;
};
W.was = function(cols, d2) {
var L = (cols ? W.C : W.R)[d2 + 1];
return L.was || L.n;
};
W.rowId = function(r) {
return r.i + ":" + paths(W.R[r.i])[r.a];
};
W.opens = function(id, open) {
return open && id in open ? !!open[id] : pv.st === "shut" === (pv.op || []).indexOf(id) >= 0;
};
W.look = function(p) {
pv = p;
return W;
};
W.label = function(cols, i, id) {
return label((cols ? W.C : W.R)[i], id);
};
W.keyOf = function(cols, i, id) {
return (cols ? W.C : W.R)[i].key[id];
};
W.rows = function(view) {
view = view || {};
var R = W.R, out = [], side = pv.lay === "side" && nr > 1, so = null, open = view.open || {}, hit = view.hit || null, seen = null, i, a, nosub = pv.sub === 0;
if (view.sort && view.sort.name) so = { name: 1, dir: view.sort.dir || 1 };
else if (view.sort) {
var c = W.col(view.sort.c);
if (c && pv.v[view.sort.v]) so = { v: view.sort.v, j: c.j, b: c.b, dir: view.sort.dir || -1 };
}
if (hit) {
seen = [];
for (i = 1; i <= nr; i++) {
seen[i] = new Uint8Array(R[i].n);
for (a = 0; a < R[i].n; a++) if (hit(i, a)) seen[i][a] = 1;
}
for (i = nr; i > 1; i--) for (a = 0; a < R[i].n; a++) if (seen[i][a]) seen[i - 1][R[i].par[a]] |= 2;
}
(function walk(i2, pa, lead, under) {
if (i2 > nr) return;
order2(R, i2, kids(R[i2])[pa], so, false).forEach(function(a2) {
if (vis && !vis[i2][a2] || hit && !under && !seen[i2][a2] || pv.r[i2 - 1].rest === 0 && R[i2].key[a2] === REST) return;
var own = !!hit && !!(seen[i2][a2] & 1), grp = i2 < nr, id = i2 + ":" + paths(R[i2])[a2], op = grp && (hit ? true : W.opens(id, open));
if (!side || !op) {
out.push({ i: i2, a: a2, d: i2 - 1, open: grp ? op : null, lead: side ? lead : null, bare: nosub && op });
if (op) walk(i2 + 1, a2, null, under || own);
} else {
walk(i2 + 1, a2, lead.concat([{ i: i2, a: a2 }]), under || own);
if (!nosub) out.push({ i: i2, a: a2, d: i2 - 1, sub: true });
}
if (side) lead = [];
});
})(1, 0, side ? [] : null, false);
if (!nr || pv.tot !== 0) out.push({ i: 0, a: 0, d: 0, total: true });
return out;
};
W.groups = function() {
var out = [], i, a;
for (i = 1; i < nr; i++) for (a = 0; a < W.R[i].n; a++) out.push(i + ":" + paths(W.R[i])[a]);
return out;
};
W.raw = function(vi2, r, c) {
return raw(vi2, r.i, r.a, c.j, c.b);
};
var HELD = {};
function held(vi2, b) {
var h = HELD[vi2], x2;
if (!h) {
h = HELD[vi2] = {};
for (x2 = 0; x2 < N; x2++) if (ON[vi2][ln[x2]]) h[W.C[nc].at[x2]] = 1;
}
return !!h[b];
}
W.shown = function(vi2, r, c, cols) {
var as = pv.v[vi2].as || "", q = raw(vi2, r.i, r.a, c.j, c.b), out = { v: q, as: PCT[as] ? "pct" : as === "idx" ? "idx" : as === "rank" || as === "rnk" ? "rank" : "", signed: as === "dif" || as === "pdf" };
if (!as || q == null && as !== "run" && as !== "rup") return out;
var of = function(t2) {
return t2 ? q / t2 * 100 : null;
}, sib, at2, t, k, b, y, any;
if (as === "row") out.v = of(raw(vi2, r.i, r.a, 0, 0));
else if (as === "col") out.v = of(raw(vi2, 0, 0, c.j, c.b));
else if (as === "tot") out.v = of(raw(vi2, 0, 0, 0, 0));
else if (as === "par") out.v = of(r.i ? raw(vi2, r.i - 1, W.R[r.i].par[r.a], c.j, c.b) : q);
else if (as === "idx") {
var ra = raw(vi2, r.i, r.a, 0, 0), cb = raw(vi2, 0, 0, c.j, c.b), g = raw(vi2, 0, 0, 0, 0);
out.v = ra && cb ? q * g / (ra * cb) : null;
} else if (as === "rank" || as === "rnk") {
if (!r.i || W.R[r.i].key[r.a] === REST) {
out.v = null;
return out;
}
sib = kids(W.R[r.i])[W.R[r.i].par[r.a]];
for (t = 1, k = 0; k < sib.length; k++) {
if (W.R[r.i].key[sib[k]] === REST) continue;
y = raw(vi2, r.i, sib[k], c.j, c.b);
if (y != null && (as === "rank" ? y > q : y < q)) t++;
}
out.v = t;
} else {
sib = (cols || []).filter(function(z) {
return !z.sub && !z.grand && z.j === c.j && z.up === c.up && (!ON || !moves(pv.v[vi2]) || held(vi2, z.b));
});
at2 = -1;
sib.forEach(function(z, n2) {
if (z.b === c.b) at2 = n2;
});
if (at2 < 0 || c.sub || c.grand) {
out.v = null;
return out;
}
if (as === "dif" || as === "pdf") {
b = at2 ? raw(vi2, r.i, r.a, c.j, sib[at2 - 1].b) : null;
out.v = b == null ? null : as === "dif" ? q - b : b > 0 ? (q - b) / b * 100 : null;
if (as === "pdf" && b != null && b <= 0) out.dash = true;
} else {
for (t = 0, any = false, k = 0; k <= at2; k++) {
y = raw(vi2, r.i, r.a, c.j, sib[k].b);
if (y != null) any = true;
t += y || 0;
}
if (!any) {
out.v = null;
return out;
}
if (as === "run") out.v = t;
else {
for (y = t, k = at2 + 1; k < sib.length; k++) y += raw(vi2, r.i, r.a, c.j, sib[k].b) || 0;
out.v = y ? t / y * 100 : null;
}
}
}
return out;
};
W.what = function(r, c, vi2) {
var Pr = PAIRS[r.i + ":" + c.j], s = Pr ? slot(Pr, r.a, c.b) : -1, own = [], i, a;
for (i = r.i, a = r.a; i >= 1; a = W.R[i].par[a], i--) own.unshift([i - 1, W.R[i].key[a]]);
var across = [];
for (i = c.j, a = c.b; i >= 1; a = W.C[i].par[a], i--) across.unshift([nr + i - 1, W.C[i].key[a]]);
return { n: s < 0 ? null : ON ? vi2 == null ? null : W.lines(r, c, vi2).length : Pr.lines[s], row: own, col: across };
};
W.lines = function(r, c, vi2) {
var M = ON && (ON[vi2] || ON.all), A = W.R[r.i].at, B = W.C[c.j].at, out = [], x2;
for (x2 = 0; x2 < N; x2++) if ((!M || M[ln[x2]]) && (!A || A[x2] === r.a) && (!B || B[x2] === c.b)) out.push(ln[x2]);
return out;
};
return W;
}
function group(every, c) {
var at2 = new Int32Array(every.length), keys = [], seen =   new Map(), i, v, k, g, f = typeof c === "function" ? c : null;
for (i = 0; i < every.length; i++) {
v = every[i] ? f ? f(every[i]) : every[i][c] : void 0;
if (v == null) {
at2[i] = -1;
continue;
}
k = String(v);
g = seen.get(k);
if (g === void 0) {
g = keys.length;
seen.set(k, g);
keys.push(k);
}
at2[i] = g;
}
return { at: at2, keys };
}
function fields(A) {
var PE = ask.periods(), every = A.every;
function nice2(x) {
x = Math.round(x * 1e6) / 1e6;
return x;
}
function col(k) {
return A.once("pvc|" + k, function() {
var of = A.fig(k), a = new Array(every.length), i;
for (i = 0; i < a.length; i++) a[i] = of(every[i]);
return column(a);
});
}
function stepOf(e) {
if (e.w) return e.w;
return A.once("pvw|" + e.k, function() {
var c = col(e.k), s = c.unit ? ask.exact().S : 1, lo = Infinity, hi = -Infinity, i;
for (i = 0; i < c.v.length; i++) if (c.has[i]) {
lo = Math.min(lo, c.v[i] / s);
hi = Math.max(hi, c.v[i] / s);
}
return isFinite(lo) ? step(lo, hi) : 1;
});
}
function member(e, v) {
var n2 = A.name(e.k, v);
return A.kind(e.k) === "day" ? PE.key(n2, e.g || "m") : String(n2);
}
function byDay(e) {
return e.g === "w" || e.g === "d" ? A.kind(e.k) === "day" && A.day && A.day(e.k) || null : null;
}
function line2(e, value) {
if (A.kind(e.k) === "fig") {
var of = A.fig(e.k), w = stepOf(e);
return function(r) {
var x = of(r);
return typeof x === "number" && isFinite(x) ? String(nice2(Math.floor(x / w) * w)) : "";
};
}
var d = byDay(e), f = value || A.raw(e.k);
return function(r) {
var n2 = d ? d(r) : null, v;
if (n2 != null) return PE.key(PE.day(n2), e.g);
v = f(r);
return v == null ? null : member(e, v);
};
}
function days(e, d) {
var at2 = new Int32Array(every.length), keys = [], ix = {}, seen =   new Map(), f = A.raw(e.k), i, n2, m, k, w;
for (i = 0; i < at2.length; i++) {
n2 = d(every[i]);
m = n2 == null ? "m" + f(every[i]) : Math.floor(n2);
k = seen.get(m);
if (k === void 0) {
w = n2 == null ? member(e, f(every[i])) : PE.key(PE.day(m), e.g);
if (!Object.prototype.hasOwnProperty.call(ix, w)) {
ix[w] = keys.length;
keys.push(w);
}
seen.set(m, k = ix[w]);
}
at2[i] = k;
}
return { at: at2, keys };
}
function groupOf(e) {
return A.once("pvg|" + e.k + "|" + (e.g || "") + "|" + (e.w || ""), function() {
var kd = A.kind(e.k), G, d;
if (kd === "fig") {
var w = stepOf(e), say2 = function(x) {
x = nice2(x);
return x % 1 ? String(x) : A.fmt(e.k, x);
};
G = bins(col(e.k), w);
G.kind = "fig";
G.names = function(k) {
return k === "" ? "Not given" : G.whole ? w === 1 ? A.fmt(e.k, +k) : A.fmt(e.k, +k) + " to " + A.fmt(e.k, +k + w - 1) : say2(+k) + " to " + say2(+k + w);
};
return G;
}
d = byDay(e);
G = d ? days(e, d) : regroup(A.groups && A.groups(e.k) || group(every, A.raw(e.k)), function(v) {
return member(e, v);
});
G.kind = kd;
if (kd === "word" && A.sheet) G.sheet = A.sheet(e.k);
if (kd === "day") G.names = function(k) {
return /^\d{4}-\d\d$/.test(k) && A.month && A.month(k) || PE.name(k);
};
return G;
});
}
function path(fs, sets, value) {
return function(rs, m) {
var fns = fs.map(function(e) {
return line2(e, value ? value(e, rs, m) : null);
});
return function(r) {
var p = "", k, s, d;
for (d = 0; d < fns.length; d++) {
k = fns[d](r);
if (k == null) return null;
s = sets[d] && sets[d].get(p);
if (s && !s.has(k)) k = REST;
p += (d ? SEP : "") + k;
}
return p;
};
};
}
function own(ln, pv) {
var tests = [];
pv.f.concat(pv.r, pv.c).forEach(function(e) {
if (!(e.out || []).length) return;
var G = groupOf(e), drop = new Uint8Array(G.keys.length), any = false;
G.keys.forEach(function(k, x) {
if (e.out.indexOf(k) >= 0) {
drop[x] = 1;
any = true;
}
});
if (any) tests.push({ at: G.at, drop });
});
return narrow(ln, tests);
}
return { group: groupOf, line: line2, path, column: col, step: stepOf, narrow: own };
}
function listed(G) {
var keys = G.keys.slice();
return G.kind === "day" ? keys.sort() : keys.sort(G.kind === "fig" ? function(a, b) {
return a === "" || b === "" ? a === b ? 0 : a === "" ? 1 : -1 : a - b;
} : ask.sorter(keys, G.sheet) || function(a, b) {
return a.localeCompare(b);
});
}
function core(pv) {
var f = function(e) {
var o = Object.assign({}, e);
delete o.rest;
return o;
};
return { r: pv.r.map(f), c: pv.c.map(f), v: pv.v, f: pv.f, cut: pv.cut || 0 };
}
return { REST, SEP, CUT, group, column, pairs, regroup, bins, step, narrow, fields, listed, notes: ask.words.pivotNotes, periods, two, work, says: ask.words.pivotSays, narrows: ask.words.pivotNarrows, core };
}
function pivotNotes(pv, W) {
const out = [];
if (pv.cut && W.folded(false, pv.r.length - 1)) out.push("the " + pv.cut + " largest of " + W.was(false, pv.r.length - 1) + ", the rest together");
pv.r.forEach((e, d) => {
if (e.top && W.folded(false, d)) out.push((d ? "the " + e.top + " largest of each group" : "the " + e.top + " largest of " + W.was(false, d)) + (e.rest === 0 ? ", the rest not shown" : ", the rest together"));
});
return out;
}
function pivotValue(x, label, low, as) {
if (x.uname) return x.uname;
const ag = x.k ? x.ag || "count" : x.ag || "";
const base = ag === "avg" ? "Average " + low(label) : ag === "count" ? "Count of " + low(label) : ag === "diff" ? "Different " + low(label) : ag === "min" ? "Smallest " + low(label) : ag === "max" ? "Largest " + low(label) : ag === "med" ? "Middle " + low(label) : ag === "sd" ? "Spread of " + low(label) : label;
return x.as ? base + ", " + low(as) : base;
}
function pivotField(e, label, step, low) {
return label + (step && step.toLowerCase() !== String(label).toLowerCase() ? ", " + low(step) : "") + (e.w ? ", in steps of " + e.w : "");
}
function pivotSays(pv, N) {
let out = [];
const put = (t, b) => {
out.push(b ? [t, 1] : [t]);
};
const join = (list, name, sep) => {
list.forEach((e, i) => {
if (i) put(sep);
put(name(e), true);
});
};
if (!pv.v.length) put("Nothing to work out yet");
else {
put("Shows ");
join(pv.v, N.value, " and ");
}
if (pv.r.length) {
put(" for each ");
join(pv.r, N.field, ", then ");
}
if (pv.c.length) {
put(", across ");
join(pv.c, N.field, ", then ");
}
out = out.concat(pivotNarrows(pv, N));
put(".");
return out;
}
function pivotNarrows(pv, N) {
const out = [], put = (t, b) => {
out.push(b ? [t, 1] : [t]);
};
const only = pv.f.concat(pv.r, pv.c).map((e) => N.only ? N.only(e) : "").filter(Boolean);
if (only.length) {
put(", only ");
only.forEach((t, i) => {
if (i) put(" and ");
put(t, true);
});
}
pv.r.concat(pv.c).forEach((e) => {
if (e.top && (!N.cuts || N.cuts(e))) {
put(", keeping ");
put(N.words ? N.words("the " + e.top + " largest") : "the " + e.top + " largest", true);
put(" of ");
put(N.field(e), true);
}
if (e.min != null) {
put(", keeping ");
put(N.field(e), true);
put(" of at least ");
put(N.num ? N.num(e.min) : String(e.min), true);
}
});
(N.own ? N.own() : []).forEach((t) => {
put(", where ");
put(t, true);
});
return out;
}
var names = {
cutPivotSaidSentences: { pivotRules, pivotNotes, pivotValue, pivotField, pivotSays, pivotNarrows }
};
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/pivot-said-sentences.ts", "carried": ["cutPivotSaidSentences"], "dropped": [], "where": [] });
})();
PORTAL.pivot=(function(){var b=PORTAL;var n=b.cutPivotSaidSentences,a=n.pivotRules({words:n,exact:function(){return{S:b.exact.S,add:b.exact.add};},sorter:function(a,c){return b.names?b.names.sorter(a,c):null;},periods:function(){var a=b.periods;return{key:a.key,day:a.day,name:a.name};}});var c={r:6,c:2,v:8,f:8,out:500,op:200},f=/^[\w.:@-]{1,40}$/;var u=[["f","Filters","Only some of the rows"],["c","Columns","Across the top"],["r","Rows","Down the side"],["v","Values","What is worked out"]];var m=[["sum","Sum"],["avg","Average"],["count","Count"],["diff","Different"],["min","Smallest"],["max","Largest"],["med","Middle"],["sd","Spread"]];var o=[["","As it is"],["row","Share of row"],["col","Share of column"],["tot","Share of all"],["par","Share of its group"],["run","Running"],["rup","Running %"],["dif","Change"],["pdf","Change %"],["rank","Rank, high first"],["rnk","Rank, low first"],["idx","Weight in the whole"]];var w={sub:1,mul:1,pct:1},l={},i={};m.forEach(function(a){l[a[0]]=a[1];});o.forEach(function(a){i[a[0]]=a[1];});function p(a,b){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b);}
function q(a){return b.exact&&b.exact.word?b.exact.word(a):String(a);}
function d(a){return a.k+"|"+(a.g||"")+"|"+(a.w||"");}
function g(a){return[a.m||"",a.k||"",a.op||"",a.mb||"",a.per||"",a.ag||"",a.as||""].join("|");}
function j(a,e){if(!a||typeof a!=="object"||!f.test(String(a.k==null?"":a.k)))return null;var g=String(a.k),h=e?e.day(g)||"":"m",j=e?!!e.fig(g)&&!e.dim(g)&&!h:true,d={k:g};if(e&&!h&&!j&&!e.dim(g))return null;if(h&&b.periods.offers(!e||h==="d").indexOf(a.g)>=0)d.g=a.g;if(j&&+a.w>0&&isFinite(+a.w))d.w=+a.w;if(+a.top>=1&&+a.top<=60&&Math.round(+a.top)===+a.top)d.top=+a.top;if(a.min!==""&&a.min!=null&&isFinite(+a.min))d.min=+a.min;if(a.rest===0&&(d.top||d.min!=null))d.rest=0;if(Array.isArray(a.out)){var k={},i=[];a.out.forEach(function(a){a=String(a).slice(0,120);if(!k[a]&&i.length<c.out){k[a]=1;i.push(a);}});if(i.length)d.out=i;}
return d;}
function F(a,c){if(!a||typeof a!=="object")return null;var b;if(a.m!=null&&a.m!==""){if(!f.test(String(a.m))||(c&&!c.meas(String(a.m))))return null;b={m:String(a.m)};if(w[a.op]&&a.mb&&f.test(String(a.mb))&&String(a.mb)!==b.m&&(!c||c.meas(String(a.mb)))){b.op=String(a.op);b.mb=String(a.mb);}
else if(a.per&&f.test(String(a.per))&&String(a.per)!==b.m&&(!c||c.meas(String(a.per))))b.per=String(a.per);var d=p(a.uname,30),e=p(a.unit,8);if(d)b.uname=d;if(e&&(b.op||b.per))b.unit=e;if(!b.op&&!b.per&&l[a.ag]&&(!c||c.fig(b.m)))b.ag=a.ag;}else if(a.k!=null&&f.test(String(a.k))){if(c&&!c.dim(String(a.k)))return null;b={k:String(a.k)};if(a.ag==="diff")b.ag="diff";}
else return null;if(a.as&&i[a.as])b.as=a.as;return b;}
function h(c,f,g,e,d){var b={},a=[];(Array.isArray(c)?c:[]).forEach(function(h){var c=g(h,e);if(!c||b[d(c)]||a.length>=f)return;b[d(c)]=1;a.push(c);});return a;}
function e(a,k){if(!a||typeof a!=="object")return null;var b={r:h(a.r,c.r,j,k,d),c:h(a.c,c.r+c.c,j,k,d),v:h(a.v,c.v,F,k,g),f:h(a.f,c.f,j,k,d)},l={};b.r.forEach(function(a){l[d(a)]=1;});b.c=b.c.filter(function(a){return!l[d(a)];}).slice(0,c.c);b.f.forEach(function(a){delete a.top;delete a.min;delete a.rest;});if(b.r.length>1&&+a.cut>=1&&+a.cut<=60&&Math.round(+a.cut)===+a.cut&&!b.r.some(function(a){return a.top||a.min!=null;}))b.cut=+a.cut;if(a.lay==="side")b.lay="side";if(a.tot===0||a.tot==="0"||a.tot===false)b.tot=0;if(a.xv==="tot")b.xv="tot";if(a.st==="shut")b.st="shut";if((b.r.length>1||b.c.length>1)&&(a.sub===0||a.sub==="0"||a.sub===false))b.sub=0;var e=a.so&&typeof a.so==="object"?a.so:null,i=e&&(e.dir===1||e.dir===-1)?e.dir:0;if(i&&e.name)b.so={name:1,dir:i};else if(i&&typeof e.c==="string"&&e.c.length<=400&&e.v>=0&&e.v<b.v.length&&Math.round(e.v)===e.v)b.so={c:e.c,v:e.v,dir:i};if(b.r.length>1&&Array.isArray(a.op)){var m={},f=[];a.op.forEach(function(a){a=String(a);if(/^\d:/.test(a)&&a.length<=400&&!m[a]&&f.length<c.op){m[a]=1;f.push(a);}});if(f.length)b.op=f;}
return b;}
function k(a){a=a&&typeof a==="object"?a:{};var c=a.split?String(a.split):a.by2?String(a.by2):"",b=[],d=[];(Array.isArray(a.dims)?a.dims:a.by?[a.by]:[]).forEach(function(a){a=String(a);if(a!==c&&!b.some(function(b){return b.k===a;}))b.push({k:a});});if(b.length===1&&+a.top)b[0].top=+a.top;var g=a.ag&&typeof a.ag==="object"?a.ag:{};if(a.m){var f={m:String(a.m),ag:g[a.m],op:a.op,mb:a.mb,per:a.per,uname:a.uname,unit:a.unit};if(a.pas)f.as=String(a.pas);d.push(f);}
(Array.isArray(a.more)?a.more:[]).forEach(function(a){if(a&&a.m)d.push({m:String(a.m),ag:g[a.m]});});return e({r:b,c:c?[{k:c,top:12}]:[],v:d,f:[],st:"shut",xv:c&&d.length>1?"tot":"",cut:b.length>1?+a.top:0});}
function B(a){return a&&typeof a==="object"&&a.form==="pivot"?e(a.pv&&typeof a.pv==="object"?a.pv:k(a)):null;}
function s(b,d){var a={m:"",op:"",mb:"",per:"",uname:"",unit:"",dims:[],split:"",more:[],pas:"",top:0},e=function(a){return!d||!!d.dim(a)||!!d.day(a);};var c=b.v.filter(function(a){return a.m;})[0];if(c){a.m=c.m;a.op=c.op||"";a.mb=c.mb||"";a.per=c.per||"";a.uname=c.uname||"";a.unit=c.unit||"";a.pas={row:1,col:1,tot:1,run:1}[c.as]?c.as:"";}
b.r.forEach(function(b){if(e(b.k)&&a.dims.indexOf(b.k)<0)a.dims.push(b.k);});b.c.forEach(function(b){if(!a.split&&e(b.k)&&a.dims.indexOf(b.k)<0)a.split=b.k;});b.v.forEach(function(b){if(b.m&&b.m!==a.m&&!a.more.some(function(a){return a.m===b.m;}))a.more.push({m:b.m});});b.v.forEach(function(b){if(b.m&&!b.op&&!b.per&&b.ag&&b.ag!=="sum"&&!(a.ag||{})[b.m])(a.ag=a.ag||{})[b.m]=b.ag;});if(b.cut)a.top=b.cut;else if(b.r[0]&&b.r[0].top)a.top=b.r[0].top;return a;}
function z(a,d){var b=k(d);if(!a)return b;b.v=H(a,d,b.v);var c=function(d,e,b,c){var a={};d.forEach(function(d){e.some(function(e,f){if(a[f]||b(e)!==b(d))return false;a[f]=1;c.forEach(function(a){if(e[a]!=null&&d[a]==null)d[a]=e[a];});return true;});});};var f=(+d.top||0)===(a.cut||(a.r[0]&&a.r[0].top)||0);if(f){delete b.cut;b.r.forEach(function(a){delete a.top;});if(a.cut)b.cut=a.cut;}
c(b.r,a.r.concat(a.c),function(a){return a.k;},["g","w","min","out","rest"]);c(f?b.r:b.r.slice(1),a.r.concat(a.c),function(a){return a.k;},["top"]);c(b.c,a.c.concat(a.r),function(a){return a.k;},["g","w","min","out","top","rest"]);b.f=a.f;["lay","tot","sub","op","so"].forEach(function(c){if(a[c]!=null)b[c]=a[c];});if(a.st)b.st=a.st;else delete b.st;if(a.xv)b.xv=a.xv;else delete b.xv;return e(b);}
function H(j,d,h){var g=s(j),a=JSON.parse(JSON.stringify(j.v)),f=["m","op","mb","per","uname","unit"],b=-1,c=(Array.isArray(d.more)?d.more:[]).map(function(a){return a&&String(a.m||"");}).filter(Boolean),e=g.more.map(function(a){return a.m;});a.forEach(function(c,a){if(b<0&&c.m)b=a;});if(b<0)return h;if(f.some(function(a){return String(d[a]||"")!==String(g[a]||"");})&&h[0]){var i={};f.concat(["ag","as"]).forEach(function(c){var d=f.indexOf(c)<0?a[b][c]:h[0][c];if(d)i[c]=d;});a[b]=i;}
if(String(d.pas||"")!==String(g.pas||"")){if(d.pas)a[b].as=String(d.pas);else delete a[b].as;}
if(c.join("|")!==e.join("|")){if(c.length===e.length)e.forEach(function(e,d){if(e!==c[d])a.some(function(a,f){if(f===b||a.m!==e)return false;a.m=c[d];return true;});});else{a=a.filter(function(a,d){return d===b||!a.m||e.indexOf(a.m)<0||c.indexOf(a.m)>=0;});c.forEach(function(b){if(e.indexOf(b)<0)a.push({m:b});});}}
return a;}
function G(a,c){return b.cutPivotSaidSentences.pivotValue(a,c,q,a.as?i[a.as]:"");}
function y(a,c){return b.cutPivotSaidSentences.pivotField(a,c,a.g?b.periods.word(a.g):"",q);}
var x=/(^|[^a-z])(countr(y|ies)|region|city|cities|state|province|market|territor(y|ies)|site|location|place|area|zone|continent|pays|pa[i\u00ed]s|r[e\u00e9]gi[o\u00f3]n|ville|ciudad)([^a-z]|$)/i;function D(g){g=g||[];var f=g.filter(function(a){return a.kind==="word"&&a.n>1;}),c=g.filter(function(a){return a.kind==="day";})[0],i=g.filter(function(a){return a.kind==="fig"||a.kind==="own";})[0],d=[];if(!i)return d;var b=function(b){var a=Object.assign({},i.v||{m:i.k});if(b)a.as=b;return a;},h=function(a,b){return a.n-b.n;},a=function(c,b){var a={k:c.k};if(b)a.g=b;return a;};var k=f.filter(function(a){return a.place||x.test(a.label);}).sort(h).slice(0,2),o=f.filter(function(a){return a.n<=200;}).sort(function(a,b){return b.n-a.n;})[0],l=f.filter(function(a){return a.n<=8;}).sort(h)[0];var m=f.slice().sort(h).slice(0,2);if(k.length)d.push({id:"place",name:"By place",pv:{r:k.map(function(b){return a(b);}),c:c?[a(c,"q")]:[],v:[b()],f:[]}});if(c)d.push({id:"time",name:"Over time",pv:{r:[a(c,"y"),a(c,"q")],c:l?[a(l)]:[],v:l?[b(),b("row")]:[b()],f:[]}});if(o)d.push({id:"best",name:"The best",pv:{r:[a(o)],c:[],v:[b(),b("tot"),b("rank")],f:[]}});if(c&&c.years>1&&m.length)d.push({id:"two",name:"Year on year",pv:{r:m.map(function(b){return a(b);}),c:[a(c,"y")],v:[b(),b("pdf")],f:[]}});var j=f.filter(function(a){return a.n<=8&&k.indexOf(a)<0;}).sort(h)[0],n=j?f.filter(function(a){return a!==j&&a.n<=200;}).sort(function(a,b){return b.n-a.n;})[0]:null;if(d.length<3&&n)d.push({id:"cross",name:"Two ways",pv:{r:[a(n)],c:[a(j)],v:[b()],f:[]}});return d.map(function(a){a.pv=e(a.pv);return a;});}
var v={r:"Rows holds six fields at most.",c:"Columns holds two fields at most.",v:"Values holds eight at most.",f:"Filters holds eight at most."};function r(l,h,i,j,p){var a=h.field?null:(l[h.box]||[])[h.ix],g=h.field,n=!g&&h.box===i,c,f,e;if(!g&&!a)return{why:"It is no longer there."};if(n)return{part:a};if(g){c=g.k;f=g.kind;}
else if(h.box==="v"){if(a.k){c=a.k;f="word";}else if(!a.op&&!a.per&&j.fig(a.m)){c=a.m;f="fig";}else{c=a.m;f="own";}}
else{c=a.k;f=j.day(c)?"day":j.dim(c)?"word":"fig";}
if(i==="v"){if(f==="day")return{why:"A date groups the rows or the columns: it is not worked out as a value."};if(g&&g.v)return{part:Object.assign({},g.v)};return{part:f==="word"?{k:c}:{m:c}};}
if(f==="own")return{why:"This measure is worked out from the rows: it cannot group them."};if(a&&h.box!=="v"){e={k:a.k};["g","w","out"].forEach(function(b){if(a[b]!=null)e[b]=a[b];});if(i!=="f")["top","min","rest"].forEach(function(b){if(a[b]!=null)e[b]=a[b];});}
else e={k:c};var o=(i==="f"?l.f:l.r.concat(l.c)).filter(function(b){return b!==a;}),k=function(a){return o.some(function(b){return d(b)===d(a);});};if(f==="day"&&!e.g)e.g="y";if(k(e)&&f==="day"){var m=b.periods.offers(j.day(c)==="d").filter(function(a){return!k({k:e.k,g:a});})[0];if(m)e.g=m;}
if(k(e))return{why:i==="f"?"It already filters this pivot.":"It already stands in Rows or Columns."};return{part:e};}
function t(e,d,a,f,g){var b=r(e,d,a,f,g);if(b.why)return b.why;if(!(d.box===a&&!d.field)&&e[a].length>=c[a])return v[a];return"";}
function A(o,b,a,f,l,q){var p=t(o,b,a,l,q);if(p)return{why:p};var i=JSON.parse(JSON.stringify(o)),c=JSON.parse(JSON.stringify(r(o,b,a,l,q).part)),h=i[a],m,k=-1;if(!b.field)i[b.box].splice(b.ix,1);if(a==="r"||b.box==="r")delete i.op;if(a==="v"&&(b.field||b.box!=="v")){var j=["","tot","row","col","rank"].filter(function(b){var a=Object.assign({},c);if(b)a.as=b;else delete a.as;return!h.some(function(b){return g(b)===g(a);});});if(!j.length)return{why:"It already stands in Values, shown every way that is offered at once."};if(j[0])c.as=j[0];else delete c.as;}
f=f==null||f>h.length?h.length:Math.max(0,f);h.splice(f,0,c);m=a==="v"?g(c):d(c);var n=e(i,l);n[a].forEach(function(b,c){if((a==="v"?g(b):d(b))===m)k=c;});return k<0?{why:"It cannot stand there."}:{pv:n,ix:k};}
function E(h,e){var a=JSON.parse(JSON.stringify(h)),g=a.st==="shut",f=(e&&e.open)||{},b={},d;if(e&&e.own){if(e.sort)a.so=JSON.parse(JSON.stringify(e.sort));else delete a.so;}
(a.op||[]).forEach(function(a){b[a]=1;});Object.keys(f).forEach(function(a){if(!!f[a]===g)b[a]=1;else delete b[a];});d=Object.keys(b);if(d.length>c.op){if(g)delete a.st;else a.st="shut";d=Object.keys(f).filter(function(a){return!b[a];});}
if(d.length)a.op=d;else delete a.op;return a;}
function C(d,b,c){var a=JSON.parse(JSON.stringify(d));a[b].splice(c,1);if(b==="r")delete a.op;return e(a);}
return{LIM:c,BOXES:u,AGS:m,SHOWS:o,REST:a.REST,SEP:a.SEP,CUT:a.CUT,clean:e,read:k,of:B,slots:s,merge:z,group:a.group,column:a.column,pairs:a.pairs,regroup:a.regroup,bins:a.bins,step:a.step,narrow:a.narrow,fields:a.fields,listed:a.listed,notes:a.notes,periods:a.periods,two:a.two,work:a.work,valueName:G,fieldName:y,says:a.says,narrows:a.narrows,ready:D,why:t,move:A,stand:E,out:C,core:a.core};})();
PORTAL.pivotDraw=function(a){"use strict";var p=PORTAL.pivot,b=a.h,c=a.pv,d=a.W,e=a.st,u=a.put,x=a.base,L=a.group,l=a.vals,ae=c.r.concat(c.c),o=c.r.length,j=c.c.length,G=c.v.length;var T=["M4 5h16l-6 7v6l-4 2v-8z"];function s(a){return JSON.parse(JSON.stringify(a));}
function I(){return e.own?e.sort:c.so||null;}
function q(a){return p.fieldName(a,x(a.k));}
function Y(){var b=function(c){var b=String(c).trim(),d=a.t?a.t(b):b;return String(c).replace(b,function(){return d;});};var d=p.narrows(c,{field:q,only:function(a){return(a.out||[]).length?b(X(a)):"";},words:b,num:a.grouped,own:function(){return a.own?a.own():[];},cuts:function(a){return L(a).keys.length>a.top;}}).map(function(a){return a[1]?a[0]:b(a[0]);}).join("").replace(/^,\s*/,"");return d&&d.charAt(0).toUpperCase()+d.slice(1)+".";}
function D(b){var a=c.v[b];return p.valueName(a,a.k?x(a.k):l[b].label);}
function S(f,d){if(d.v==null)return d.dash?"\u2013":"";var h=c.v[f],b=d.v,g=d.signed&&b>0?"+":"",e=h.k?"count":h.ag||"";if(d.as==="pct")return(b<0?"":g)+a.pct(b);if(d.as==="idx")return b.toFixed(2);if(d.as==="rank")return String(b);if(e==="count"||e==="diff")return g+a.grouped(b);return g+((e==="avg"||e==="sd"||e==="med")&&!l[f].cur&&!l[f].avg&&PORTAL.figures.mid(b)||l[f].fmt(b));}
function F(b){var a=d.F[b[0]];return b[1]===p.REST?"All others":a&&a.names?a.names(b[1]):b[1];}
function P(h,g){var b=d.what(h,g||{j:0,b:0}),f=g?b.row.concat(b.col):b.row,e=[],c=f.length>0;f.forEach(function(b){var d=b[1]===p.REST?null:a.pair(ae[b[0]],b[1]);if(d)e.push(d);else c=false;});return c?e:null;}
var k=b("div",{cls:"wg-body wg-pvb"}),J=b("input",{type:"search",cls:"wg-pvq",placeholder:"Search the rows","aria-label":"Search the rows",value:e.q});var t=b("div",{cls:"wg-pvfb",role:"group","aria-label":"Filters"}),g=b("div",{cls:"heat-wrap wg-pvw"}),n=b("div",{cls:"wg-pvft",role:"status"}),ab=b("div",{cls:"wg-pvbar"},[J]);if(a.n)g.style.maxHeight=(a.n+3)*34+"px";J.addEventListener("input",function(){e.q=J.value;C();});if(o>1)[["Open all",true],["Shut all",false]].forEach(function(f){var g=b("button",{type:"button",cls:"btn wg-pvoa",text:f[0]});g.addEventListener("click",function(){e.open={};if((c.st==="shut")===f[1]||c.op){if(a.editing()){var b=s(c);if(f[1])delete b.st;else b.st="shut";delete b.op;u(b);return;}d.groups().forEach(function(a){e.open[a]=f[1];});}C();});ab.appendChild(g);});function O(a,b,c){return!!((a.out||[]).length||a.min!=null||(a.top&&b!=="f"&&d.folded(b==="c",c)));}
function X(d){var b=L(d),c=b.keys.filter(function(a){return d.out.indexOf(a)<0;});return c.length>2?a.grouped(c.length)+" kept":c.map(function(a){return b.names?b.names(a):a;}).join(", ")||"none";}
function ak(b){return[(b.out||[]).length?X(b):b.top||b.min!=null?"":"All",b.top?"top "+b.top:"",b.min!=null?"at least "+a.grouped(b.min):""].filter(Boolean).join(", ");}
function Q(j,k,f,d){var i=s(c),g=i[j][k];Object.keys(f).forEach(function(a){if(f[a]==null)delete g[a];else g[a]=f[a];});if(d){var h=a.root().querySelector(".wg-pvfl"),b=h&&h.getBoundingClientRect();d.stood=b?{x:b.left,y:b.top,h:b.height}:null;e.again=d;}u(i);}
function M(b){if(a.hand)a.hand(b);}
function N(n,g,i,r,s){var d=c[g][i],h=L(d),k=p.listed(h),f=(d.out||[]).slice(),l=r||{};function m(a){Q(g,i,{out:a.length&&a.length<k.length?a:null},{box:g,ix:i,K:l,chip:n.hasAttribute("data-chip")});}
var j=g==="f"||!G?[]:[null,{head:"Or keep only"}].concat([3,5,10].map(function(a){return{t:"Top "+a,on:d.top===a,role:"menuitemradio",fn:function(){Q(g,i,{top:d.top===a?null:a});}};}));if(j.length){var e=b("input",{type:"number",cls:"wg-pvmin",placeholder:"At least","aria-label":"At least",value:d.min==null?"":String(d.min)}),o=PORTAL.ticks.figure(e);e.addEventListener("change",function(){Q(g,i,{min:e.value.trim()===""||!isFinite(PORTAL.ticks.value(e))?null:PORTAL.ticks.value(e)});});e.addEventListener("click",function(a){a.stopPropagation();});j.push(o);}
return PORTAL.ticks.open({by:n,again:true,stood:s,host:a.root(),side:"end",cls:"wg-hpop wg-pvfl",label:"Filter "+q(d),many:a.low(x(d.k))+" values",own:h.kind==="word",none:"Nothing to choose from.",keep:l,list:k.map(function(a){return[a,null,h.names?h.names(a):a];}),on:function(a){return f.length>0&&f.indexOf(a)<0;},toggle:function(a){m(!f.length?k.filter(function(b){return b!==a;}):f.indexOf(a)>=0?f.filter(function(b){return b!==a;}):f.concat([a]));},clear:function(){m([]);},below:j});}
function E(e,f){var g=c[e][f],d=b("button",{type:"button",cls:"wg-pvfun"+(O(g,e,f)?" on":""),title:"Filter "+q(g),"aria-label":"Filter "+q(g),"aria-haspopup":"menu","data-f":e+f},[a.icon(T)]);d.addEventListener("click",function(a){a.stopPropagation();if(PORTAL.menu.of(d)){PORTAL.menu.shut(PORTAL.menu.of(d).el);return;}N(d,e,f);M(e+":"+f);});return d;}
function ag(){t.textContent="";t.appendChild(b("span",{cls:"wg-pvfl0"},[a.icon(T),b("span",{text:"Filters"})]));(a.tileOwn||[]).forEach(function(c){var d=c.drop?b("button",{type:"button",cls:"wg-pvfx",title:"Take this filter off","aria-label":"Take this filter off"},[a.icon(["M6 6l12 12","M18 6L6 18"])]):null;if(d)d.addEventListener("click",c.drop);t.appendChild(b("span",{cls:"wg-pvfc on"},[b("span",{},[b("span",{text:c.label}),b("b",{text:c.names.length>2?a.grouped(c.names.length)+" kept":c.names.join(", "),translate:"no"})]),d]));});["f","r","c"].forEach(function(d){c[d].forEach(function(g,e){if(d!=="f"&&!O(g,d,e))return;var f=b("button",{type:"button","aria-haspopup":"menu","data-f":d+e,"data-chip":"1"},[b("span",{text:x(g.k)}),b("b",{text:ak(g),translate:"no"})]),h=b("button",{type:"button",cls:"wg-pvfx",title:"Take this filter off","aria-label":"Take this filter off"},[a.icon(["M6 6l12 12","M18 6L6 18"])]);f.addEventListener("click",function(a){a.stopPropagation();if(PORTAL.menu.of(f)){PORTAL.menu.shut(PORTAL.menu.of(f).el);return;}N(f,d,e);});h.addEventListener("click",function(){var a=s(c);if(d==="f")a.f.splice(e,1);else{delete a[d][e].out;delete a[d][e].top;delete a[d][e].min;}u(a);});t.appendChild(b("span",{cls:"wg-pvfc"+(O(g,d,e)?" on":"")},[f,h]));});});var f=a.dims.filter(function(a){return!c.f.some(function(b){return b.k===a.key;});});if(f.length&&c.f.length<p.LIM.f){var d=b("button",{type:"button",cls:"btn wg-pvfa",text:"Add a filter","aria-haspopup":"menu"});d.addEventListener("click",function(b){b.stopPropagation();if(PORTAL.menu.of(d)){PORTAL.menu.shut(PORTAL.menu.of(d).el);return;}
PORTAL.menu.open({by:d,host:a.root(),cls:"wg-hpop wg-pvfm",label:"Filter by",rows:[{head:"Filter by"}].concat(f.map(function(b){return{t:b.key==="month"?a.base("month"):b.label,own:true,fn:function(){var d=s(c),f={k:b.key};if(a.day(b.key))f.g="y";d.f.push(f);e.again={box:"f",ix:d.f.length-1,K:{}};u(d);}};}))});});t.appendChild(d);}}
var f=d.cols(),v=c.lay==="side"&&o>1,B=v?o:1,H=d.rg||(d.rg={}),h=[],K=-1,R=-1,i=null,w=0;function r(a){return c.xv==="tot"&&j&&!a.grand?[0]:c.v.map(function(b,a){return a;});}
function aj(l,k){var h=l+":"+k;if(H[h])return H[h];var e=Infinity,g=-Infinity,b,c,a,i=f.filter(function(a){return!a.sub&&(!a.grand||!j);});for(b=0;b<d.R[k].n;b++)for(c=0;c<i.length;c++){a=d.shown(l,{i:k,a:b},i[c],f).v;if(a!=null){if(a<e)e=a;if(a>g)g=a;}}
return(H[h]=isFinite(e)?[e,g]:[0,0]);}
function ah(d,n,g,m,k){if(!a.cf||k.v==null||k.as==="rank"||g.total||g.sub||g.open===true||m.sub||(m.grand&&j)||(n&&c.xv==="tot"))return;var h=aj(n,g.i),i=h[0],e=h[1],l=k.v,f=(l-i)/((e-i)||1);if(a.cf==="bars"){d.classList.add("wg-db");d.style.setProperty("--w",(e>0?Math.max(0,Math.min(1,l/e))*100:0).toFixed(1)+"%");}
else if(a.cf==="scale")d.classList.add("wg-pvsc"),d.style.background="color-mix(in srgb, var(--acc) "+(Math.max(0,Math.min(1,f))*55).toFixed(0)+"%, transparent)";else d.insertBefore(b("i",{cls:"wg-ic "+(f>2/3?"up":f<1/3?"dn":"mid"),"aria-hidden":"true"}),d.firstChild);}
function an(c,e){var b=0,a=-1;f.forEach(function(f){r(f).forEach(function(g){if(a<0&&d.colId(f)===c&&g===e)a=b;b++;});});return a;}
function ac(a){var b=function(){if(!a.isConnected||!a.tHead||!a.tHead.rows[0])return;var b=0;[].forEach.call(a.tHead.rows[0].querySelectorAll("th.wg-pvrh"),function(d,c){if(c)a.style.setProperty("--l"+c,b+"px");b+=d.offsetWidth;});a.style.setProperty("--lw",b+"px");};b();(window.requestAnimationFrame||setTimeout)(b);}
function $(d,h){var i=b("button",{type:"button",cls:"wg-pvs"});if(a.still)i.setAttribute("data-s",d==="@"?"@":String(an(d,h)));var f=I(),k=f&&(d==="@"?!!f.name:f.c===d&&f.v===h),j=k?f.dir:0,g=d==="@"?1:-1;if(k)i.classList.add((d==="@"?-j:j)<0?"dn":"up");i.addEventListener("click",function(){var b=!k?(d==="@"?{name:1,dir:g}:{c:d,v:h,dir:g}):j===g?(d==="@"?{name:1,dir:-g}:{c:d,v:h,dir:-g}):null;if(a.editing()){var f=s(c);if(b)f.so=b;else delete f.so;e.own=false;e.sort=null;u(f);M(d==="@"?"r:0":"v:"+h);return;}
e.sort=b;e.own=true;C();M(d==="@"?"r:0":"v:"+h);});return i;}
function ai(){var s=c.xv!=="tot"&&G>1&&j>0,k=j?j+(s?1:0):1,g=[],m,e,h;for(m=0;m<k;m++)g.push(b("tr"));(v?c.r.map(function(b,a){return[a];}):[c.r.map(function(b,a){return a;})]).forEach(function(d,f){e=b("th",{scope:"col",rowspan:String(k),cls:"wg-pvrh"});if(!o)e.appendChild(b("span",{text:"All "+a.recs[1]}));d.forEach(function(a,d){if(d)e.appendChild(b("span",{cls:"wg-pvthen",text:" \u00b7 "}));if(!f&&!d){h=$("@",0);h.textContent=q(c.r[a]);h.title=q(c.r[a])+": click to sort";e.appendChild(h);}else e.appendChild(b("span",{text:q(c.r[a])}));e.appendChild(E("r",a));});g[0].appendChild(e);});function p(c,g,a,f){e=b("th",{scope:"col",cls:"num"});h=$(d.colId(c),g);h.textContent=a;h.title=(f||a)+": click to sort";e.appendChild(h);return e;}
function n(h,i,m,d){var f=r(h);if(f.length===1||c.xv==="tot")f.forEach(function(f,b){e=p(h,f,b?D(f):h.grand&&G>1&&j?"Total "+a.low(c.v[0].k?x(c.v[0].k):l[0].label):i,b?"":m);e.setAttribute("rowspan",String(k-d));if(b)e.classList.add("wg-xh");g[d].appendChild(e);});else{g[d].appendChild(b("th",{scope:"colgroup",cls:"num wg-pvg",colspan:String(f.length),rowspan:String(k-1-d),title:m||i},[b("span",{cls:"wg-pvgl",text:i})]));f.forEach(function(a){g[k-1].appendChild(p(h,a,D(a)));});}
return g[d].lastChild;}
if(!j)c.v.forEach(function(b,a){g[0].appendChild(p({grand:true},a,D(a)));});else{var i={};f.forEach(function(a,m){var top=a.sub?a.b:a.up,k=m?f[m-1]:null,c;if(a.grand){n(a,"Total","Total",0);return;}
if(j===1){c=n(a,d.label(true,1,a.b),"",0);if(!i[0]){i[0]=1;c.insertBefore(E("c",0),c.firstChild);}return;}
if(!k||k.grand||(k.sub?k.b:k.up)!==top){var l=0,h=m;while(h<f.length&&!f[h].grand&&(f[h].sub?f[h].b:f[h].up)===top){l+=r(f[h]).length;h++;}
e=b("th",{scope:"colgroup",cls:"num wg-pvg",colspan:String(l)},[b("span",{cls:"wg-pvgl",text:d.label(true,1,top)})]);if(!i[0]){i[0]=1;e.insertBefore(E("c",0),e.firstChild);}g[0].appendChild(e);}
c=n(a,a.sub?"Total":d.label(true,2,a.b),a.sub?d.label(true,1,a.b)+", total":"",1);if(!a.sub&&!i[1]){i[1]=1;c=s?g[1].lastChild:c;c.insertBefore(E("c",1),c.firstChild);}});}
return b("thead",{},g);}
function aa(i,g,h){var f=b("button",{type:"button",cls:"wg-tg"+(g?" open":""),"aria-expanded":g?"true":"false",text:h,title:(g?"Close ":"Open ")+h});f._g=d.rowId(i);f.addEventListener("click",function(){var b=f._g;if(a.editing()&&(c.op||[]).length<p.LIM.op){var d=s(c),h=(d.op||[]).filter(function(a){return a!==b;});if((!g)!==(c.st!=="shut"))h.push(b);if(h.length)d.op=h;else delete d.op;delete e.open[b];e.back=b;u(d);return;}
e.open[b]=!g;C(true);});return f;}
function Z(g,t){var h=b("tr"),j=g.total?"Total":d.label(false,g.i,g.a),q,i,o=c.sub===0&&g.open!=null;if(g.total){h.className="sum";h.appendChild(b("th",{scope:"row",colspan:String(B),text:"Total"}));}
else if(g.sub){h.className="wg-sub wg-pvsub";h.appendChild(b("th",{scope:"row",colspan:String(B),text:j+" total",style:"--d:"+g.d}));}
else{var n=g.open!=null,k=n?null:P(g),s=k&&k.every(function(b){return a.isOn(b[0],b[1]);});h.className=(n&&!v?"wg-sub":"")+(s?" picked":"");var p=function(){if(n)return aa(g,g.open,j);if(!k)return b("span",{text:j});var c=b("button",{type:"button",text:j,title:"Show only "+j});a.press(c,function(){a.pick(k);});if(a.mark)c._mk=a.mark(k,a.lines?function(){y({r:g,c:{j:0,b:0}});}:null);return c;};if(!v){q=b("th",{scope:"row",cls:g.d?"wg-kid":"",style:"--d:"+g.d},[p()]);h.appendChild(q);}
else for(i=0;i<B;i++){var m=(g.lead||[]).filter(function(a){return a.i===i+1;})[0];h.appendChild(b("th",{scope:"row",cls:i?"wg-pvsd":""},m?[aa(m,true,d.label(false,m.i,m.a))]:i===g.d?[p()]:[]));}}
f.forEach(function(i,j){r(i).forEach(function(m,p){var k=d.shown(m,g,i,f),n=b("td",{cls:"num"+(i.sub||i.grand?(p&&c.xv==="tot"?" wg-xv":" tot"):"")+(k.signed&&k.v?(k.v>0?" wg-up":" wg-dn"):""),text:g.bare?"":S(m,k),tabindex:"-1","data-c":t+"|"+j+"|"+m});if(k.dash)n.title="From nought or below, a change in percent says nothing.";if(a.still&&k.v!=null)n.setAttribute("data-n",String(Math.round(k.v*1e6)/1e6));if(o&&a.still)n.setAttribute("data-v",S(m,k));if(e.at&&e.at.v===m&&e.at.c===d.colId(i)&&e.at.r===(g.sub?"=":"")+(g.total?"0:":d.rowId(g)))n.classList.add("wg-at");if(!o)ah(n,m,g,i,k);if((g.total||g.sub||g.open!=null)&&k.v!=null&&!k.as&&!c.v[m].ag&&!g.bare&&l[m])PORTAL.howmade.lay(n,l[m].how==null?PORTAL.howmade.measure(l[m]):l[m].how);h.appendChild(n);});});return h;}
function _(a){return b("tr",{cls:"wg-pvsp","aria-hidden":"true"},[b("td",{colspan:String(B+f.reduce(function(b,a){return b+r(a).length;},0)),style:"height:"+Math.round(a*(w||30))+"px"})]);}
function V(b,c){var a;i.textContent="";if(b)i.appendChild(_(b));for(a=b;a<c;a++)i.appendChild(Z(h[a],a));if(c<h.length)i.appendChild(_(h.length-c));K=b;R=c;}
function ad(){if(h.length<=200)return;if(!w){var c=i.querySelector("tr:not(.wg-pvsp)");w=(c&&c.offsetHeight)||30;}
var a=Math.max(0,Math.floor(g.scrollTop/w)-30),b=Math.min(h.length,a+Math.ceil((g.clientHeight||440)/w)+60);if(a!==K||b!==R)V(a,b);}
g.addEventListener("scroll",ad,{passive:true});function z(d){var a=(d.getAttribute("data-c")||"").split("|"),c=h[+a[0]],b=f[+a[1]];return c&&b?{r:c,c:b,v:+a[2]}:null;}
function A(b){var a=z(b);if(!a)return;e.at={r:(a.r.sub?"=":"")+(a.r.total?"0:":d.rowId(a.r)),c:d.colId(a.c),v:a.v};Array.prototype.forEach.call(g.querySelectorAll('td.wg-at, td[tabindex="0"]'),function(a){a.classList.remove("wg-at");a.setAttribute("tabindex","-1");});b.classList.add("wg-at");b.setAttribute("tabindex","0");W(a);}
function y(b){if(!a.lines)return;var f=d.what(b.r,b.c,b.v),e=f.row.concat(f.col).map(F),c=d.lines(b.r,b.c,b.v);if(!c.length)return;a.lines(c,a.title+(e.length?": "+e.join(", "):""),"The "+a.recs[1]+" that make this figure");}
function W(c){n.textContent="";if(!c){n.appendChild(b("span",{cls:"muted",text:"Press a figure to see what it is made of. Press a heading to sort."}));return;}
var e=d.what(c.r,c.c,c.v),h=e.row.concat(e.col).map(F),k=S(c.v,d.shown(c.v,c.r,c.c,f));n.appendChild(b("b",{text:h.join(", ")||"Everything",translate:"no"}));n.appendChild(b("span",{cls:"wg-pvfv",text:D(c.v)+" "+(k||"\u2013"),translate:"no"}));if(e.n!=null&&a.count)e.n=a.count(d.lines(c.r,c.c,c.v));if(e.n!=null){n.appendChild(b("span",{text:"from"}));n.appendChild(b("span",{text:a.grouped(e.n)+" "+a.recs[e.n===1?0:1]}));}
var g=b("button",{type:"button",cls:"btn wg-pvsee",text:"See the rows"});g.disabled=!e.n||!a.lines;if(!a.lines)g.title="A downloaded presentation holds the figures. The rows behind them open in the app.";g.addEventListener("click",function(){y(c);});n.appendChild(g);var j=P(c.r,c.c);if(j){var i=b("button",{type:"button",cls:"btn wg-pvonly",text:"Filter the page",title:"Show only "+h.join(", ")});a.press(i,function(){a.pick(j);});n.appendChild(i);}}
if(a.mark)g._mkAt=function(e){var c=e.closest?e.closest("td[data-c]"):null,b=c&&z(c);if(!b)return null;A(c);return a.mark(P(b.r,b.c),a.lines&&d.lines(b.r,b.c,b.v).length?function(){y(b);}:null);};g.addEventListener("click",function(b){var a=b.target.closest?b.target.closest("td[data-c]"):null;if(a)A(a);});g.addEventListener("dblclick",function(a){var b=a.target.closest?a.target.closest("td[data-c]"):null,c=b&&z(b);if(c){a.stopPropagation();a.preventDefault();A(b);y(c);}});g.addEventListener("keydown",function(a){var b=a.target.closest?a.target.closest("td[data-c]"):null;if(!b)return;var d=b.parentNode,f=Array.prototype.indexOf.call(d.children,b),c=null;if(a.key==="Enter"||a.key===" "){a.preventDefault();A(b);if(a.key==="Enter")y(z(b));return;}
if(a.key==="ArrowRight")c=b.nextElementSibling;else if(a.key==="ArrowLeft")c=b.previousElementSibling;else if(a.key==="ArrowDown"||a.key==="ArrowUp"){var e=a.key==="ArrowDown"?d.nextElementSibling:d.previousElementSibling;c=e&&e.children[f+e.children.length-d.children.length];}
if(c&&c.matches("td[data-c]")){a.preventDefault();A(c);c.focus();}});function am(p){var k={},b=o,j,g=-1,m=0;d.groups().forEach(function(a){k[a]=true;});j=d.rows({open:k,sort:I()});var l=function(a){return j.filter(function(b){return b.total||b.i<=a;}).length<=3000;};while(b>1&&!l(b))b--;h=j.filter(function(a){return a.total||a.i<=b;});i.textContent="";var f={},n=function(a,e){var b=function(a){return String(d.label(false,a.i,a.a));},c=b(a);if(!f[a.d])f[a.d]=PORTAL.names.places(e,h.filter(function(b){return!b.total&&b.d===a.d;}).map(b));return PORTAL.filters&&PORTAL.filters.bare(c)===""?1e12:f[a.d].get(c);};h.forEach(function(a,l){var k=a.total?"":d.rowId(a),j=!a.total&&a.i<b;if(!a.total){a.open=j?d.opens(k,e.open):null;a.bare=c.sub===0&&!!a.open;}
var f=Z(a,l);if(a.total){i.appendChild(f);return;}
f.setAttribute("data-d",String(a.d));var h=d.F&&d.F[a.d]&&d.F[a.d].sheet;if(Array.isArray(h))f.setAttribute("data-ord",String(n(a,h)));else if(h)f.setAttribute("data-fig","1");if(g>=0&&a.d>g)f.hidden=true;else{g=j&&!a.open?a.d:-1;m++;}
i.appendChild(f);});p.setAttribute("data-live","1");if(b<o)a.note("this file holds its first "+b+" levels of rows");}
function C(n){var l=e.q.trim().toLowerCase(),p=n?g.scrollTop:0,c=b("table",{cls:"wg-pv"+(v?" wg-pvside":"")});h=d.rows({open:e.open,sort:I(),hit:l?function(b,a){return String(d.label(false,b,a)).toLowerCase().indexOf(l)>=0;}:null});k._pvSays=Y;k._pvRows=h.length;i=b("tbody");c.appendChild(ai());c.appendChild(i);K=R=-1;if(a.still&&!v&&o>1){am(c);g.textContent="";g.appendChild(c);ac(c);return;}
V(0,Math.min(h.length,h.length<=200?h.length:120));if(l&&!h.some(function(a){return!a.total;})){i.textContent="";i.appendChild(b("tr",{},[b("td",{colspan:String(B+f.reduce(function(b,a){return b+r(a).length;},0)),cls:"muted",text:"No row has that in its name."})]));}
g.textContent="";g.appendChild(c);var m=i.querySelector("td[data-c]");if(m)m.setAttribute("tabindex","0");ac(c);if(n)g.scrollTop=p;ad();var j=c.tHead.rows;if(j.length>1)(window.requestAnimationFrame||setTimeout)(function(){var top=0,a,b;for(a=0;a<j.length;a++){if(a)for(b=0;b<j[a].cells.length;b++)j[a].cells[b].style.top=top+"px";top+=j[a].offsetHeight;}});}
ag();C();var U=g.querySelector("td.wg-at");W(U?z(U):null);k.appendChild(ab);k.appendChild(t);k.appendChild(g);k.appendChild(n);if(e.back){var af=e.back;e.back=null;(window.requestAnimationFrame||setTimeout)(function(){[].some.call(k.querySelectorAll(".wg-tg"),function(a){if(a._g!==af)return false;a.focus({preventScroll:true});return true;});});}
if(e.again){var m=e.again;e.again=null;(window.requestAnimationFrame||setTimeout)(function(){var a=m.chip!==false&&k.querySelector('[data-chip][data-f="'+m.box+m.ix+'"]')||k.querySelector('[data-f="'+m.box+m.ix+'"]');if(!a||!a.isConnected)return;N(a,m.box,m.ix,m.K,m.stood);});}
function al(){return{head:(o?c.r.map(q):["All "+a.recs[1]]).concat([].concat.apply([],f.map(function(a){var b=a.grand?["Total"]:d.what({i:0,a:0},a).col.map(F).concat(a.sub?["total"]:[]);return r(a).map(function(a){return(b.join(" ")+(G>1||!j?" "+D(a):"")).trim();});}))),rows:function(){return h.filter(function(a){return!a.sub;}).map(function(b){var e=b.total?["Total"]:d.what(b,{j:0,b:0}).row.map(F),a=c.r.map(function(b,a){return e[a]||"";});if(!o)a=["Total"];return a.concat([].concat.apply([],f.map(function(a){return r(a).map(function(e){var c=d.shown(e,b,a,f).v;return PORTAL.exact.cell(c);});})));});}};}
return{node:k,narrowed:Y,sheet:al};};
