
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
const order = [...list.carried].sort((a, b) => a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0));
hang: for (const name of order) {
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
function laterFunctions(ask) {
return function(H) {
var fE = H.fE, isE = H.isE, isR = H.isR, fNum = H.fNum, fStr = H.fStr, fBool = H.fBool, fOne = H.fOne, fInt = H.fInt, XL = "_xlfn.", ROWS = 1048576, COLS = 16384, L = {};
function bad(A) {
for (var i = 0; i < A.length; i++) if (isE(A[i])) return A[i];
return null;
}
function given(A, i) {
return A.length > i && A[i] !== null && A[i].k !== "nil";
}
function cellsAt(r, c, h, w, asked) {
if (r < 0 || c < 0 || h < 1 || w < 1 || r + h > ROWS || c + w > COLS) return fE("#REF!");
var e = function(all, r2, c2) {
return { k: "ref", all, r: r2, c: c2, ar: true, ac: true };
};
if (h === ROWS && !(asked & 1)) return { k: "rng", a: e("col", 0, c), b: e("col", 1e9, c + w - 1) };
if (w === COLS && !(asked & 2)) return { k: "rng", a: e("row", r, 0), b: e("row", r + h - 1, 1e9) };
return h * w === 1 ? { k: "ref", r, c, ar: true, ac: true, loose: 1 } : { k: "rng", a: e(void 0, r, c), b: e(void 0, r + h - 1, c + w - 1), loose: 1 };
}
function named(x, ev, T) {
x = T.real(x);
var p = x.k === "far" ? x.p : x, a, b, B, q, r, c;
if (x.k === "err") return fE(x.v, null, x.why);
if (x.k === "fn" && x.n === "INDEX" && x.args.length > 1) {
q = named(x.args[0], ev, T);
if (!q || isE(q)) return q;
r = fInt(fOne(ev(x.args[1])));
c = given(x.args, 2) ? fInt(fOne(ev(x.args[2]))) : null;
if (isE(r)) return r;
if (isE(c)) return c;
if (c === null) {
if (q.h === 1 && q.w > 1) {
c = r;
r = 1;
} else c = q.w === 1 ? 1 : 0;
}
if (r < 0 || c < 0) return fE("#VALUE!");
if (r > q.h || c > q.w) return fE("#REF!");
return { far: q.far, r: q.r + (r ? r - 1 : 0), c: q.c + (c ? c - 1 : 0), h: r ? 1 : q.h, w: c ? 1 : q.w };
}
if (!p || x.k !== "ref" && x.k !== "rng" && x.k !== "far") return null;
a = x.k === "ref" ? x : p.a;
b = x.k === "ref" ? x : p.b || p.a;
if (a.all) return a.all === "col" ? { far: x.k === "far" ? x : null, r: 0, c: Math.min(a.c, b.c), h: ROWS, w: Math.abs(a.c - b.c) + 1 } : { far: null, r: Math.min(a.r, b.r), c: 0, h: Math.abs(a.r - b.r) + 1, w: COLS };
if (x.k === "far") {
B = T.farBox(x);
if (!B) return fE("#REF!");
} else B = T.box(x);
return B ? { far: x.k === "far" ? x : null, r: B[0], c: B[2], h: B[1] - B[0] + 1, w: B[3] - B[2] + 1 } : fE("#REF!");
}
function asTerm(q, r, c, h, w, asked) {
var y = cellsAt(r, c, h, w, asked);
if (isE(y) || !q.far) return y;
return { k: "far", s: q.far.s, c: "!", w: q.far.w, dyn: q.far.dyn, p: y.k === "ref" ? { a: y, b: null } : { a: y.a, b: y.b } };
}
function offset(A, ev, T) {
var q = named(A[0], ev, T), V = [1, 2, 3, 4].map(function(i) {
return given(A, i) ? fInt(fOne(ev(A[i]))) : null;
}), e = bad(V), h, w, r, c;
if (!q) return fE("#VALUE!");
if (isE(q)) return q;
if (e) return e;
h = V[2] === null ? q.h : V[2];
w = V[3] === null ? q.w : V[3];
if (!h || !w) return fE("#REF!");
r = q.r + (V[0] || 0);
c = q.c + (V[1] || 0);
if (h < 0) {
r += h + 1;
h = -h;
}
if (w < 0) {
c += w + 1;
w = -w;
}
return asTerm(q, r, c, h, w, (V[2] === null ? 0 : 1) + (V[3] === null ? 0 : 2));
}
function indirect(A, ev, T) {
var t = fOne(ev(A[0])), a1 = given(A, 1) ? fBool(fOne(ev(A[1]))) : true, own = T.own(), x, m, at, me, it, abs = function(e) {
return Object.assign({}, e, { k: "ref", ar: true, ac: true });
};
if (isE(t)) return t;
if (isE(a1)) return a1;
t = fStr(t).trim();
if (!t || t.length > 300) return fE("#REF!");
m = /^((?:'(?:[^']|'')+'|[^'!]+)!)?([^!]+)$/.exec(t);
if (!m) return fE("#REF!");
if (!a1) {
x = byNumbers(m[2], T.at());
if (!x) return fE("#REF!");
t = (m[1] || "") + x;
}
if (m[1] && !H.host()) {
if (own) throw { away: "file" };
return fE("#REF!");
}
x = H.tree(H.home("=" + t, own));
if (x.k === "ref") return Object.assign(abs(x), { loose: 1 });
if (x.k === "rng") return { k: "rng", a: abs(x.a), b: abs(x.b), loose: x.a.all ? void 0 : 1 };
if (x.k !== "far" || !x.p) return fE("#REF!");
at = { a: abs(x.p.a), b: x.p.b ? abs(x.p.b) : null };
if (x.s === own) return at.b ? { k: "rng", a: at.a, b: at.b, loose: at.a.all ? void 0 : 1 } : Object.assign(at.a, { loose: 1 });
it = H.host().list();
me = it.filter(function(q) {
return q.id === own;
})[0];
it = it.filter(function(q) {
return q.id === x.s;
})[0];
if (!me || !it || !me.book || me.book !== it.book) return fE("#REF!");
return { k: "far", s: x.s, c: "!", w: x.w, p: at, dyn: 1 };
}
function byNumbers(t, at) {
var end = function(s) {
var m = /^(?:R(\d+|\[-?\d+\])?)?(?:C(\d+|\[-?\d+\])?)?$/i.exec(s), n = function(v, here) {
return v === void 0 ? here : v.charAt(0) === "[" ? here + +v.slice(1, -1) : +v - 1;
};
if (!m || !s) return null;
return { r: /^R/i.test(s) ? n(m[1], at[0]) : null, c: /C/i.test(s) ? n(m[2], at[1]) : null };
};
var P = t.split(":"), a = end(P[0].trim()), b = P.length > 1 ? end(P[1].trim()) : null, say = function(q) {
return (q.c === null ? "" : "$" + H.colAZ(q.c)) + (q.r === null ? "" : "$" + (q.r + 1));
}, ok = function(q) {
return !!q && (q.r === null || q.r >= 0) && (q.c === null || q.c >= 0);
};
if (P.length > 2 || !ok(a) || P.length > 1 && (!ok(b) || a.r === null !== (b.r === null) || a.c === null !== (b.c === null))) return "";
return a.r === null || a.c === null || b ? say(a) + ":" + say(b || a) : say(a);
}
L.OFFSET = [3, 5, null, "lazy", null, null, offset];
L.INDIRECT = [1, 2, null, "lazy", null, null, indirect];
L.XMATCH = [2, 4, function(A) {
var key = fOne(A[0]), rg = A[1], mode = given(A, 2) ? fInt(fOne(A[2])) : 0, way = given(A, 3) ? fInt(fOne(A[3])) : 1, at, e = bad([key, rg, mode, way]);
if (e) return e;
if ([-1, 0, 1, 2].indexOf(mode) < 0 || [-2, -1, 1, 2].indexOf(way) < 0 || isR(rg) && rg.g.length > 1 && rg.g[0].length > 1) return fE("#VALUE!");
at = H.fSeek(way < 0 ? H.fBack(rg) : rg, key, mode === 2 ? 0 : mode, mode === 0);
if (at >= 0 && way < 0 && isR(rg)) at = Math.max(rg.g.length, rg.g[0].length) - 1 - at;
return at < 0 ? fE("#N/A", mode !== 2 && typeof key === "string" && /[*?]/.test(key) ? ["wild3"] : void 0) : at + 1;
}, "raw", XL + "XMATCH", [0, 1]];
L.ADDRESS = [2, 5, function(A) {
var r = fInt(A[0]), c = fInt(A[1]), k = given(A, 2) ? fInt(A[2]) : 1, a1 = given(A, 3) ? fBool(A[3]) : true, e = bad([r, c, k, a1]), t, one = function(n, held) {
return held ? String(n) : "[" + n + "]";
};
if (e) return e;
if (r < 1 || r > ROWS || c < 1 || c > COLS || k < 1 || k > 4) return fE("#VALUE!");
t = a1 ? H.refSay({ r: r - 1, c: c - 1, ar: k < 3, ac: k % 2 === 1 }) : "R" + one(r, k < 3) + "C" + one(c, k % 2 === 1);
return (A.length > 4 && A[4] !== null ? (fStr(A[4]) ? H.sheetSay(fStr(A[4])) : "") + "!" : "") + t;
}, "one"];
L.AREAS = [1, 1, function(A, ev, T) {
var n = 0, i, q, l = A[0].k === "areas" ? A[0].l : [A[0]];
for (i = 0; i < l.length; i++) {
q = named(l[i], ev, T);
if (!q) return fE("#VALUE!");
if (isE(q)) return q;
n++;
}
return n;
}, "lazy"];
function formulaOf(x, ev, T) {
var q = named(x, ev, T), t;
if (!q || isE(q)) return q;
if (!q.far) return H.spoken(T.raw(q.r, q.c).fm, T.own() || void 0);
t = T.far({ k: "far", s: q.far.s, c: "!", w: q.far.w, dyn: q.far.dyn, p: { a: cellsAt(q.r, q.c, 1, 1), b: null } });
if (isE(t)) return t;
return H.host() && H.host().formula ? H.spoken(H.host().formula(q.far.s, q.r, q.c), q.far.s) : "";
}
L.FORMULATEXT = [1, 1, function(A, ev, T) {
var t = formulaOf(A[0], ev, T);
return t === null ? fE("#VALUE!") : t || fE("#N/A");
}, "lazy", XL + "FORMULATEXT"];
L.HYPERLINK = [1, 2, function(A, ev, T) {
var t = fOne(ev(A[0])), say = A.length > 1 ? fOne(ev(A[1])) : t, u;
if (isE(t)) return t;
u = ask.web(fStr(t));
if (u && !isE(say)) T.web(u);
return A.length > 1 ? say : fStr(t);
}, "lazy"];
function counted(A) {
var out = [], err = null;
A.forEach(function(v) {
H.fEach(H.fDays(v) || v, function(x, inR) {
var y;
if (err || x === null) return;
if (isE(x)) {
err = x;
return;
}
if (!inR) {
y = fNum(x);
if (isE(y)) err = y;
else out.push(y);
return;
}
if (typeof x !== "number" && !H.isB(x)) {
y = H.fFig(v, x);
if (y === void 0) y = H.fCellDay(v, x);
x = y === void 0 ? 0 : y;
}
out.push(typeof x === "number" ? x : fNum(x));
});
});
return err || out;
}
function mean(x) {
return H.fSum(x) / x.length;
}
function apart(x, p) {
var m = mean(x), s = 0;
x.forEach(function(v) {
s += Math.pow(v - m, p);
});
return s;
}
function edge(x, way) {
var a = x[0], i;
for (i = 1; i < x.length; i++) if ((x[i] - a) * way > 0) a = x[i];
return a;
}
function flat(x) {
return edge(x, 1) === edge(x, -1);
}
function whole(fn, least, why, takes) {
return [1, 99, function(A) {
var x = takes ? counted(A) : H.fNums(A);
return isE(x) ? x : x.length < least ? fE(why) : fn(x, A);
}, null, null, 1];
}
L.AVERAGEA = whole(function(x, A) {
return H.fMid(mean(x), A);
}, 1, "#DIV/0!", true);
L.MAXA = [1, 99, function(A) {
var x = counted(A);
return isE(x) ? x : x.length ? edge(x, 1) : 0;
}, null, null, 1];
L.MINA = [1, 99, function(A) {
var x = counted(A);
return isE(x) ? x : x.length ? edge(x, -1) : 0;
}, null, null, 1];
L.VARA = whole(function(x) {
return apart(x, 2) / (x.length - 1);
}, 2, "#DIV/0!", true);
L.STDEVA = whole(function(x) {
return Math.sqrt(apart(x, 2) / (x.length - 1));
}, 2, "#DIV/0!", true);
L.AVEDEV = whole(function(x) {
var m = mean(x);
return mean(x.map(function(v) {
return Math.abs(v - m);
}));
}, 1, "#NUM!");
L.DEVSQ = whole(function(x) {
return apart(x, 2);
}, 1, "#NUM!");
L.HARMEAN = whole(function(x) {
return edge(x, -1) <= 0 ? fE("#NUM!") : x.length / x.reduce(function(s, v) {
return s + 1 / v;
}, 0);
}, 1, "#NUM!");
L.SKEW = whole(function(x) {
var n = x.length, s;
if (flat(x)) return fE("#DIV/0!");
s = Math.sqrt(apart(x, 2) / (n - 1));
return n / ((n - 1) * (n - 2)) * apart(x, 3) / Math.pow(s, 3);
}, 3, "#DIV/0!");
L.KURT = whole(function(x) {
var n = x.length, v;
if (flat(x)) return fE("#DIV/0!");
v = apart(x, 2) / (n - 1);
return n * (n + 1) / ((n - 1) * (n - 2) * (n - 3)) * apart(x, 4) / (v * v) - 3 * (n - 1) * (n - 1) / ((n - 2) * (n - 3));
}, 4, "#DIV/0!");
L.TRIMMEAN = [2, 2, function(A) {
var O = H.fOrder(A[0]), p = fNum(fOne(A[1])), n = O.rk.length, k;
if (O.re) return O.re;
if (isE(p)) return p;
if (p < 0 || p >= 1 || !n) return fE("#NUM!");
k = Math.floor(n * p / 2 + 1e-9);
return H.fMid(mean(O.rk.slice(k, n - k)), [A[0]]);
}, "raw", null, [1]];
[["MODE.SNGL", "MODE", 1], ["RANK.EQ", "RANK", [0, 1]], ["PERCENTILE.INC", "PERCENTILE", [1]], ["QUARTILE.INC", "QUARTILE", [1]]].forEach(function(q) {
var F = H.FNS[q[1]];
L[q[0]] = [F[0], F[1], F[2], F[3], XL + q[0], q[2]];
});
function under(O, x) {
return H.fUnder(O.rk, x);
}
function same(O, x) {
var i = under(O, x), k = i;
while (k < O.rk.length && O.rk[k] === x) k++;
return k - i;
}
L["RANK.AVG"] = [2, 3, function(A) {
var x = fOne(A[0]), up = given(A, 2) ? fNum(fOne(A[2])) : 0, O, a, k, n;
if (isE(x)) return x;
x = x === null ? fE("#N/A") : fNum(x);
if (isE(x)) return x;
if (isE(A[1])) return A[1];
if (isE(up)) return up;
O = H.fOrder(A[1]);
n = O.rk.length;
k = same(O, x);
if (!k) return fE("#N/A");
a = under(O, x);
return (up ? a + 1 : n - a - k + 1) + (k - 1) / 2;
}, "raw", XL + "RANK.AVG", [0, 1]];
function exclusive(v, k) {
var O = H.fOrder(v), n = O.rk.length, p = k * (n + 1), lo = Math.floor(p + 1e-12);
if (O.re) return O.re;
if (!n || p < 1 - 1e-12 || p > n + 1e-12) return fE("#NUM!");
lo = Math.min(Math.max(lo, 1), n);
return lo < n ? O.rk[lo - 1] + Math.max(0, p - lo) * (O.rk[lo] - O.rk[lo - 1]) : O.rk[n - 1];
}
L["PERCENTILE.EXC"] = [2, 2, function(A) {
var k = fNum(fOne(A[1]));
return isE(k) ? k : k <= 0 || k >= 1 ? fE("#NUM!") : exclusive(A[0], k);
}, "raw", XL + "PERCENTILE.EXC", [1]];
L["QUARTILE.EXC"] = [2, 2, function(A) {
var q = fInt(fOne(A[1]));
return isE(q) ? q : q < 1 || q > 3 ? fE("#NUM!") : exclusive(A[0], q / 4);
}, "raw", XL + "QUARTILE.EXC", [1]];
function share(exc, name) {
return [2, 3, function(A) {
var O = H.fOrder(A[0]), n = O.rk.length, x = fNum(fOne(A[1])), d = given(A, 2) ? fInt(fOne(A[2])) : 3, at = function(v2) {
return exc ? (under(O, v2) + 1) / (n + 1) : n > 1 ? under(O, v2) / (n - 1) : 1;
}, i, v, a, b;
if (O.re) return O.re;
if (isE(x)) return x;
if (isE(d)) return d;
if (!n || d < 1) return fE("#NUM!");
if (x < O.rk[0] || x > O.rk[n - 1]) return fE("#N/A");
i = under(O, x);
if (O.rk[i] === x) v = at(x);
else {
a = O.rk[i - 1];
b = O.rk[i];
v = at(a) + (x - a) / (b - a) * (at(b) - at(a));
}
d = Math.pow(10, Math.min(d, 15));
return Math.floor(v * d + 1e-9) / d;
}, "raw", name ? XL + name : null, [1]];
}
L.PERCENTRANK = share(false);
L["PERCENTRANK.INC"] = share(false, "PERCENTRANK.INC");
L["PERCENTRANK.EXC"] = share(true, "PERCENTRANK.EXC");
function line(g) {
var l = [], i, j;
for (i = 0; i < g.length; i++) for (j = 0; j < g[i].length; j++) l.push(g[i][j]);
return l;
}
function pairs(a, b) {
if (!isR(a) || !isR(b)) return paired(a, b);
var L2 = a.pq || (a.pq = []), i, o;
for (i = 0; i < L2.length; i++) if (L2[i][0] === b) return L2[i][1];
o = paired(a, b);
if (L2.length > 5) L2.shift();
L2.push([b, o]);
return o;
}
function paired(a, b) {
var P = [], X, Y, i, x, y, o;
if (isE(a)) return a;
if (isE(b)) return b;
var cells = function(v) {
v = H.fDays(v) || v;
return { v, g: isR(v) ? line(v.g) : [v] };
}, fig = function(q, i2) {
var w = q.g[i2];
if (isE(w)) return w;
w = isR(q.v) ? H.fFig(q.v, w) : w === null ? void 0 : fNum(w);
return w;
};
X = cells(a);
Y = cells(b);
if (X.g.length !== Y.g.length) return fE("#N/A");
H.looked(X.g.length * 2);
for (i = 0; i < X.g.length; i++) {
x = fig(X, i);
if (isE(x)) return x;
y = fig(Y, i);
if (isE(y)) return y;
if (x !== void 0 && y !== void 0) P.push([x, y]);
}
o = { n: P.length, x: 0, y: 0, xx: 0, yy: 0, xy: 0, sq: [0, 0, 0] };
P.forEach(function(p) {
o.sq[0] += (p[0] - p[1]) * (p[0] - p[1]);
o.sq[1] += p[0] * p[0] - p[1] * p[1];
o.sq[2] += p[0] * p[0] + p[1] * p[1];
});
if (!P.length) return o;
o.x = mean(P.map(function(p) {
return p[0];
}));
o.y = mean(P.map(function(p) {
return p[1];
}));
o.flat = flat(P.map(function(p) {
return p[0];
}));
o.even = flat(P.map(function(p) {
return p[1];
}));
P.forEach(function(p) {
var u = p[0] - o.x, w = p[1] - o.y;
o.xx += u * u;
o.yy += w * w;
o.xy += u * w;
});
return o;
}
function two(least, why, fn, name) {
return [2, 2, function(A) {
var q = pairs(A[0], A[1]);
return isE(q) ? q : q.n < least ? fE(q.n ? "#DIV/0!" : why) : fn(q);
}, "raw", name ? XL + name : null, 1];
}
function along(q) {
return q.flat || q.even ? fE("#DIV/0!") : Math.max(-1, Math.min(1, q.xy / Math.sqrt(q.xx * q.yy)));
}
L.CORREL = two(1, "#DIV/0!", along);
L.PEARSON = two(1, "#N/A", along);
L.RSQ = two(1, "#N/A", function(q) {
var r = along(q);
return isE(r) ? r : r * r;
});
L.COVAR = two(1, "#DIV/0!", function(q) {
return q.xy / q.n;
});
L["COVARIANCE.P"] = two(1, "#DIV/0!", function(q) {
return q.xy / q.n;
}, "COVARIANCE.P");
L["COVARIANCE.S"] = two(2, "#DIV/0!", function(q) {
return q.xy / (q.n - 1);
}, "COVARIANCE.S");
L.SLOPE = two(1, "#N/A", function(q) {
return q.even ? fE("#DIV/0!") : q.xy / q.yy;
});
L.INTERCEPT = two(1, "#N/A", function(q) {
return q.even ? fE("#DIV/0!") : q.x - q.xy / q.yy * q.y;
});
L.STEYX = two(3, "#DIV/0!", function(q) {
return q.even ? fE("#DIV/0!") : Math.sqrt(Math.max(0, q.xx - q.xy * q.xy / q.yy) / (q.n - 2));
});
L.FORECAST = [3, 3, function(A) {
var x = fNum(fOne(A[0])), q = isE(x) ? x : pairs(A[1], A[2]);
return isE(q) ? q : !q.n ? fE("#N/A") : q.even ? fE("#DIV/0!") : q.x + q.xy / q.yy * (x - q.y);
}, "raw", null, [0, 1, 1]];
L["FORECAST.LINEAR"] = L.FORECAST.slice();
L["FORECAST.LINEAR"][4] = XL + "FORECAST.LINEAR";
function below(z) {
var x = Math.abs(z) / Math.SQRT2, s, t, k, f2, c, d, q;
if (x < 3) {
s = t = x;
for (k = 1; k < 200 && t > s * 1e-18; k++) {
t *= 2 * x * x / (2 * k + 1);
s += t;
}
s *= Math.exp(-x * x) / Math.sqrt(Math.PI);
return z < 0 ? 0.5 - s : 0.5 + s;
}
f2 = c = x;
d = 0;
for (k = 1; k < 300; k++) {
d = x + k / 2 * d;
d = 1 / d;
c = x + k / 2 / c;
q = c * d;
f2 *= q;
if (Math.abs(q - 1) < 1e-16) break;
}
s = Math.exp(-x * x) / (f2 * Math.sqrt(Math.PI)) / 2;
return z < 0 ? s : 1 - s;
}
function height(z) {
return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
}
function place(p) {
if (p > 0.5) return -place(1 - p);
var z = p === 0.5 ? 0 : -Math.sqrt(-2 * Math.log(p)), i, b, to;
if (!z) return 0;
for (i = 0; i < 60; i++) {
b = below(z);
to = z - Math.log(b / p) * b / height(z);
if (Math.abs(to - z) <= 1e-15 * Math.max(1, Math.abs(z))) return to;
z = to;
}
return z;
}
function lies(p) {
return p <= 0 || p >= 1 ? fE("#NUM!") : place(p);
}
function f(least, most, fn, name) {
return [least, most, function(A) {
var x = A.map(fNum), e = bad(x);
return e || fn.apply(null, x);
}, "one", name ? XL + name : null];
}
function bell(name) {
return f(4, 4, function(x, m, s, sum) {
return s <= 0 ? fE("#NUM!") : sum ? below((x - m) / s) : height((x - m) / s) / s;
}, name);
}
function back(name) {
return f(3, 3, function(p, m, s) {
return p <= 0 || p >= 1 || s <= 0 ? fE("#NUM!") : m + s * place(p);
}, name);
}
function sure(name) {
return f(3, 3, function(a, s, n) {
n = Math.trunc(n);
return a <= 0 || a >= 1 || s <= 0 || n < 1 ? fE("#NUM!") : -place(a / 2) * s / Math.sqrt(n);
}, name);
}
L.STANDARDIZE = f(3, 3, function(x, m, s) {
return s <= 0 ? fE("#NUM!") : (x - m) / s;
});
L["NORM.DIST"] = bell("NORM.DIST");
L.NORMDIST = bell();
L["NORM.INV"] = back("NORM.INV");
L.NORMINV = back();
L["NORM.S.DIST"] = f(2, 2, function(z, sum) {
return sum ? below(z) : height(z);
}, "NORM.S.DIST");
L.NORMSDIST = f(1, 1, below);
L["NORM.S.INV"] = f(1, 1, lies, "NORM.S.INV");
L.NORMSINV = f(1, 1, lies);
L["CONFIDENCE.NORM"] = sure("CONFIDENCE.NORM");
L.CONFIDENCE = sure();
function logFact(n) {
var s = 0, i, x;
if (n < 30) {
for (i = 2; i <= n; i++) s += Math.log(i);
return s;
}
x = n + 1;
return (x - 0.5) * Math.log(x) - x + Math.log(2 * Math.PI) / 2 + 1 / (12 * x) - 1 / (360 * x * x * x) + 1 / (1260 * Math.pow(x, 5));
}
function dev(k, m) {
var e = (k - m) / (k + m), s, t, j, z;
if (!k) return m;
if (Math.abs(e) > 0.1) return k * Math.log(k / m) + m - k;
s = (k - m) * e;
t = 2 * k * e;
for (j = 1; j < 60; j++) {
t *= e * e;
z = s + t / (2 * j + 1);
if (z === s) break;
s = z;
}
return s;
}
function rest(n) {
return n < 30 ? logFact(n) - (n ? n * Math.log(n) - n + Math.log(2 * Math.PI * n) / 2 : 0) : 1 / (12 * n) - 1 / (360 * n * n * n) + 1 / (1260 * Math.pow(n, 5));
}
var MANY = 1e12;
function upTo(k, mid, last, at, on2) {
var s = 0, t, i;
if (k >= last) return 1;
if (k <= mid) {
for (t = at(k), i = k; i >= 0 && t > 0; i--) {
s += t;
if (t < s * 1e-18) break;
if (i) t /= on2(i - 1);
}
return Math.min(1, s);
}
for (t = at(k + 1), i = k + 1; i <= last && t > 0; i++) {
s += t;
if (t < s * 1e-18) break;
t *= on2(i);
}
return Math.max(0, 1 - s);
}
function tries(name) {
return f(4, 4, function(k, n, p, sum) {
k = Math.trunc(k);
n = Math.trunc(n);
if (k < 0 || k > n || p < 0 || p > 1 || n > MANY) return fE("#NUM!");
if (p === 0 || p === 1) {
var hit = p ? n : 0;
return sum ? k >= hit ? 1 : 0 : k === hit ? 1 : 0;
}
var at = function(k2) {
var m = Math.min(k2, n - k2), a = k2 <= n - k2 ? p : 1 - p, b = 1 - a, t, i, r = n - m;
if (m > 5e3) return Math.exp(rest(n) - rest(k2) - rest(n - k2) - dev(k2, n * p) - dev(n - k2, n * (1 - p))) * Math.sqrt(n / (2 * Math.PI * k2) / (n - k2));
for (t = 1, i = 1; i <= m; i++) {
t *= (n - m + i) / i * a;
while (t > 1 && r > 0) {
t *= b;
r--;
}
}
return t * Math.pow(b, r);
};
return sum ? upTo(k, n * p, n, at, function(i) {
return (n - i) / (i + 1) * p / (1 - p);
}) : at(k);
}, name);
}
function seldom(name) {
return f(3, 3, function(k, m, sum) {
k = Math.trunc(k);
if (k < 0 || m < 0 || m > MANY) return fE("#NUM!");
if (!m) return sum || !k ? 1 : 0;
var at = function(k2) {
var t, i;
if (k2 > 170 || m > 700) return Math.exp(-rest(k2) - dev(k2, m)) / (k2 ? Math.sqrt(2 * Math.PI * k2) : 1);
for (t = Math.exp(-m), i = 1; i <= k2; i++) t *= m / i;
return t;
};
return sum ? upTo(k, m, Infinity, at, function(i) {
return m / (i + 1);
}) : at(k);
}, name);
}
L["BINOM.DIST"] = tries("BINOM.DIST");
L.BINOMDIST = tries();
L["POISSON.DIST"] = seldom("POISSON.DIST");
L.POISSON = seldom();
function dayIn(v) {
var t, d;
if (isE(v)) return v;
if (typeof v !== "string") return fE("#VALUE!");
t = v.trim();
d = t ? H.tdate(t) : null;
if (!d && /^\d{1,2}[-\s.]*[^\d\s.]{3,}\.?$/.test(t)) d = H.tdate(t.replace(/[-\s.]+/g, " ").trim() + " " + H.fYmd(H.fNow())[0]);
return d || fE("#VALUE!");
}
L.DATEVALUE = [1, 1, function(A) {
var d = dayIn(A[0]);
return isE(d) ? d : d.time && !d.day ? 0 : Math.floor(d.v);
}, "one"];
L.TIMEVALUE = [1, 1, function(A) {
var d = dayIn(A[0]);
return isE(d) ? d : Math.round((d.v - Math.floor(d.v)) * 864e5) / 1e3 / 86400;
}, "one"];
var LAST = 2958465;
function feb(p) {
return p[1] === 1 && p[2] === new Date(Date.UTC(p[0], 2, 0)).getUTCDate();
}
function by30(p, q) {
return (q[0] - p[0]) * 360 + (q[1] - p[1]) * 30 + q[2] - p[2];
}
function euro(p, q) {
return by30([p[0], p[1], Math.min(30, p[2])], [q[0], q[1], Math.min(30, q[2])]);
}
L.DAYS360 = [2, 3, function(A) {
var a = fInt(A[0]), b = fInt(A[1]), way = given(A, 2) ? fBool(A[2]) : false, e = bad([a, b, way]), p, q;
if (e) return e;
if (a < 0 || b < 0 || a > LAST || b > LAST) return fE("#NUM!");
p = H.fYmd(a);
q = H.fYmd(b);
if (way) return euro(p, q);
if (p[2] === 31 || feb(p)) p = [p[0], p[1], 30];
if (q[2] === 31 && p[2] === 30) q = [q[0], q[1], 30];
return by30(p, q);
}, "one"];
function leap(y) {
return y % 4 === 0 && y % 100 !== 0 || y % 400 === 0;
}
L.YEARFRAC = [2, 3, function(A) {
var a = fInt(A[0]), b = fInt(A[1]), k = given(A, 2) ? fInt(A[2]) : 0, e = bad([a, b, k]), p, q, i, n, s;
if (e) return e;
if (a < 0 || b < 0 || a > LAST || b > LAST || k < 0 || k > 4) return fE("#NUM!");
if (a > b) {
i = a;
a = b;
b = i;
}
if (a === b) return 0;
p = H.fYmd(a);
q = H.fYmd(b);
if (k === 2 || k === 3) return (b - a) / (k === 2 ? 360 : 365);
if (k === 4) return euro(p, q) / 360;
if (!k) {
if (feb(p)) {
if (feb(q)) q = [q[0], q[1], 30];
p = [p[0], p[1], 30];
}
if (p[2] === 31) p = [p[0], p[1], 30];
if (q[2] === 31 && p[2] === 30) q = [q[0], q[1], 30];
return by30(p, q) / 360;
}
if (p[0] === q[0]) return (b - a) / (leap(p[0]) ? 366 : 365);
if (q[0] === p[0] + 1 && (p[1] > q[1] || p[1] === q[1] && p[2] >= q[2])) return (b - a) / (leap(p[0]) && p[1] < 2 || leap(q[0]) && (q[1] > 1 || q[1] === 1 && q[2] === 29) ? 366 : 365);
for (s = 0, n = 0, i = p[0]; i <= q[0]; i++, n++) s += leap(i) ? 366 : 365;
return (b - a) / (s / n);
}, "one"];
function free(v) {
var k, i, out = [0, 0, 0, 0, 0, 0, 0];
if (isE(v)) return v;
if (v === void 0 || v === null || v.k === "nil") k = 1;
else if (typeof v === "string") {
if (!/^[01]{7}$/.test(v)) return fE("#VALUE!");
return v.split("").map(Number);
} else k = fInt(v);
if (isE(k)) return k;
if (k >= 1 && k <= 7) {
i = (k + 4) % 7;
out[i] = out[(i + 1) % 7] = 1;
} else if (k >= 11 && k <= 17) out[(k - 5) % 7] = 1;
else return fE("#NUM!");
return out;
}
function on(x) {
return ((x + 5) % 7 + 7) % 7;
}
function away(v, w) {
if (v === void 0 || v === null || v.k === "nil") return [];
var rg = isR(v) ? v : { g: [[v]] }, key = "h" + w.join(""), l = [], e = null;
if (rg[key]) return rg[key];
H.looked((rg.core || rg.g).length);
(rg.core || rg.g).forEach(function(r) {
r.forEach(function(x) {
if (e || x === null || x === "") return;
x = fNum(x);
if (isE(x)) {
e = x;
return;
}
x = Math.floor(x);
if (x < 0) e = fE("#NUM!");
else if (!w[on(x)]) l.push(x);
});
});
return rg[key] = e || l.sort(function(a, b) {
return a - b;
}).filter(function(x, i) {
return !i || x !== l[i - 1];
});
}
function works(a, b, w) {
var n = b - a + 1, per = 7 - w.reduce(function(s, x) {
return s + x;
}, 0), k = Math.floor(n / 7) * per, i;
for (i = a + Math.floor(n / 7) * 7; i <= b; i++) if (!w[on(i)]) k++;
return k;
}
function further(x, n, w) {
var way = n < 0 ? -1 : 1, k = Math.abs(n), per = 7 - w.reduce(function(s, y) {
return s + y;
}, 0), q = Math.max(0, Math.floor((k - 1) / per));
x += way * q * 7;
k -= q * per;
while (k > 0) {
x += way;
if (!w[on(x)]) k--;
}
return x;
}
L["NETWORKDAYS.INTL"] = [2, 4, function(A) {
var a = fInt(fOne(A[0])), b = fInt(fOne(A[1])), w = free(given(A, 2) ? fOne(A[2]) : null), O, lo, hi, n, e = bad([a, b, w]);
if (e) return e;
if (a < 0 || b < 0 || a > LAST || b > LAST) return fE("#NUM!");
O = away(A[3], w);
if (isE(O)) return O;
lo = Math.min(a, b);
hi = Math.max(a, b);
n = works(lo, hi, w) - H.fUnder(O, hi + 1) + H.fUnder(O, lo);
return a > b && n ? -n : n;
}, "raw", null, [0, 0, 0, 1]];
L["WORKDAY.INTL"] = [2, 4, function(A) {
var x = fInt(fOne(A[0])), n = fInt(fOne(A[1])), w = free(given(A, 2) ? fOne(A[2]) : null), O, to, i, e = bad([x, n, w]);
if (e) return e;
if (x < 0 || x > LAST || Math.abs(n) > LAST) return fE("#NUM!");
if (w.indexOf(0) < 0) return fE("#VALUE!");
O = away(A[3], w);
if (isE(O)) return O;
if (!n) return x;
to = further(x, n, w);
if (n > 0) for (i = H.fUnder(O, x + 1); i < O.length && O[i] <= to; i++) to = further(to, 1, w);
else for (i = H.fUnder(O, x) - 1; i >= 0 && O[i] >= to; i--) to = further(to, -1, w);
return to < 0 || to > LAST ? fE("#NUM!") : to;
}, "raw", null, [0, 0, 0, 1]];
function after(r, k, pay, pv, t) {
return -H.fLeft(r, k, pay, pv, 0, t);
}
function pays(r, n, pv, fv, t) {
return -(pv * Math.pow(1 + r, n) + fv) / ((1 + r * (t ? 1 : 0)) * H.fGrow(r, n));
}
function interest(r, k, n, pv, fv, t) {
var v = after(r, k - 1, pays(r, n, pv, fv, t), pv, t);
return t ? k <= 1 ? 0 : v * r / (1 + r) : v * r;
}
function due(fn) {
return [4, 6, function(A) {
return H.fFigs(A, function(r, k, n, pv, fv, all) {
var t = all[5] || 0;
return k < 1 || k > n || r <= -1 ? fE("#NUM!") : fn(interest(r, k, n, pv, fv, t), pays(r, n, pv, fv, t));
});
}, "one"];
}
L.IPMT = due(function(i) {
return i;
});
L.PPMT = due(function(i, p) {
return p - i;
});
function sums(fn) {
return f(6, 6, function(r, n, pv, a, b, t) {
n = Math.trunc(n);
a = Math.trunc(a);
b = Math.trunc(b);
if (r <= 0 || n <= 0 || pv <= 0 || a < 1 || b < 1 || a > b || b > n || t !== 0 && t !== 1) return fE("#NUM!");
var p = pays(r, n, pv, 0, t), v = after(r, a - 1, p, pv, t), s = 0, k;
for (k = a; k <= b; k++) {
s += t ? k === 1 ? 0 : v * r / (1 + r) : v * r;
v = t ? (v - p) * (1 + r) : v * (1 + r) - p;
}
return fn(s, p * (b - a + 1));
});
}
L.CUMIPMT = sums(function(i) {
return i;
});
L.CUMPRINC = sums(function(i, all) {
return all - i;
});
L.SLN = f(3, 3, function(c, s, n) {
return n ? (c - s) / n : fE("#DIV/0!");
});
L.SYD = f(4, 4, function(c, s, n, k) {
return n <= 0 || s < 0 || k < 1 || k > n ? fE("#NUM!") : (c - s) * (n - k + 1) * 2 / (n * (n + 1));
});
L.DB = [4, 5, function(A) {
return H.fFigs(A, function(c, s, n, k, m, all) {
if (all.length < 5 || !given(A, 4)) m = 12;
n = Math.trunc(n);
k = Math.trunc(k);
m = Math.trunc(m);
if (c < 0 || s < 0 || n <= 0 || k < 1 || m < 1 || m > 12 || k > (m < 12 ? n + 1 : n)) return fE("#NUM!");
if (!c) return 0;
var r = H.fRound(1 - Math.pow(s / c, 1 / n), 3), one = c * r * m / 12, left = c - one;
if (k === 1) return one;
left *= Math.pow(1 - r, Math.max(0, k - 2));
return k === n + 1 ? left * r * (12 - m) / 12 : left * r;
});
}, "one"];
function share2(c, s, n, k, x) {
var r = x / n, was = r >= 1 ? k <= 1 ? c : 0 : c * Math.pow(1 - r, k - 1), now = r >= 1 ? 0 : c * Math.pow(1 - r, k);
return Math.max(0, was - Math.max(now, s));
}
L.DDB = [4, 5, function(A) {
return H.fFigs(A, function(c, s, n, k, x) {
if (!given(A, 4)) x = 2;
return c < 0 || s < 0 || n <= 0 || k <= 0 || k > n || x <= 0 ? fE("#NUM!") : share2(c, s, n, k, x);
});
}, "one"];
L.VDB = [5, 7, function(A) {
var stay = given(A, 6) ? fBool(A[6]) : false;
if (isE(stay)) return stay;
return H.fFigs(A.slice(0, 6), function(c, s, n, a, b, all) {
var x = given(A, 5) ? all[5] : 2, left = c, sum = 0, i, d, even, turned = false;
if (c < 0 || s < 0 || n <= 0 || a < 0 || b < a || b > n || x < 0) return fE("#NUM!");
if (b > 2e5) return fE("#NUM!");
for (i = 1; i - 1 < b; i++) {
d = Math.max(0, Math.min(left * Math.min(1, x / n), left - s));
even = Math.max(0, (left - s) / (n - i + 1));
if (!stay && (turned || even > d)) {
turned = true;
d = Math.min(even, Math.max(0, left - s));
}
left -= d;
sum += d * Math.max(0, Math.min(b, i) - Math.max(a, i - 1));
}
return sum;
});
}, "one"];
L.EFFECT = f(2, 2, function(r, n) {
n = Math.trunc(n);
return r <= 0 || n < 1 ? fE("#NUM!") : Math.expm1(n * Math.log1p(r / n));
});
L.NOMINAL = f(2, 2, function(r, n) {
n = Math.trunc(n);
return r <= 0 || n < 1 ? fE("#NUM!") : n * Math.expm1(Math.log1p(r) / n);
});
L.RRI = f(3, 3, function(n, a, b) {
var q = Math.pow(b / a, 1 / n) - 1;
return n <= 0 || !a || !isFinite(q) ? fE("#NUM!") : q;
}, "RRI");
L.PDURATION = f(3, 3, function(r, a, b) {
return r <= 0 || a <= 0 || b <= 0 ? fE("#NUM!") : (Math.log(b) - Math.log(a)) / Math.log1p(r);
}, "PDURATION");
function dated(a, b) {
if (isE(a)) return a;
if (isE(b)) return b;
var x = isR(a) ? line(a.g) : [a], y = isR(b) ? line((H.fDays(b) || b).g) : [b], l = [], i, v, d, first;
if (x.length !== y.length) return fE("#NUM!");
H.looked(x.length * 2);
for (i = 0; i < x.length; i++) {
v = x[i];
d = y[i];
if (v === null && d === null) continue;
if (isE(v)) return v;
if (isE(d)) return d;
if (v === null || d === null || H.isB(v) || H.isB(d)) return fE("#VALUE!");
v = isR(a) && typeof v === "string" ? H.fFig(a, v) : fNum(v);
if (v === void 0) return fE("#VALUE!");
d = fNum(d);
if (isE(v)) return v;
if (isE(d)) return d;
d = Math.floor(d);
if (d < 0) return fE("#VALUE!");
if (first === void 0) first = d;
if (d < first) return fE("#NUM!");
l.push([v, d - first]);
}
return l;
}
function worth(l, r) {
var s = 0, g = Math.log1p(r);
l.forEach(function(p) {
s += p[0] * Math.exp(-p[1] / 365 * g);
});
return s;
}
L.XNPV = [3, 3, function(A) {
var r = fNum(fOne(A[0])), l = dated(A[1], A[2]);
return isE(r) ? r : isE(l) ? l : r <= -1 || !l.length ? fE("#NUM!") : worth(l, r);
}, "raw", null, [0, 1, 1]];
L.XIRR = [2, 3, function(A) {
var l = dated(A[0], A[1]), g = given(A, 2) ? fNum(fOne(A[2])) : 0.1, r, a, b, m, i, fa;
if (isE(l)) return l;
if (isE(g)) return g;
if (g <= -1 || !l.some(function(p) {
return p[0] > 0;
}) || !l.some(function(p) {
return p[0] < 0;
})) return fE("#NUM!");
r = H.fSolve(function(r2) {
return worth(l, r2);
}, g);
if (!isE(r) && Math.abs(worth(l, r)) < 1e-6 * l.reduce(function(s, p) {
return s + Math.abs(p[0]);
}, 0)) return r;
for (a = -0.99, b = -0.9, fa = worth(l, a); b < 1e6; a = b, fa = worth(l, a), b = b < 1 ? b + 0.1 : b * 2) if (fa * worth(l, b) <= 0) {
for (i = 0; i < 100; i++) {
m = (a + b) / 2;
if (fa * worth(l, m) <= 0) b = m;
else {
a = m;
fa = worth(l, a);
}
}
return (a + b) / 2;
}
return fE("#NUM!");
}, "raw", null, [1, 1]];
L.MIRR = [3, 3, function(A) {
var x = H.fNums([A[0]]), r = fNum(fOne(A[1])), q = fNum(fOne(A[2])), e = bad([x, r, q]), n, up = 0, down = 0;
if (e) return e;
n = x.length;
if (r <= -1 || q <= -1) return fE("#NUM!");
x.forEach(function(v, i) {
if (v > 0) up += v * Math.pow(1 + q, n - 1 - i);
else down += v / Math.pow(1 + r, i);
});
return !up || !down ? fE("#DIV/0!") : Math.pow(-up / down, 1 / (n - 1)) - 1;
}, "raw", null, [1]];
L.FVSCHEDULE = [2, 2, function(A) {
var p = fNum(fOne(A[0])), e = null;
if (isE(p)) return p;
if (isE(A[1])) return A[1];
H.fEach(A[1], function(x, inR) {
if (e || x === null) return;
if (isE(x)) {
e = x;
return;
}
if (H.isB(x) || inR && typeof x !== "number") {
e = fE("#VALUE!");
return;
}
x = fNum(x);
if (isE(x)) e = x;
else p *= 1 + x;
});
return e || p;
}, "raw", null, [0, 1]];
function parts32(way) {
return f(2, 2, function(x, n) {
n = Math.trunc(n);
if (n < 0) return fE("#NUM!");
if (!n) return fE("#DIV/0!");
var w = Math.trunc(x), k = Math.pow(10, Math.ceil(Math.log10(n) - 1e-12)) / n;
return H.fTidy(w + (way ? (x - w) * k : (x - w) / k));
});
}
L.DOLLARDE = parts32(true);
L.DOLLARFR = parts32(false);
L.RAND = [0, 0, function(A, ev, T) {
return T.die();
}, "lazy"];
L.RANDBETWEEN = [2, 2, function(A, ev, T) {
var a = fNum(fOne(ev(A[0]))), b = fNum(fOne(ev(A[1])));
if (isE(a)) return a;
if (isE(b)) return b;
a = Math.ceil(a);
b = Math.floor(b);
return a > b ? fE("#NUM!") : a + Math.min(b - a, Math.floor(T.die() * (b - a + 1)));
}, "lazy"];
L.SUMSQ = whole(function(x) {
return x.reduce(function(s, v) {
return s + v * v;
}, 0);
}, 0, "");
function squares(k) {
return [2, 2, function(A) {
var q = pairs(A[0], A[1]);
return isE(q) ? q : q.sq[k];
}, "raw", null, 1];
}
L.SUMXMY2 = squares(0);
L.SUMX2MY2 = squares(1);
L.SUMX2PY2 = squares(2);
L.SERIESSUM = [4, 4, function(A) {
var x = fNum(fOne(A[0])), n = fNum(fOne(A[1])), m = fNum(fOne(A[2])), e = bad([x, n, m]) || (isE(A[3]) ? A[3] : null), s = 0, i = 0;
if (e) return e;
H.fEach(A[3] && A[3].core ? { g: A[3].g } : A[3], function(c, inR) {
if (e) return;
if (isE(c)) e = c;
else if (H.isB(c) || inR && c !== null && typeof c !== "number") e = fE("#VALUE!");
else {
c = fNum(c);
if (isE(c)) {
e = c;
return;
}
if (c) s += c * Math.pow(x, n + i * m);
i++;
}
});
return e || (isFinite(s) ? s : fE("#NUM!"));
}, "raw", null, [0, 0, 0, 1]];
L.QUOTIENT = f(2, 2, function(a, b) {
return b ? Math.trunc(a / b) : fE("#DIV/0!");
});
function common(a, b) {
while (b) {
var c = a % b;
a = b;
b = c;
}
return a;
}
function wholes(fn) {
return [1, 99, function(A) {
var x = H.fNums(A), i, r;
if (isE(x)) return x;
if (!x.length) return A.some(function(v) {
return v === null || isR(v) && (H.fHigh(v) * H.fWide(v) > (v.core || v.g).length * ((v.core || v.g)[0] || []).length || (v.core || v.g).some(function(r2) {
return r2.some(function(y) {
return y === null;
});
}));
}) ? 0 : fE("#VALUE!");
for (i = 0; i < x.length; i++) {
x[i] = Math.floor(x[i]);
if (x[i] < 0 || x[i] >= 9007199254740992) return fE("#NUM!");
}
r = x.reduce(fn);
return r >= 9007199254740992 ? fE("#NUM!") : r;
}, null, null, 1];
}
L.GCD = wholes(common);
L.LCM = wholes(function(a, b) {
return a && b ? a / common(a, b) * b : 0;
});
function ways(n, k) {
var r = 1, i;
k = Math.min(k, n - k);
for (i = 1; i <= k && isFinite(r); i++) r = r * (n - k + i) / i;
return isFinite(r) ? Math.round(r) : fE("#NUM!");
}
L.FACT = f(1, 1, function(n) {
var r = 1, i;
n = Math.trunc(n);
if (n < 0 || n > 170) return fE("#NUM!");
for (i = 2; i <= n; i++) r *= i;
return r;
});
L.COMBIN = f(2, 2, function(n, k) {
n = Math.trunc(n);
k = Math.trunc(k);
return n < 0 || k < 0 || n < k ? fE("#NUM!") : ways(n, k);
});
L.COMBINA = f(2, 2, function(n, k) {
n = Math.trunc(n);
k = Math.trunc(k);
return n < 0 || k < 0 || n < k ? fE("#NUM!") : !k ? 1 : ways(n + k - 1, k);
}, "COMBINA");
L.PERMUT = f(2, 2, function(n, k) {
var r = 1, i;
n = Math.trunc(n);
k = Math.trunc(k);
if (n <= 0 || k < 0 || n < k) return fE("#NUM!");
for (i = 0; i < k && isFinite(r); i++) r *= n - i;
return isFinite(r) ? r : fE("#NUM!");
});
function step(up) {
return [1, 3, function(A) {
return H.fFigs(A, function(x, s, m) {
s = given(A, 1) ? Math.abs(s) : 1;
return !s ? 0 : H.fStep(x, s, x < 0 && m ? !up : up);
});
}, "one", XL + (up ? "CEILING" : "FLOOR") + ".MATH"];
}
L["CEILING.MATH"] = step(true);
L["FLOOR.MATH"] = step(false);
var SIGNS = [["M", 1e3, 0], ["IM", 999, 4], ["VM", 995, 3], ["XM", 990, 2], ["LM", 950, 1], ["CM", 900, 0], ["D", 500, 0], ["ID", 499, 4], ["VD", 495, 3], ["XD", 490, 2], ["LD", 450, 1], ["CD", 400, 0], ["C", 100, 0], ["IC", 99, 2], ["VC", 95, 1], ["XC", 90, 0], ["L", 50, 0], ["IL", 49, 2], ["VL", 45, 1], ["XL", 40, 0], ["X", 10, 0], ["IX", 9, 0], ["V", 5, 0], ["IV", 4, 0], ["I", 1, 0]];
L.ROMAN = [1, 2, function(A) {
var n = fInt(A[0]), k = given(A, 1) ? H.isB(A[1]) ? fBool(A[1]) ? 0 : 4 : fInt(A[1]) : 0, t = "";
if (isE(n)) return n;
if (isE(k)) return k;
if (n < 0 || n > 3999 || k < 0 || k > 4) return fE("#VALUE!");
SIGNS.forEach(function(q) {
while (q[2] <= k && n >= q[1]) {
t += q[0];
n -= q[1];
}
});
return t;
}, "one"];
L.ARABIC = [1, 1, function(A) {
var t = A[0], V = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1e3 }, s = 0, top = 0, i, v, neg;
if (t === null) return 0;
if (typeof t !== "string") return fE("#VALUE!");
t = t.trim().toUpperCase();
neg = t.charAt(0) === "-";
if (neg) t = t.slice(1);
if (t.length > 255 || neg && !t) return fE("#VALUE!");
for (i = t.length - 1; i >= 0; i--) {
v = V[t.charAt(i)];
if (!v) return fE("#VALUE!");
if (v < top) s -= v;
else {
s += v;
top = v;
}
}
return neg ? -s : s;
}, "one", XL + "ARABIC"];
L.BASE = [2, 3, function(A) {
var n = fNum(A[0]), r = fInt(A[1]), k = given(A, 2) ? fInt(A[2]) : 0, e = bad([n, r, k]);
if (e) return e;
n = Math.floor(n);
return n < 0 || n >= 9007199254740992 || r < 2 || r > 36 || k < 0 || k > 255 ? fE("#NUM!") : n.toString(r).toUpperCase().padStart(k, "0");
}, "one", XL + "BASE"];
L.DECIMAL = [2, 2, function(A) {
var t = fStr(A[0]).trim().toLowerCase(), r = fInt(A[1]), s = 0, i, v;
if (isE(r)) return r;
if (t.length > 255) return fE("#VALUE!");
if (r < 2 || r > 36) return fE("#NUM!");
for (i = 0; i < t.length; i++) {
v = "0123456789abcdefghijklmnopqrstuvwxyz".indexOf(t.charAt(i));
if (v < 0 || v >= r) return fE("#NUM!");
s = s * r + v;
}
return s;
}, "one", XL + "DECIMAL"];
L.SIN = f(1, 1, Math.sin);
L.COS = f(1, 1, Math.cos);
L.TAN = f(1, 1, Math.tan);
L.ATAN = f(1, 1, Math.atan);
L.SINH = f(1, 1, Math.sinh);
L.COSH = f(1, 1, Math.cosh);
L.TANH = f(1, 1, Math.tanh);
L.ASIN = f(1, 1, function(x) {
return Math.abs(x) > 1 ? fE("#NUM!") : Math.asin(x);
});
L.ACOS = f(1, 1, function(x) {
return Math.abs(x) > 1 ? fE("#NUM!") : Math.acos(x);
});
L.ATAN2 = f(2, 2, function(x, y) {
return !x && !y ? fE("#DIV/0!") : Math.atan2(y, x);
});
L.RADIANS = f(1, 1, function(x) {
return x * Math.PI / 180;
});
L.DEGREES = f(1, 1, function(x) {
return x * 180 / Math.PI;
});
L.SQRTPI = f(1, 1, function(x) {
return x < 0 ? fE("#NUM!") : Math.sqrt(x * Math.PI);
});
var KINDS = "AVERAGE COUNT COUNTA MAX MIN PRODUCT STDEV.S STDEV.P SUM VAR.S VAR.P MEDIAN MODE.SNGL LARGE SMALL PERCENTILE.INC QUARTILE.INC PERCENTILE.EXC QUARTILE.EXC".split(" ");
L.AGGREGATE = [3, 99, function(A, ev, T) {
var k = fInt(fOne(ev(A[0]))), o = A[1].k === "nil" ? 0 : fInt(fOne(ev(A[1]))), l = [], i, v, n, rule;
if (isE(k)) return k;
if (isE(o)) return o;
if (k < 1 || k > 19 || o < 0 || o > 7) return fE("#VALUE!");
rule = H.FNS[KINDS[k - 1]][2];
if (k > 13) {
if (A.length !== 4) return fE("#VALUE!");
n = ev(A[3]);
v = T.seen(A[2], o % 2 === 1, o < 4, o % 4 > 1);
if (v === null) {
v = T.many(A[2]);
if (isE(v) && o % 4 < 2) return v;
if (!isR(v)) v = { g: [[v]] };
if (o % 4 > 1) v = { g: (v.core || v.g).map(function(r) {
return r.map(function(x) {
return isE(x) ? null : x;
});
}) };
}
return isE(v) ? v : rule([v, n]);
}
for (i = 2; i < A.length; i++) {
v = T.seen(A[i], o % 2 === 1, o < 4, o % 4 > 1);
if (v === null) return fE("#VALUE!");
if (isE(v)) return v;
l.push(v);
}
return rule(l, ev);
}, "lazy", XL + "AGGREGATE"];
var IN = 0.0254, LB = 453.59237, GAL = 0.003785411784, FT = 0.3048, YEAR = 31557600, LY = 299792458 * YEAR, LBF = LB / 1e3 * 9.80665, UNITS = null, TEN = { Y: 1e24, Z: 1e21, E: 1e18, P: 1e15, T: 1e12, G: 1e9, M: 1e6, k: 1e3, h: 100, da: 10, e: 10, d: 0.1, c: 0.01, m: 1e-3, u: 1e-6, n: 1e-9, p: 1e-12, f: 1e-15, a: 1e-18, z: 1e-21, y: 1e-24 }, TWO = { ki: 1, Mi: 2, Gi: 3, Ti: 4, Pi: 5, Ei: 6, Zi: 7, Yi: 8 };
function units() {
var U = {}, put = function(g, l) {
l.forEach(function(q) {
q[0].split(" ").forEach(function(n) {
U[n] = { g, v: q[1], p: q[2] || 0, k: q[3] || 1 };
});
});
}, PT = IN / 72, PICA = IN / 6, cube = function(n, v, m) {
return [n + "3 " + n + "^3", v * v * v, m, 3];
}, square = function(n, v, m) {
return [n + "2 " + n + "^2", v * v, m, 2];
};
put("mass", [["g", 1, 1], ["sg", LB * 9.80665 / FT], ["lbm", LB], ["u", 16605390666e-34, 1], ["ozm", LB / 16], ["grain", LB / 7e3], ["cwt shweight", LB * 100], ["uk_cwt lcwt hweight", LB * 112], ["stone", LB * 14], ["ton", LB * 2e3], ["uk_ton LTON brton", LB * 2240]]);
put("length", [["m", 1, 1], ["mi", 1609.344], ["Nmi", 1852], ["in", IN], ["ft", FT], ["yd", 0.9144], ["ang", 1e-10, 1], ["ell", 45 * IN], ["ly", LY, 1], ["parsec pc", 149597870691 / Math.tan(Math.PI / 648e3), 1], ["Picapt Pica picapt", PT], ["pica", PICA], ["survey_mi", 6336e3 / 3937]]);
put("time", [["sec s", 1, 1], ["yr", YEAR], ["day d", 86400], ["hr", 3600], ["mn min", 60]]);
put("pressure", [["Pa p", 1, 1], ["atm at", 101325, 1], ["mmHg", 133.322387415, 1], ["psi", LBF / (IN * IN)], ["Torr", 101325 / 760]]);
put("force", [["N", 1, 1], ["dyn dy", 1e-5, 1], ["lbf", LBF], ["pond", 980665e-8, 1]]);
put("energy", [["J", 1, 1], ["e", 1e-7, 1], ["c", 4.184, 1], ["cal", 4.1868, 1], ["eV ev", 1602176634e-28, 1], ["HPh hh", 550 * FT * LBF * 3600], ["Wh wh", 3600, 1], ["flb", FT * LBF], ["BTU btu", 1055.05585262]]);
put("power", [["W w", 1, 1], ["HP h", 550 * FT * LBF], ["PS", 735.49875]]);
put("magnet", [["T", 1, 1], ["ga", 1e-4, 1]]);
put("heat", [["K kel", 1, 1], ["C cel", 1], ["F fah", 5 / 9], ["Rank", 5 / 9], ["Reau", 1.25]]);
put("volume", [
["l L lt", 1e-3, 1],
["tsp", GAL / 768],
["tspm", 5e-6],
["tbs", GAL / 256],
["oz", GAL / 128],
["cup", GAL / 16],
["pt us_pt", GAL / 8],
["uk_pt", 454609e-8 / 8],
["qt", GAL / 4],
["uk_qt", 454609e-8 / 4],
["gal", GAL],
["uk_gal", 454609e-8],
["barrel", GAL * 42],
["bushel", 2150.42 * IN * IN * IN],
["GRT regton", 100 * FT * FT * FT],
["MTON", 40 * FT * FT * FT],
cube("m", 1, 1),
cube("ang", 1e-10, 1),
cube("ft", FT),
cube("in", IN),
cube("ly", LY, 1),
cube("mi", 1609.344),
cube("yd", 0.9144),
cube("Nmi", 1852),
cube("Picapt", PT),
cube("Pica", PT),
cube("picapt", PT),
cube("pica", PICA)
]);
put("area", [["uk_acre", 4046.8564224], ["us_acre", 43560 * Math.pow(1200 / 3937, 2)], ["ar", 100, 1], ["ha", 1e4], ["Morgen", 2500], square("m", 1, 1), square("ang", 1e-10, 1), square("ft", FT), square("in", IN), square("ly", LY, 1), square("mi", 1609.344), square("yd", 0.9144), square("Nmi", 1852), square("Picapt", PT), square("Pica", PT), square("picapt", PT), square("pica", PICA)]);
put("bits", [["bit", 1, 2], ["byte", 8, 2]]);
put("speed", [["m/s m/sec", 1, 1], ["admkn", 6080 * FT / 3600], ["kn", 1852 / 3600], ["m/h m/hr", 1 / 3600, 1], ["mph", 0.44704]]);
return U;
}
function unit(n) {
if (!UNITS) UNITS = units();
var own = function(o, k) {
return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : void 0;
}, q = own(UNITS, n), i, p;
if (q) return { g: q.g, v: q.v, n };
for (i = 2; i > 0; i--) {
q = own(UNITS, n.slice(i));
if (!q || !q.p) continue;
p = own(TEN, n.slice(0, i));
if (p === void 0 && q.p === 2 && own(TWO, n.slice(0, i))) p = Math.pow(1024, TWO[n.slice(0, i)]);
if (p !== void 0) return { g: q.g, v: q.v * Math.pow(p, q.k), n: n.slice(i) };
}
return null;
}
var FROM = { C: 273.15, cel: 273.15, F: 459.67 * 5 / 9, fah: 459.67 * 5 / 9, Reau: 273.15 };
L.CONVERT = [3, 3, function(A) {
var x = fNum(A[0]), a = unit(fStr(A[1])), b = unit(fStr(A[2])), y;
if (isE(x)) return x;
if (!a || !b || a.g !== b.g) return fE("#N/A");
if (a.g !== "heat") return H.fTidy(x * a.v / b.v);
if (a.n === b.n && a.v === b.v) return x;
y = (x * a.v + (FROM[a.n] || 0) - (FROM[b.n] || 0)) / b.v;
return H.fTidy(+y.toFixed(10));
}, "one"];
L.CONCATENATE = [1, 99, function(A) {
return A.map(fStr).join("");
}, "one"];
function written(x, d, sep) {
d = Math.max(-15, Math.min(127, d));
if (d < 0) x = H.fRound(x, d);
var n = Math.max(0, Math.min(15, d));
return H.fText(x, (sep ? "#,##0" : "0") + (n ? "." + "0".repeat(n) : "")) + "0".repeat(Math.max(0, d - 15));
}
L.FIXED = [1, 3, function(A) {
var x = fNum(A[0]), d = given(A, 1) ? fInt(A[1]) : 2, plain = given(A, 2) ? fBool(A[2]) : false;
return bad([x, d, plain]) || (d > 127 ? fE("#VALUE!") : written(x, d, !plain));
}, "one"];
L.DOLLAR = [1, 2, function(A) {
var x = fNum(A[0]), d = given(A, 1) ? fInt(A[1]) : 2, t;
if (isE(x)) return x;
if (isE(d)) return d;
if (d > 127) return fE("#VALUE!");
t = written(Math.abs(x), d, true);
return x < 0 && /[1-9]/.test(t) ? "($" + t + ")" : "$" + t;
}, "one"];
function firstOf(v) {
return isR(v) ? v.g[0][0] : v;
}
L.T = [1, 1, function(A) {
var x = firstOf(A[0]);
return isE(x) || typeof x === "string" ? x : "";
}, "raw"];
L.N = [1, 1, function(A) {
var x = firstOf(A[0]), d;
if (isE(x) || typeof x === "number") return x;
if (H.isB(x)) return fBool(x) ? 1 : 0;
d = isR(A[0]) && x !== null ? H.fFig(A[0], x) : void 0;
if (d === void 0 && isR(A[0]) && x !== null) d = H.fCellDay(A[0], x);
return d === void 0 ? 0 : d;
}, "raw", null, [1]];
L.UNICHAR = f(1, 1, function(n) {
n = Math.trunc(n);
return n < 1 || n > 1114111 ? fE("#VALUE!") : n >= 55296 && n <= 57343 ? fE("#N/A") : String.fromCodePoint(n);
}, "UNICHAR");
L.UNICODE = [1, 1, function(A) {
var t = fStr(A[0]), c = t ? t.codePointAt(0) : 0;
return !t || c >= 55296 && c <= 57343 ? fE("#VALUE!") : c;
}, "one", XL + "UNICODE"];
function asText(x, strict) {
return isE(x) ? x.e : strict && typeof x === "string" ? '"' + x.replace(/"/g, '""') + '"' : fStr(x);
}
function way01(A, i) {
var k = given(A, i) ? fInt(fOne(A[i])) : 0;
return isE(k) || k === 0 || k === 1 ? k : fE("#VALUE!");
}
L.VALUETOTEXT = [1, 2, function(A) {
var k = way01(A, 1), x = A[0];
if (isE(k)) return k;
if (isR(x) && x.g.length * x.g[0].length > 1) return fOne(x);
return asText(firstOf(x), k === 1);
}, "raw", XL + "VALUETOTEXT"];
L.ARRAYTOTEXT = [1, 2, function(A) {
var k = way01(A, 1), g = isR(A[0]) ? A[0].g : [[A[0]]];
if (isE(k)) return k;
g = g.map(function(r) {
return r.map(function(x) {
return asText(x, k === 1);
});
});
return k ? "{" + g.map(function(r) {
return r.join(",");
}).join(";") + "}" : g.map(function(r) {
return r.join(", ");
}).join(", ");
}, "raw", XL + "ARRAYTOTEXT", [1]];
L.ENCODEURL = [1, 1, function(A) {
try {
return encodeURIComponent(fStr(A[0])).replace(/[!'()*]/g, function(c) {
return "%" + c.charCodeAt(0).toString(16).toUpperCase();
});
} catch (e) {
return fE("#VALUE!");
}
}, "one", XL + "ENCODEURL"];
var SEEN = {}, SEEN_N = 0, MOST = 2e3;
function low(c) {
return c.toLowerCase();
}
function lettered(t) {
return function(c) {
return t.indexOf(c) >= 0;
};
}
var KINDS1 = { d: function(c) {
return c >= "0" && c <= "9";
}, w: function(c) {
return /^[A-Za-z0-9_]$/.test(c);
}, s: lettered(" 	\n\r\f\v"), h: lettered(" 	\xA0"), R: lettered("\n\r"), v: lettered("\n\r\f\v") };
var POSIX = { alpha: /^[A-Za-z]$/, digit: /^[0-9]$/, alnum: /^[A-Za-z0-9]$/, upper: /^[A-Z]$/, lower: /^[a-z]$/, space: /^[ \t\n\r\f\v]$/, punct: /^[!-\/:-@[-`{-~]$/, xdigit: /^[A-Fa-f0-9]$/, word: /^\w$/, blank: /^[ \t]$/ };
function pattern(src, alike) {
var key = (alike ? "i" : "c") + src, had = SEEN[key], S = Array.from(src), i = 0, n = 0, names2 = {}, P = [], loops = 0, multi = false, dots = false, m;
if (had) return had;
if (++SEEN_N > 200) {
SEEN = {};
SEEN_N = 1;
}
function no(w) {
throw { w };
}
function eat(t) {
if (S[i] === t) {
i++;
return true;
}
return false;
}
function num() {
var t = "";
while (i < S.length && /\d/.test(S[i]) && t.length < 6) t += S[i++];
return t ? +t : null;
}
function slash(inside) {
var c = S[i++], t, neg, re, q;
if (c === void 0) no("patread");
if (/[dws]/.test(c) || /[hvR]/.test(c)) return { ok: KINDS1[c] };
if (/[DWSHV]/.test(c)) {
q = KINDS1[low(c)];
return { ok: function(x) {
return !q(x);
} };
}
if (c === "b" && !inside) return { at: "b" };
if (c === "B" && !inside) return { at: "B" };
if (/[AzZG]/.test(c) && !inside) return { at: c === "A" || c === "G" ? "^" : c === "z" ? "z" : "$" };
if (c === "p" || c === "P") {
neg = c === "P";
t = "";
if (eat("{")) {
if (eat("^")) neg = !neg;
while (i < S.length && S[i] !== "}") t += S[i++];
if (!eat("}")) no("patread");
} else t = S[i++] || "";
try {
re = new RegExp("^\\p{" + t + "}$", "u");
} catch (e) {
no("patread");
}
return { ok: function(x) {
return re.test(x) !== neg;
} };
}
if (/[1-9]/.test(c) || c === "g" || c === "k" || c === "K" || c === "X" || c === "C" || c === "N") no("pat");
if (c === "x") {
t = "";
if (eat("{")) {
while (i < S.length && S[i] !== "}") t += S[i++];
if (!eat("}")) no("patread");
} else while (t.length < 2 && /[0-9a-f]/i.test(S[i] || "")) t += S[i++];
if (!/^[0-9a-f]{0,6}$/i.test(t) || parseInt(t || "0", 16) > 1114111) no("patread");
return { c: String.fromCodePoint(parseInt(t || "0", 16)) };
}
if (c === "Q" || c === "E" || /[A-Za-z]/.test(c) && !/[tnrfae0]/.test(c)) no("patread");
return { c: { t: "	", n: "\n", r: "\r", f: "\f", a: "\x07", e: "\x1B", "0": "\0", b: "\b" }[c] || c };
}
function set() {
var neg = eat("^"), l = [], a, b, q, t, first = true;
for (; ; ) {
if (i >= S.length) no("patread");
if (S[i] === "]" && !first) {
i++;
break;
}
first = false;
if (S[i] === "[" && S[i + 1] === ":") {
t = "";
q = i + 2;
while (q < S.length && S[q] !== ":") t += S[q++];
if (S[q + 1] === "]") {
b = t.charAt(0) === "^";
a = POSIX[b ? t.slice(1) : t];
if (!a) no("patread");
(function(re, not) {
l.push(function(x) {
return re.test(x) !== not;
});
})(a, b);
i = q + 2;
continue;
}
}
a = one();
if (a.ok) {
l.push(a.ok);
continue;
}
a = a.c;
if (S[i] === "-" && S[i + 1] !== "]" && i + 1 < S.length) {
q = i;
i++;
b = one();
if (b.ok) {
i = q;
l.push(is(a));
continue;
}
(function(x, y) {
if (x > y) no("patread");
l.push(function(c) {
var z = c.codePointAt(0);
return z >= x && z <= y;
});
})(a.codePointAt(0), b.c.codePointAt(0));
} else l.push(is(a));
}
function one() {
var c = S[i++];
return c === "\\" ? slash(true) : { c };
}
function is(x) {
return function(c) {
return c === x;
};
}
return function(c) {
var hit = l.some(function(t2) {
return t2(c) || alike && (t2(low(c)) || t2(c.toUpperCase()));
});
return hit !== neg;
};
}
function atom() {
var c = S[i++], k, q, a;
if (c === "(") {
k = -1;
if (eat("?")) {
if (eat(":")) k = -1;
else if (S[i] === "P" && S[i + 1] === "<" || S[i] === "<" && !/[=!]/.test(S[i + 1] || "") || S[i] === "'") {
q = "";
if (S[i] === "P") i++;
a = S[i++] === "'" ? "'" : ">";
while (i < S.length && S[i] !== a) q += S[i++];
if (!eat(a) || !/^[A-Za-z_]\w*$/.test(q)) no("patread");
k = ++n;
names2["~" + q] = k;
} else if (/[a-zA-Z^-]/.test(S[i] || "") && !/[PRC&]/.test(S[i])) no("patread");
else no("pat");
} else if (S[i] === "*") no("pat");
else k = ++n;
a = any();
if (!eat(")")) no("patread");
return k < 0 ? a : { k: "keep", i: k, a };
}
if (c === "[") return { k: "is", ok: set() };
if (c === ".") return { k: "is", ok: dots ? function() {
return true;
} : function(x) {
return x !== "\n";
} };
if (c === "^") return { k: "at", w: multi ? "m^" : "^" };
if (c === "$") return { k: "at", w: multi ? "m$" : "$" };
if (c === "\\") {
a = slash(false);
if (a.at) return { k: "at", w: a.at };
if (a.ok) return { k: "is", ok: a.ok };
c = a.c;
} else if (c === "*" || c === "+" || c === "?") no("patread");
return { k: "is", ok: alike ? function(x) {
return low(x) === low(c);
} : function(x) {
return x === c;
} };
}
function piece() {
var a = atom(), lo, hi, back2, c = S[i];
if (c === "*") {
lo = 0;
hi = -1;
} else if (c === "+") {
lo = 1;
hi = -1;
} else if (c === "?") {
lo = 0;
hi = 1;
} else if (c === "{") {
back2 = i++;
lo = num();
hi = lo;
if (eat(",")) hi = S[i] === "}" ? -1 : num();
if (lo === null || hi === null || S[i] !== "}") {
i = back2;
return a;
}
if (lo > 1e3 || hi > 1e3 || hi >= 0 && hi < lo) no("patlong");
} else return a;
i++;
if (S[i] === "+") no("pat");
back2 = eat("?");
if (/[*+?]/.test(S[i] || "")) no("patread");
return { k: "times", a, lo, hi, few: back2 };
}
function run() {
var l = [];
while (i < S.length && S[i] !== "|" && S[i] !== ")") l.push(piece());
return { k: "run", l };
}
function any() {
var l = [run()];
while (eat("|")) l.push(run());
return l.length > 1 ? { k: "any", l } : l[0];
}
function put(x) {
if (P.length >= MOST) no("patlong");
P.push(x);
return P.length - 1;
}
function empty(a) {
return a.k === "run" ? a.l.every(empty) : a.k === "any" ? a.l.some(empty) : a.k === "keep" ? empty(a.a) : a.k === "times" ? !a.lo || empty(a.a) : a.k === "at";
}
function lay(a) {
var j, x, y, ends;
if (a.k === "run") a.l.forEach(lay);
else if (a.k === "is" || a.k === "at") put(a);
else if (a.k === "keep") {
put({ k: "keep", i: a.i * 2 });
lay(a.a);
put({ k: "keep", i: a.i * 2 + 1 });
} else if (a.k === "any") {
ends = [];
a.l.forEach(function(b, z) {
var last = z === a.l.length - 1, o = last ? null : put({ k: "or", to: [] });
if (o !== null) P[o].to = [P.length, 0];
lay(b);
if (!last) {
ends.push(put({ k: "go", to: 0 }));
P[o].to[1] = P.length;
}
});
ends.forEach(function(e) {
P[e].to = P.length;
});
} else if (a.k === "times") {
for (j = 0; j < a.lo; j++) lay(a.a);
if (a.hi < 0) {
x = put({ k: "or", to: [] });
y = empty(a.a) ? 2 * n + 2 + loops++ : 0;
if (y) put({ k: "keep", i: y });
lay(a.a);
put(y ? { k: "back", to: x, out: P.length + 1, i: y } : { k: "go", to: x });
P[x].to = a.few ? [P.length, x + 1] : [x + 1, P.length];
} else {
ends = [];
for (j = a.lo; j < a.hi; j++) {
y = put({ k: "or", to: [] });
ends.push(y);
lay(a.a);
}
ends.forEach(function(e) {
P[e].to = a.few ? [P.length, e + 1] : [e + 1, P.length];
});
}
}
}
try {
m = /^\(\?([ims]+)\)/.exec(src);
if (m) {
i = m[0].length;
alike = alike || m[1].indexOf("i") >= 0;
multi = m[1].indexOf("m") >= 0;
dots = m[1].indexOf("s") >= 0;
}
if (S.length > 2e3) no("patlong");
m = any();
if (i < S.length) no("patread");
put({ k: "keep", i: 0 });
lay(m);
put({ k: "keep", i: 1 });
put({ k: "end" });
had = { p: P, n, names: names2 };
} catch (e) {
if (!e || !e.w) throw e;
had = fE("#VALUE!", [e.w]);
}
return SEEN[key] = had;
}
function meet(R, T, from) {
var P = R.p, N = T.length, now = [], next, mark = new Int32Array(P.length).fill(-1), hit = null, at = from, z, q, word = function(k) {
return k >= 0 && k < N && KINDS1.w(T[k]);
};
function add(L2, pc, caps) {
var todo = [[pc, caps]], x, c2, s;
while (todo.length) {
x = todo.pop();
pc = x[0];
c2 = x[1];
if (mark[pc] === at) continue;
mark[pc] = at;
s = P[pc];
if (s.k === "go") todo.push([s.to, c2]);
else if (s.k === "back") todo.push([c2[s.i] === at ? s.out : s.to, c2]);
else if (s.k === "or") {
todo.push([s.to[1], c2]);
todo.push([s.to[0], c2]);
} else if (s.k === "keep") {
c2 = c2.slice();
c2[s.i] = at;
todo.push([pc + 1, c2]);
} else if (s.k === "at") {
if (stands(s.w)) todo.push([pc + 1, c2]);
} else L2.push([pc, c2]);
}
}
function stands(w) {
return w === "^" ? at === 0 : w === "z" ? at === N : w === "$" ? at === N || at === N - 1 && T[at] === "\n" : w === "m^" ? at === 0 || T[at - 1] === "\n" : w === "m$" ? at === N || T[at] === "\n" : word(at - 1) !== word(at) === (w === "b");
}
for (; ; at++) {
if (!hit) add(now, 0, []);
if (!now.length) {
if (hit || at >= N) break;
continue;
}
next = [];
var here = now, c = T[at];
now = [];
at++;
for (z = 0; z < here.length; z++) {
q = P[here[z][0]];
if (q.k === "end") {
hit = here[z][1];
break;
}
if (c !== void 0 && q.ok(c)) add(next, here[z][0] + 1, here[z][1]);
}
at--;
now = next;
if (at >= N) break;
}
return hit;
}
function found(A, casing) {
var t = fStr(A[0]), p = fStr(A[1]), k = given(A, casing) ? fInt(A[casing]) : 0, R;
if (isE(k)) return k;
if (k !== 0 && k !== 1) return fE("#VALUE!");
R = pattern(p, k === 1);
return isE(R) ? R : { R, T: Array.from(t) };
}
function every(q, most) {
var l = [], from = 0, m;
while (from <= q.T.length && l.length < most) {
m = meet(q.R, q.T, from);
if (!m) break;
l.push(m);
from = m[1] > m[0] ? m[1] : m[1] + 1;
}
return l;
}
function cut(q, a, b) {
return a === void 0 || b === void 0 ? "" : q.T.slice(a, b).join("");
}
L.REGEXTEST = [2, 3, function(A) {
var q = found(A, 2);
return isE(q) ? q : !!meet(q.R, q.T, 0);
}, "one", XL + "REGEXTEST"];
L.REGEXEXTRACT = [2, 4, function(A) {
var q = found(A, 3), k = given(A, 2) ? fInt(A[2]) : 0, l, i, out = [];
if (isE(q)) return q;
if (isE(k)) return k;
if (k < 0 || k > 2) return fE("#VALUE!");
l = every(q, k === 1 ? Infinity : 1);
if (!l.length) return fE("#N/A");
if (!k) return cut(q, l[0][0], l[0][1]);
if (k === 1) return { g: l.map(function(m) {
return [cut(q, m[0], m[1])];
}) };
for (i = 1; i <= q.R.n; i++) out.push(cut(q, l[0][i * 2], l[0][i * 2 + 1]));
return out.length ? { g: [out] } : cut(q, l[0][0], l[0][1]);
}, "one", XL + "REGEXEXTRACT"];
L.REGEXREPLACE = [3, 5, function(A) {
var q = found(A, 4), to = fStr(A[2]), k = given(A, 3) ? fInt(A[3]) : 0, l, out = "", last = 0, wrong = null;
if (isE(q)) return q;
if (isE(k)) return k;
l = every(q, k > 0 ? k : Infinity);
if (k) {
k = k > 0 ? l[k - 1] : l[l.length + k];
l = k ? [k] : [];
}
l.forEach(function(m) {
out += cut(q, last, m[0]) + to.replace(/\$(?:\$|(\d{1,2})|\{(\w+)\})/g, function(w, d, name) {
if (w === "$$") return "$";
var i = d !== void 0 ? +d : /^\d+$/.test(name) ? +name : q.R.names["~" + name];
if (i === void 0 || i > q.R.n) {
wrong = fE("#VALUE!", ["patread"]);
return "";
}
return cut(q, m[i * 2], m[i * 2 + 1]);
});
last = m[1];
});
return wrong || (out + cut(q, last, q.T.length)).slice(0, H.limits().long);
}, "one", XL + "REGEXREPLACE"];
L.TRUE = [0, 0, function() {
return true;
}];
L.FALSE = [0, 0, function() {
return false;
}];
function asks(test) {
return [1, 1, function(A) {
return test(fOne(A[0]));
}, "is"];
}
L.ISERR = asks(function(v) {
return isE(v) && v.e !== "#N/A";
});
L.ISLOGICAL = asks(function(v) {
return !isE(v) && H.isB(v);
});
L.ISNONTEXT = asks(function(v) {
return typeof v !== "string";
});
L.ISFORMULA = [1, 1, function(A, ev, T) {
var t = formulaOf(A[0], ev, T);
return t === null ? fE("#VALUE!") : isE(t) ? t : !!t;
}, "lazy", XL + "ISFORMULA"];
L.ISREF = [1, 1, function(A, ev, T) {
var q = named(A[0], ev, T);
return !!q && !isE(q);
}, "lazy"];
function kindOf(v) {
return isE(v) ? 16 : H.isB(v) ? 4 : typeof v === "string" ? 2 : 1;
}
L.TYPE = [1, 1, function(A) {
var v = A[0];
return isR(v) ? v.g.length * v.g[0].length > 1 ? 64 : kindOf(v.g[0][0]) : kindOf(v);
}, "raw"];
var CODES = { "#DIV/0!": 2, "#VALUE!": 3, "#REF!": 4, "#NAME?": 5, "#NUM!": 6, "#N/A": 7, "#SPILL!": 9, "#CALC!": 14 };
L["ERROR.TYPE"] = asks(function(v) {
return isE(v) && CODES[v.e] || fE("#N/A");
});
L.SHEET = [0, 1, function(A, ev, T) {
var l = JSON.parse(T.tabs()), me = l.filter(function(t) {
return t[2];
})[0], q, v;
if (!A.length) return me ? me[1] : 1;
q = named(A[0], ev, T);
if (isE(q)) return q;
if (q) {
v = q.far ? l.filter(function(t) {
return t[3] === q.far.s;
})[0] : me;
return v ? v[1] : q.far ? fE("#REF!") : 1;
}
v = fOne(ev(A[0]));
if (isE(v)) return v;
if (typeof v !== "string") return fE("#REF!");
v = l.filter(function(t) {
return t[0].toLowerCase() === v.trim().toLowerCase();
})[0];
return v ? v[1] : fE("#N/A");
}, "lazy", false];
L.SHEETS = [0, 1, function(A, ev, T) {
if (!A.length) return Math.max(1, JSON.parse(T.tabs()).length);
var q = named(A[0], ev, T);
return !q ? fE("#REF!") : isE(q) ? q : 1;
}, "lazy", false];
L.CELL = [1, 2, function(A, ev, T) {
var k = fOne(ev(A[0])), q, at, l, v;
if (isE(k)) return k;
k = fStr(k).trim().toLowerCase();
q = given(A, 1) ? named(A[1], ev, T) : { far: null, r: T.at()[0], c: T.at()[1] };
if (!q) return fE("#VALUE!");
if (isE(q)) return q;
if (k === "col") return q.c + 1;
if (k === "row") return q.r + 1;
if (k === "address") {
at = H.refSay({ r: q.r, c: q.c, ar: true, ac: true });
if (!q.far) return at;
l = JSON.parse(T.tabs()).filter(function(t) {
return t[3] === q.far.s;
})[0];
return l ? H.sheetSay(l[0]) + "!" + at : fE("#REF!");
}
if (k !== "contents" && k !== "type") return fE("#VALUE!");
v = q.far ? T.far({ k: "far", s: q.far.s, c: "!", w: q.far.w, dyn: q.far.dyn, p: { a: cellsAt(q.r, q.c, 1, 1), b: null } }) : ev(cellsAt(q.r, q.c, 1, 1));
if (isR(v)) v = v.g[0][0];
if (k === "contents") return v;
return v === null ? "b" : typeof v === "string" && H.fCellDay({ cell: 1 }, v) === void 0 ? "l" : "v";
}, "lazy"];
function heading(v) {
return isE(v) ? "\0" : fStr(v).trim().toLowerCase();
}
function listed(A, plain) {
var D = A[0], C = A[2], f2 = A[1], heads, k, rows, out = [], i, wrong = null, name = heading, of = function(v) {
var j = heads.indexOf(name(v));
return v === null || !name(v) ? -1 : j;
};
if (isE(D)) return D;
if (isE(C)) return C;
f2 = fOne(f2);
if (isE(f2)) return f2;
if (!isR(D) || !isR(C) || D.g.length < 1 || C.g.length < 2) return fE("#VALUE!");
heads = D.g[0].map(name);
k = f2 === null ? plain ? -1 : -2 : typeof f2 === "number" ? Math.trunc(f2) - 1 : of(f2);
if (f2 !== null && (k < 0 || k >= heads.length)) k = -2;
if (k === -2) return fE("#VALUE!");
rows = C.g.slice(1).map(function(r) {
var l = [];
r.forEach(function(c, j) {
var at;
if (c === null || c === "") return;
if (isE(c)) {
wrong = wrong || c;
return;
}
at = of(C.g[0][j]);
if (at < 0) {
wrong = wrong || fE("#VALUE!");
return;
}
if (typeof c === "string" && !/^(<=|>=|<>|<|>|=)/.test(c) && !H.tnum(c) && !H.tdate(c) && !/^(TRUE|FALSE)$/i.test(c)) c += "*";
l.push([at, H.fCrit(c)]);
});
return l;
});
if (wrong) return wrong;
H.looked(D.g.length);
for (i = 1; i < D.g.length; i++) if (rows.some(function(l) {
return l.every(function(t) {
return t[1](D.g[i][t[0]]);
});
})) out.push(k < 0 ? 1 : D.g[i][k]);
return { l: out, own: D.own };
}
function overList(fn, plain, day) {
return [3, 3, function(A) {
var q = listed(A, plain);
return isE(q) ? q : fn({ g: q.l.length ? q.l.map(function(v) {
return [v];
}) : [[null]], own: q.own }, q.l);
}, "raw", null, 1, day ? function(A, ev, T) {
var q = named(A[0], ev, T), f2 = fOne(ev(A[1])), h, j, b;
if (!q || isE(q) || isE(f2)) return null;
b = h = T.box(T.real(A[0]));
if (!h) return null;
if (typeof f2 === "number") j = Math.trunc(f2) - 1;
else {
h = ev({ k: "rng", a: T.held(h[0], h[2]), b: T.held(h[0], h[3]) });
j = isR(h) ? h.g[0].map(heading).indexOf(heading(f2)) : -1;
}
return j < 0 || j >= q.w ? null : { k: "rng", a: T.held(b[0] + 1, q.c + j), b: T.held(b[1], q.c + j), loose: 1 };
} : void 0];
}
function by(n) {
return function(v) {
return H.FNS[n][2]([v]);
};
}
L.DSUM = overList(by("SUM"));
L.DCOUNT = overList(by("COUNT"), true);
L.DCOUNTA = overList(by("COUNTA"), true);
L.DAVERAGE = overList(by("AVERAGE"), false, true);
L.DMAX = overList(by("MAX"), false, true);
L.DMIN = overList(by("MIN"), false, true);
L.DGET = overList(function(v, l) {
return !l.length ? fE("#VALUE!") : l.length > 1 ? fE("#NUM!") : l[0];
});
return L;
};
}
var names = { cutMorefns: { laterFunctions } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/morefns.ts", "carried": ["cutMorefns"], "dropped": [], "where": [] });
})();
PORTAL.formula.more(PORTAL.cutMorefns.laterFunctions({web:function(a){return PORTAL.canvas&&PORTAL.canvas.web?PORTAL.canvas.web(a):"";}}));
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
const order = [...list.carried].sort((a, b) => a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0));
hang: for (const name of order) {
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
function fillingFunctions(H) {
var fE = H.fE, isE = H.isE, isR = H.isR, fNum = H.fNum, fStr = H.fStr, fBool = H.fBool, fOne = H.fOne, fInt = H.fInt, f15 = H.fF15, high = H.fHigh, wide = H.fWide, XL = "_xlfn.", END = 1e9, L = {};
function none() {
return fE("#CALC!", ["none"]);
}
function given(A, i) {
return A.length > i && A[i] !== null;
}
function some(v) {
return isR(v) ? v : { g: [[v]] };
}
function whole(A, i, d) {
return given(A, i) ? fInt(fOne(A[i])) : d;
}
function yes(A, i, d) {
return given(A, i) ? fBool(fOne(A[i])) : d;
}
function bad(l) {
for (var i = 0; i < l.length; i++) if (isE(l[i])) return l[i];
return null;
}
function room(h, w) {
if (h * w > H.most) throw { over: 1 };
H.looked(h * w);
}
function line(v) {
var g = v.g;
return g.length === 1 ? g[0].slice() : g[0].length === 1 ? g.map(function(r) {
return r[0];
}) : null;
}
function flat(v, down) {
var out = [], g = v.g, i, j;
if (down) for (j = 0; j < g[0].length; j++) for (i = 0; i < g.length; i++) out.push([g[i][j], i, j]);
else for (i = 0; i < g.length; i++) for (j = 0; j < g[i].length; j++) out.push([g[i][j], i, j]);
return out;
}
function made(T, g, v, at) {
var D = T.days(v), o = { g };
o.wd = D ? function(i, j) {
var p = at(i, j);
return p ? D(p[0], p[1]) : false;
} : function() {
return false;
};
if (v.own) o.own = 1;
return o;
}
function rowsOf(T, v, ix) {
var g = v.g;
return ix.length ? made(T, ix.map(function(i) {
return g[i];
}), v, function(i, j) {
return [ix[i], j];
}) : none();
}
function colsOf(T, v, ix) {
return ix.length ? made(T, v.g.map(function(r) {
return ix.map(function(j) {
return r[j];
});
}), v, function(i, j) {
return [i, ix[j]];
}) : none();
}
function run(n) {
var o = [];
for (var i = 0; i < n; i++) o.push(i);
return o;
}
var WORD = new Intl.Collator("en", { sensitivity: "accent" }).compare;
function rank(v) {
return v === null || v === void 0 ? 5 : isE(v) ? 4 : typeof v === "number" ? 1 : typeof v === "string" ? 2 : H.isB(v) ? 3 : 2;
}
function key(v) {
var k = rank(v), d = k === 2 ? H.fWhen(v) : null;
if (d !== null) {
k = 1;
v = d;
}
return [k, k === 1 ? f15(v) : k === 2 ? v : k === 3 ? fBool(v) ? 1 : 0 : 0];
}
function apart(a, b, down) {
if (a[0] === 5 || b[0] === 5) return a[0] === b[0] ? 0 : a[0] === 5 ? 1 : -1;
var d = a[0] !== b[0] ? a[0] - b[0] : a[0] === 2 ? WORD(a[1], b[1]) : a[1] - b[1];
return down ? -d : d;
}
function inOrder(n, K) {
return run(n).sort(function(a, b) {
for (var i = 0, d; i < K.length; i++) {
d = apart(K[i].k[a], K[i].k[b], K[i].down);
if (d) return d;
}
return a - b;
});
}
function ways(v) {
var l = line(some(v)), i, x, out = [];
if (!l) return fE("#VALUE!");
for (i = 0; i < l.length; i++) {
x = l[i] === null ? 1 : fInt(l[i]);
if (isE(x)) return x;
if (x !== 1 && x !== -1) return fE("#VALUE!");
out.push(x < 0);
}
return out;
}
function sort(A, ev, T) {
var v = some(A[0]), by2 = given(A, 1) ? line(some(A[1])) : [1], way = given(A, 2) ? ways(A[2]) : [false], side = yes(A, 3, false), g = v.g, n, m, K = [], i, c;
if (isE(A[0])) return A[0];
if (!by2) return fE("#VALUE!");
by2 = by2.map(fInt);
c = bad(by2.concat([way, side]));
if (c) return c;
n = side ? g[0].length : g.length;
m = side ? g.length : g[0].length;
if (way.length > 1 && way.length !== by2.length) return fE("#VALUE!");
for (i = 0; i < by2.length; i++) {
c = by2[i] - 1;
if (c < 0 || c >= m) return fE("#VALUE!");
K.push({ k: run(n).map(function(r) {
return key(side ? g[c][r] : g[r][c]);
}), down: way.length > 1 ? way[i] : way[0] });
}
H.looked(n * K.length);
i = inOrder(n, K);
return side ? colsOf(T, v, i) : rowsOf(T, v, i);
}
L.SORT = [1, 4, sort, "raw", XL + "_xlws.SORT", 1, null, function(A, of) {
return of(A[0]);
}];
L.SORTBY = [2, 99, function(A, ev, T) {
var v = some(A[0]), n = high(v), m = wide(v), K = [], side = null, i, b, l, d, x;
if (isE(A[0])) return A[0];
for (i = 1; i < A.length; i += 2) {
if (isE(A[i])) return A[i];
b = some(A[i]);
l = line(b);
d = high(b) === n && wide(b) === 1 ? false : wide(b) === m && high(b) === 1 ? true : null;
if (!l || d === null || side !== null && d !== side && n * m > 1) return fE("#VALUE!");
side = side === null ? d : side;
x = whole(A, i + 1, 1);
if (isE(x)) return x;
if (x !== 1 && x !== -1) return fE("#VALUE!");
K.push({ k: l.map(key), down: x < 0 });
}
H.looked((side ? m : n) * K.length);
i = inOrder(side ? m : n, K);
return side ? colsOf(T, v, i) : rowsOf(T, v, i);
}, "raw", XL + "SORTBY", 1, null, function(A, of) {
return of(A[0]);
}];
L.FILTER = [2, 3, function(A, ev, T) {
var v = some(A[0]), w = some(A[1]), n = high(v), m = wide(v), side = !(high(w) === n && wide(w) === 1), ix = [], l, i, t;
if (isE(A[0])) return A[0];
if (isE(A[1])) return A[1];
if (side && !(wide(w) === m && high(w) === 1)) return fE("#VALUE!", ["sides", n, high(w)]);
l = line(w);
H.looked(l.length);
for (i = 0; i < l.length; i++) {
t = fBool(l[i]);
if (isE(t)) return t;
if (t) ix.push(i);
}
if (!ix.length) return A.length > 2 ? A[2] : fE("#CALC!", ["norow"]);
return side ? colsOf(T, v, ix) : rowsOf(T, v, ix);
}, "raw", XL + "_xlws.FILTER", 1, null, function(A, of) {
var a = of(A[0]), b = A[2] ? of(A[2]) : [1, 1];
return [Math.max(a[0], b[0]), Math.max(a[1], b[1])];
}];
function kin(v) {
var d = typeof v === "string" ? H.fGrain(v) : "";
return d ? d : v === null || v === void 0 ? "e" : isE(v) ? "x" + v.e : typeof v === "number" ? "n" + (f15(v) || 0) : typeof v === "string" ? "s" + v.toLowerCase() : "b" + fBool(v);
}
L.UNIQUE = [1, 3, function(A, ev, T) {
var v = some(A[0]), side = yes(A, 1, false), once = yes(A, 2, false), g = v.g, M =   new Map(), n, m, i, j, k, ix = [], e = bad([A[0], side, once]);
if (e) return e;
n = side ? g[0].length : g.length;
m = side ? g.length : g[0].length;
H.looked(n * m);
for (i = 0; i < n; i++) {
if (m === 1) k = kin(side ? g[0][i] : g[i][0]);
else for (k = "", j = 0; j < m; j++) {
e = kin(side ? g[j][i] : g[i][j]);
k += e.length + ":" + e;
}
e = M.get(k);
if (e) e[1]++;
else M.set(k, [i, 1]);
}
M.forEach(function(e2) {
if (!once || e2[1] === 1) ix.push(e2[0]);
});
return side ? colsOf(T, v, ix) : rowsOf(T, v, ix);
}, "raw", XL + "UNIQUE", 1, null, function(A, of) {
return of(A[0]);
}];
function alike(g, w) {
return { g, wd: function() {
return w;
} };
}
L.SEQUENCE = [1, 4, function(A, ev, T, x) {
var n = whole(A, 0, 1), m = whole(A, 1, 1), a = given(A, 2) ? fNum(fOne(A[2])) : 1, by2 = given(A, 3) ? fNum(fOne(A[3])) : 1, e = bad([n, m, a, by2]), g = [], i, j;
if (e) return e;
if (n < 0 || m < 0) return fE("#VALUE!");
if (!n || !m) return none();
room(n, m);
for (i = 0; i < n; i++) for (g.push([]), j = 0; j < m; j++) g[i].push(f15(a + (i * m + j) * by2));
return alike(g, T.like(x.args[2]));
}, "raw", XL + "SEQUENCE", 1, null, function(A, of, lit) {
return [lit(A[0], 1), lit(A[1], 1)];
}];
function turned(T, v) {
var g = v.g, i, j, out = [];
H.looked(g.length * g[0].length);
for (j = 0; j < g[0].length; j++) {
out.push([]);
for (i = 0; i < g.length; i++) out[j].push(g[i][j]);
}
return made(T, out, v, function(i2, j2) {
return [j2, i2];
});
}
L.TRANSPOSE = [1, 1, function(A, ev, T) {
return isE(A[0]) ? A[0] : turned(T, some(A[0]));
}, "raw", null, 1, null, function(A, of) {
var a = of(A[0]);
return [a[1], a[0]];
}];
function ends(n, k, drop) {
return !drop ? k >= 0 ? [0, Math.min(n, k)] : [Math.max(0, n + k), n] : k >= 0 ? [Math.min(n, k), n] : [0, Math.max(0, n + k)];
}
function cut(drop) {
return function(A) {
var v = some(A[0]), n = high(v), m = wide(v), r = whole(A, 1, null), c = whole(A, 2, null), e = bad([A[0], r, c]), R, C;
if (e) return e;
if (!drop && (r === 0 || c === 0)) return none();
R = r === null ? [0, n] : ends(n, r, drop);
C = c === null ? [0, m] : ends(m, c, drop);
return R[1] <= R[0] || C[1] <= C[0] ? none() : H.fPartOf(v, R[0], R[1] - 1, C[0], C[1] - 1);
};
}
function first(A, of) {
return of(A[0]);
}
L.TAKE = [2, 3, cut(false), "raw", XL + "TAKE", 1, null, function(A, of, lit) {
var a = of(A[0]);
return [Math.min(a[0], lit(A[1], END)), Math.min(a[1], lit(A[2], END))];
}];
L.DROP = [2, 3, cut(true), "raw", XL + "DROP", 1, null, first];
function chosen(rows) {
return function(A, ev, T) {
var v = some(A[0]), n = rows ? high(v) : wide(v), ix = [], i, j, l, k;
if (isE(A[0])) return A[0];
for (i = 1; i < A.length; i++) {
l = isR(A[i]) ? flat(A[i]).map(function(x) {
return x[0];
}) : [A[i]];
for (j = 0; j < l.length; j++) {
k = fInt(l[j]);
if (isE(k)) return k;
if (!k || Math.abs(k) > n) return fE("#VALUE!", [rows ? "row" : "col", Math.abs(k), n]);
ix.push(k > 0 ? k - 1 : n + k);
}
}
return rows ? rowsOf(T, v, ix) : colsOf(T, v, ix);
};
}
function counted(A, of) {
return A.slice(1).reduce(function(n, x) {
var a = of(x);
return Math.min(END, n + a[0] * a[1]);
}, 0);
}
L.CHOOSECOLS = [2, 99, chosen(false), "raw", XL + "CHOOSECOLS", 1, null, function(A, of) {
return [of(A[0])[0], counted(A, of)];
}];
L.CHOOSEROWS = [2, 99, chosen(true), "raw", XL + "CHOOSEROWS", 1, null, function(A, of) {
return [counted(A, of), of(A[0])[1]];
}];
function stacked(down) {
return function(A, ev, T) {
var V = A.map(some), n = 0, m = 0, g = [], from = [], i, j, k, D = V.map(function(v) {
return T.days(v);
}), off, o;
V.forEach(function(v) {
if (down) {
n += high(v);
m = Math.max(m, wide(v));
} else {
m += wide(v);
n = Math.max(n, high(v));
}
});
if (!down && V.every(function(v) {
return v.fig !== void 0;
})) H.looked(n * m);
else room(n, m);
for (i = 0; i < n; i++) g.push([]);
for (off = 0, k = 0; k < V.length; k++) {
from.push(off);
for (i = 0; i < (down ? high(V[k]) : n); i++) for (j = 0; j < (down ? m : wide(V[k])); j++) {
o = V[k].g[i];
o = o ? o[j] : void 0;
g[down ? off + i : i].push(o === void 0 ? fE("#N/A") : o);
}
off += down ? high(V[k]) : wide(V[k]);
}
var out = { g };
if (!down && V.every(function(v) {
return v.fig !== void 0;
})) {
out.fig = V.some(function(v) {
return v.fig;
});
out.own = V[0].own;
out.tx = function(i2, j2) {
var k2 = from.length - 1;
while (k2 && from[k2] > j2) k2--;
return !!V[k2].tx && V[k2].tx(i2, j2 - from[k2]);
};
}
out.wd = function(i2, j2) {
var x = down ? i2 : j2, k2 = from.length - 1;
while (k2 && from[k2] > x) k2--;
return !!D[k2] && (down ? i2 - from[k2] < high(V[k2]) && j2 < wide(V[k2]) && D[k2](i2 - from[k2], j2) : i2 < high(V[k2]) && D[k2](i2, j2 - from[k2]));
};
return out;
};
}
L.VSTACK = [1, 99, stacked(true), "raw", XL + "VSTACK", 1, null, function(A, of) {
return A.reduce(function(s, x) {
var a = of(x);
return [Math.min(END, s[0] + a[0]), Math.max(s[1], a[1])];
}, [0, 1]);
}];
L.HSTACK = [1, 99, stacked(false), "raw", XL + "HSTACK", 1, null, function(A, of) {
return A.reduce(function(s, x) {
var a = of(x);
return [Math.max(s[0], a[0]), Math.min(END, s[1] + a[1])];
}, [1, 0]);
}];
function toLine(down) {
return function(A, ev, T) {
var v = some(A[0]), k = whole(A, 1, 0), side = yes(A, 2, false), e = isE(A[0]) ? A[0] : bad([k, side]), l;
if (e) return e;
if (k < 0 || k > 3) return fE("#VALUE!");
H.looked(high(v) * wide(v));
l = flat(v, side).filter(function(x) {
return !(k & 1 && x[0] === null) && !(k & 2 && isE(x[0]));
});
if (!l.length) return none();
return down ? made(T, l.map(function(x) {
return [x[0]];
}), v, function(i) {
return [l[i][1], l[i][2]];
}) : made(T, [l.map(function(x) {
return x[0];
})], v, function(i, j) {
return [l[j][1], l[j][2]];
});
};
}
function area(A, of) {
var a = of(A[0]);
return a[0] * a[1] >= END ? END : a[0] * a[1];
}
L.TOCOL = [1, 3, toLine(true), "raw", XL + "TOCOL", 1, null, function(A, of) {
return [area(A, of), 1];
}];
L.TOROW = [1, 3, toLine(false), "raw", XL + "TOROW", 1, null, function(A, of) {
return [1, area(A, of)];
}];
function wrapped(rows) {
return function(A, ev, T) {
var v = some(A[0]), l = line(v), k = whole(A, 1, 1), pad = given(A, 2) ? fOne(A[2]) : A.length > 2 ? "" : fE("#N/A"), n, g = [], i, j;
if (isE(A[0])) return A[0];
if (isE(k)) return k;
if (!l) return fE("#VALUE!");
if (k < 1) return fE("#NUM!");
k = Math.min(k, l.length);
n = Math.ceil(l.length / k);
room(n, k);
for (i = 0; i < (rows ? n : k); i++) for (g.push([]), j = 0; j < (rows ? k : n); j++) {
var x = rows ? i * k + j : j * k + i;
g[i].push(x < l.length ? l[x] : pad);
}
return made(T, g, v, function(i2, j2) {
var x2 = rows ? i2 * k + j2 : j2 * k + i2;
return x2 < l.length ? v.g.length === 1 ? [0, x2] : [x2, 0] : null;
});
};
}
L.WRAPROWS = [2, 3, wrapped(true), "raw", XL + "WRAPROWS", 1, null, function(A, of, lit) {
var n = area(A, of);
return [n, Math.min(n, lit(A[1], 1))];
}];
L.WRAPCOLS = [2, 3, wrapped(false), "raw", XL + "WRAPCOLS", 1, null, function(A, of, lit) {
var n = area(A, of);
return [Math.min(n, lit(A[1], 1)), n];
}];
L.EXPAND = [2, 4, function(A, ev, T) {
var v = some(A[0]), n = whole(A, 1, high(v)), m = whole(A, 2, wide(v)), pad = given(A, 3) ? fOne(A[3]) : fE("#N/A"), g = [], i, j;
if (isE(A[0])) return A[0];
if (isE(n)) return n;
if (isE(m)) return m;
if (n < high(v) || m < wide(v)) return fE("#VALUE!");
room(n, m);
for (i = 0; i < n; i++) for (g.push([]), j = 0; j < m; j++) g[i].push(i < high(v) && j < wide(v) ? v.g[i][j] : pad);
return made(T, g, v, function(i2, j2) {
return i2 < high(v) && j2 < wide(v) ? [i2, j2] : null;
});
}, "raw", XL + "EXPAND", 1, null, function(A, of, lit) {
var a = of(A[0]);
return [lit(A[1], a[0]), lit(A[2], a[1])];
}];
function cutter(v, same) {
var l = (isR(v) ? flat(v).map(function(x) {
return x[0];
}) : [v]).map(fStr), e = bad(l);
if (e) return e;
if (l.some(function(t) {
return !t;
})) return fE("#VALUE!");
return new RegExp(l.sort(function(a, b) {
return b.length - a.length;
}).map(function(t) {
return t.replace(/[.*+?^${}()|[\]\\\/-]/g, "\\$&");
}).join("|"), same ? "i" : "");
}
L.TEXTSPLIT = [2, 6, function(A) {
var t = fStr(fOne(A[0])), skip = yes(A, 3, false), same = whole(A, 4, 0), pad = given(A, 5) ? fOne(A[5]) : fE("#N/A"), e = bad([t, skip, same]), c, r, g, m = 0;
if (e) return e;
if (same !== 0 && same !== 1) return fE("#VALUE!");
if (!given(A, 1) && !given(A, 2)) return fE("#VALUE!");
c = given(A, 1) ? cutter(A[1], same) : null;
r = given(A, 2) ? cutter(A[2], same) : null;
if (isE(c)) return c;
if (isE(r)) return r;
g = (r ? t.split(r) : [t]).filter(function(x) {
return x || !skip;
}).map(function(x) {
x = (c ? x.split(c) : [x]).filter(function(y) {
return y || !skip;
});
m = Math.max(m, x.length);
return x;
}).filter(function(x) {
return x.length;
});
return g.length ? { g: g.map(function(x) {
while (x.length < m) x.push(pad);
return x;
}) } : none();
}, "raw", XL + "TEXTSPLIT", 1, null, function(A) {
return [A[2] && A[2].k !== "nil" ? END : 1, !A[1] || A[1].k === "nil" ? 1 : END];
}];
L.RANDARRAY = [0, 5, function(A, ev, T, x) {
var n = whole(A, 0, 1), m = whole(A, 1, 1), a = given(A, 2) ? fNum(fOne(A[2])) : 0, b = given(A, 3) ? fNum(fOne(A[3])) : 1, w = yes(A, 4, false), e = bad([n, m, a, b, w]), g = [], i, j;
if (e) return e;
if (n < 0 || m < 0 || a > b || w && (a !== Math.floor(a) || b !== Math.floor(b))) return fE("#VALUE!");
if (!n || !m) return none();
room(n, m);
for (i = 0; i < n; i++) for (g.push([]), j = 0; j < m; j++) g[i].push(w ? a + Math.min(b - a, Math.floor(T.die() * (b - a + 1))) : a + T.die() * (b - a));
return alike(g, w && T.like(x.args[2]));
}, "raw", XL + "RANDARRAY", 1, null, function(A, of, lit) {
return [lit(A[0], 1), lit(A[1], 1)];
}];
L.FREQUENCY = [2, 2, function(A) {
var x = H.fNums([A[0]], true), b = H.fNums([A[1]], true), S, N, i, k, lo, hi, mid;
if (isE(x)) return x;
if (isE(b)) return b;
S = run(b.length).sort(function(p, q) {
return b[p] - b[q] || p - q;
});
N = run(b.length + 1).map(function() {
return [0];
});
for (i = 0; i < x.length; i++) {
lo = 0;
hi = S.length;
while (lo < hi) {
mid = lo + hi >> 1;
if (b[S[mid]] < x[i]) lo = mid + 1;
else hi = mid;
}
k = lo < S.length ? S[lo] : b.length;
N[k][0]++;
}
H.looked(x.length);
return { g: N };
}, "raw", null, 1, null, function(A, of) {
return [Math.min(END, area(A.slice(1), of) + 1), 1];
}];
L["MODE.MULT"] = [1, 99, function(A, ev, T) {
var x = H.fNums(A, true), M =   new Map(), most = 1, out = [];
if (isE(x)) return x;
x.forEach(function(v) {
v = f15(v);
var c = (M.get(v) || 0) + 1;
M.set(v, c);
if (c > most) most = c;
});
if (most < 2) return fE("#N/A");
M.forEach(function(c, v) {
if (c === most) out.push([v]);
});
return alike(out, A.map(some).map(T.dayIn).reduce(function(a, w) {
return a && w;
}));
}, "raw", XL + "MODE.MULT", 1, null, function() {
return [END, 1];
}];
function figs(v) {
var g = (H.fDays(v) || some(v)).g, i, j;
for (i = 0; i < g.length; i++) for (j = 0; j < g[i].length; j++) {
if (isE(g[i][j])) return g[i][j];
if (typeof g[i][j] !== "number") return null;
}
return g;
}
L.MMULT = [2, 2, function(A) {
var a = figs(A[0]), b = figs(A[1]), g = [], i, j, k, l;
if (isE(A[0])) return A[0];
if (isE(A[1])) return A[1];
if (isE(a)) return a;
if (isE(b)) return b;
if (!a || !b || a[0].length !== b.length) return fE("#VALUE!");
room(a.length, b[0].length);
H.looked(a.length * b.length * b[0].length);
for (i = 0; i < a.length; i++) for (g.push([]), j = 0; j < b[0].length; j++) {
for (l = [], k = 0; k < b.length; k++) l.push(a[i][k] * b[k][j]);
g[i].push(H.fSum(l));
}
return { g };
}, "raw", null, 1, null, function(A, of) {
return [of(A[0])[0], A[1] ? of(A[1])[1] : 1];
}];
function fit(y, X, withB) {
var n = y.length, p = X.length, my = withB ? y.reduce(function(a, b) {
return a + b;
}, 0) / n : 0, mx = X.map(function(x) {
return withB ? x.reduce(function(a, b) {
return a + b;
}, 0) / n : 0;
}), Q = [], R = [], i, j, k, d, z, rest = y.map(function(v) {
return v - my;
}), tot = rest.reduce(function(a, v) {
return a + v * v;
}, 0), c = [], used = [], m = [], reg, sq, I;
for (j = 0; j < p; j++) {
z = X[j].map(function(v) {
return v - mx[j];
});
sq = z.reduce(function(a, v) {
return a + v * v;
}, 0);
R[j] = [];
for (var turn = 0; turn < 2; turn++) for (i = 0; i < j; i++) {
if (!used[i]) {
R[j][i] = 0;
continue;
}
for (d = 0, k = 0; k < n; k++) d += Q[i][k] * z[k];
R[j][i] = (turn ? R[j][i] : 0) + d;
for (k = 0; k < n; k++) z[k] -= d * Q[i][k];
}
d = Math.sqrt(z.reduce(function(a, v) {
return a + v * v;
}, 0));
used[j] = d > 1e-10 * Math.sqrt(sq) && d > 0;
R[j][j] = d;
Q[j] = used[j] ? z.map(function(v) {
return v / d;
}) : z;
c[j] = 0;
if (used[j]) {
for (k = 0; k < n; k++) c[j] += Q[j][k] * rest[k];
for (k = 0; k < n; k++) rest[k] -= c[j] * Q[j][k];
}
}
for (j = p - 1; j >= 0; j--) {
if (!used[j]) {
m[j] = 0;
continue;
}
d = c[j];
for (k = j + 1; k < p; k++) if (used[k]) d -= R[k][j] * m[k];
m[j] = d / R[j][j];
}
I = X.map(function(x, j2) {
var u = [];
if (!used[j2]) return null;
for (i = 0; i < p; i++) {
if (!used[i]) {
u[i] = 0;
continue;
}
d = i === j2 ? 1 : 0;
for (k = 0; k < i; k++) if (used[k]) d -= R[i][k] * u[k];
u[i] = d / R[i][i];
}
return u;
});
var S = function(a, b) {
var s = 0, q;
for (q = 0; q < p; q++) if (used[q]) s += inv(a, q) * inv(b, q);
return s;
}, inv = function(a, q) {
return q < a ? 0 : I[a] ? invAt(a, q) : 0;
}, cols = [], invAt = function(a, q) {
if (!cols[q]) {
cols[q] = [];
for (var h = q; h >= 0; h--) {
if (!used[h]) {
cols[q][h] = 0;
continue;
}
var e = h === q ? 1 : 0;
for (var g = h + 1; g <= q; g++) if (used[g]) e -= R[g][h] * cols[q][g];
cols[q][h] = e / R[h][h];
}
}
return cols[q][a];
};
var nused = used.filter(Boolean).length, left = rest.reduce(function(a, v) {
return a + v * v;
}, 0), df = n - nused - (withB ? 1 : 0), s2, vb = 0;
if (left < 1e-28 * tot) left = 0;
reg = tot - left;
s2 = df > 0 ? left / df : 0;
if (withB) {
vb = 1 / n;
for (i = 0; i < p; i++) for (j = 0; j < p; j++) if (used[i] && used[j]) vb += mx[i] * mx[j] * S(i, j);
}
return { m, b: withB ? my - m.reduce(function(a, v, i2) {
return a + v * mx[i2];
}, 0) : 0, se: m.map(function(v, i2) {
return used[i2] ? Math.sqrt(s2 * S(i2, i2)) : 0;
}), seb: withB ? Math.sqrt(s2 * vb) : null, r2: tot ? reg / tot : 1, sey: Math.sqrt(s2), f: nused && left ? reg / nused / s2 : null, df, reg, rest: left };
}
function known(Y, X, grow) {
var y = figs(Y), x = X === null || X === void 0 ? null : figs(X), down, l, c, i;
if (isE(Y)) return Y;
if (isE(X)) return X;
if (isE(y)) return y;
if (isE(x)) return x;
if (!y || X !== null && X !== void 0 && !x) return fE("#VALUE!");
down = y[0].length === 1 || y.length > 1;
l = flat({ g: y }).map(function(v) {
return v[0];
});
if (grow && l.some(function(v) {
return v <= 0;
})) return fE("#NUM!");
if (grow) l = l.map(Math.log);
if (!x) c = [run(l.length).map(function(i2) {
return i2 + 1;
})];
else if (x.length === y.length && x[0].length === y[0].length) c = [flat({ g: x }).map(function(v) {
return v[0];
})];
else if (y[0].length === 1 && x.length === l.length) c = x[0].map(function(v, j) {
return x.map(function(r) {
return r[j];
});
});
else if (y.length === 1 && x[0].length === l.length) {
c = x.map(function(r) {
return r.slice();
});
down = false;
} else return fE("#REF!");
for (i = 0; i < c.length; i++) if (c[i].length !== l.length) return fE("#REF!");
return { y: l, X: c, down: y[0].length === 1, like: y, single: !x || x.length === y.length && x[0].length === y[0].length };
}
function trend(grow) {
return function(A, ev, T) {
var v = trend1(grow, A);
return isR(v) && !grow ? alike(v.g, T.dayIn(some(A[0]))) : v;
};
}
function trend1(grow, A) {
var q = known(A[0], given(A, 1) ? A[1] : null, grow), withB = yes(A, 3, true), F, nx, g, one;
if (isE(q)) return q;
if (isE(withB)) return withB;
F = fit(q.y, q.X, withB);
one = function(l) {
var v = F.b, i;
for (i = 0; i < l.length; i++) v += F.m[i] * l[i];
return grow ? Math.exp(v) : v;
};
if (!given(A, 2)) {
nx = given(A, 1) ? figs(A[1]) : null;
if (!nx) return { g: q.like.map(function(r, i) {
return r.map(function(v, j) {
return one([i * r.length + j + 1]);
});
}) };
} else {
nx = figs(A[2]);
if (isE(A[2])) return A[2];
if (isE(nx)) return nx;
if (!nx) return fE("#VALUE!");
}
if (q.X.length === 1 && q.single) return { g: nx.map(function(r) {
return r.map(function(v) {
return one([v]);
});
}) };
if (q.down) {
if (nx[0].length !== q.X.length) return fE("#REF!");
return { g: nx.map(function(r) {
return [one(r)];
}) };
}
if (nx.length !== q.X.length) return fE("#REF!");
g = [nx[0].map(function(v, j) {
return one(nx.map(function(r) {
return r[j];
}));
})];
return { g };
}
function widest(A, of) {
return A.slice(0, 3).reduce(function(s, x) {
var a = of(x);
return [Math.max(s[0], a[0]), Math.max(s[1], a[1])];
}, [1, 1]);
}
L.TREND = [1, 4, trend(false), "raw", null, 1, null, widest];
L.GROWTH = [1, 4, trend(true), "raw", null, 1, null, widest];
L.LINEST = [1, 4, function(A) {
var q = known(A[0], given(A, 1) ? A[1] : null, false), withB = yes(A, 2, true), more = yes(A, 3, false), F, w, g, na = fE("#N/A"), pad = function(l) {
while (l.length < w) l.push(na);
return l;
};
if (isE(q)) return q;
if (isE(withB)) return withB;
if (isE(more)) return more;
F = fit(q.y, q.X, withB);
w = F.m.length + 1;
g = [F.m.slice().reverse().concat(F.b)];
if (!more) return { g };
g.push(F.se.slice().reverse().concat(withB ? F.seb : na), pad([F.r2, F.sey]), pad([F.f === null ? fE("#NUM!") : F.f, F.df]), pad([F.reg, F.rest]));
return { g };
}, "raw", null, 1, null, function(A, of) {
var a = A[1] ? of(A[1]) : [1, 1];
return [A[3] ? 5 : 1, Math.min(END, Math.max(a[0] >= END ? 1 : a[0], a[1]) + 1)];
}];
function lone(v) {
v = H.fLone(v);
return isR(v) ? fE("#CALC!", ["nested"]) : v;
}
function noFn(f) {
return f && f.lam ? null : isE(f) ? f : fE("#VALUE!", ["nofn"]);
}
function asker(T, f) {
var on = null;
return function(V, W) {
var q = on === null || on || W && W.some(Boolean) || V.some(function(v2) {
return typeof v2 === "string" || isR(v2);
}) ? { w: false } : null, v = T.call(f, V, q, W);
if (on === null) on = !!q.w;
return [v, (typeof v === "number" || isR(v)) && !!q && q.w];
};
}
function told(T, x, g, W) {
var on = W.some(function(l) {
return l.some(Boolean);
});
T.said(x, W[0][0]);
return { g, wd: on ? function(i, j) {
return W[i][j];
} : function() {
return false;
} };
}
L.MAP = [2, 99, function(A, ev, T, x) {
var f = A[A.length - 1], V = A.slice(0, -1), e = noFn(f) || bad(V), n = 1, m = 1, g = [], W = [], D, i, j, y, ask;
if (e) return e;
ask = asker(T, f);
V = V.map(some);
D = V.map(function(v) {
return T.days(v);
});
V.forEach(function(v) {
n = Math.max(n, high(v));
m = Math.max(m, wide(v));
});
room(n, m);
for (i = 0; i < n; i++) for (g.push([]), W.push([]), j = 0; j < m; j++) {
y = V.some(function(v) {
return i >= high(v) || j >= wide(v);
}) ? [fE("#N/A")] : ask(V.map(function(v) {
return v.g[i][j];
}), D.map(function(d) {
return d ? d(i, j) : false;
}));
g[i].push(lone(y[0]));
W[i].push(y[1]);
}
return told(T, x, g, W);
}, "raw", XL + "MAP", 1];
function through(all) {
return function(A, ev, T, x) {
var f = A[2], v = some(A[1]), bare = !given(A, 0), so = A[0], w = so === null || so === void 0 ? false : T.like(x.args[0]), g = [], W = [], i, j, y, ask, D = T.days(v), e = noFn(f) || (isE(A[1]) ? A[1] : null);
if (e) return e;
ask = asker(T, f);
room(high(v), wide(v));
for (i = 0; i < high(v); i++) for (g.push([]), W.push([]), j = 0; j < wide(v); j++) {
if (bare && !i && !j) {
so = v.g[0][0];
w = !!D && D(0, 0);
} else {
y = ask([so === void 0 ? null : so, v.g[i][j]], [w, D ? D(i, j) : false]);
if (y[0] !== so) w = y[1];
so = y[0];
}
if (all) {
so = lone(so);
g[i].push(so);
W[i].push(w);
}
}
if (all) return told(T, x, g, W);
T.said(x, w);
return so;
};
}
L.REDUCE = [3, 3, through(false), "raw", XL + "REDUCE", 1];
L.SCAN = [3, 3, through(true), "raw", XL + "SCAN", 1];
function by(rows) {
return function(A, ev, T, x) {
var v = some(A[0]), f = A[1], e = noFn(f) || (isE(A[0]) ? A[0] : null), n = high(v), m = wide(v), l, w, ask;
if (e) return e;
ask = asker(T, f);
H.looked(n * m);
l = run(rows ? n : m).map(function(i) {
return ask([rows ? H.fPartOf(v, i, i, 0, m - 1) : H.fPartOf(v, 0, n - 1, i, i)]);
});
w = l.map(function(y) {
return y[1];
});
l = l.map(function(y) {
return lone(y[0]);
});
return rows ? told(T, x, l.map(function(y) {
return [y];
}), w.map(function(y) {
return [y];
})) : told(T, x, [l], [w]);
};
}
L.BYROW = [2, 2, by(true), "raw", XL + "BYROW", 1];
L.BYCOL = [2, 2, by(false), "raw", XL + "BYCOL", 1];
L.MAKEARRAY = [3, 3, function(A, ev, T, x) {
var n = whole(A, 0, 1), m = whole(A, 1, 1), f = A[2], e = bad([n, m]) || noFn(f), g = [], W = [], i, j, y, ask;
if (e) return e;
if (n < 1 || m < 1) return fE("#VALUE!");
ask = asker(T, f);
room(n, m);
for (i = 0; i < n; i++) for (g.push([]), W.push([]), j = 0; j < m; j++) {
y = ask([i + 1, j + 1]);
g[i].push(lone(y[0]));
W[i].push(y[1]);
}
return told(T, x, g, W);
}, "raw", XL + "MAKEARRAY", 1, null, function(A, of, lit) {
return [lit(A[0], 1), lit(A[1], 1)];
}];
L.LET = [3, 255, function() {
return fE("#VALUE!");
}, "lazy", XL + "LET"];
L.LAMBDA = [2, 255, function() {
return fE("#VALUE!");
}, "lazy", XL + "LAMBDA"];
L.ISOMITTED = [1, 1, function(A) {
return A[0].om === 1;
}, "lazy", XL + "ISOMITTED"];
L.PERCENTOF = [2, 2, function(A) {
var a = H.fNums([A[0]]), b = H.fNums([A[1]]);
if (isE(a)) return a;
if (isE(b)) return b;
b = H.fSum(b);
return b ? H.fSum(a) / b : fE("#DIV/0!");
}, "raw", XL + "PERCENTOF", 1];
function levels(v, ix) {
var top = { at: -1, rows: ix, kids: [], deep: 0 }, m = v ? wide(v) : 0;
(function cut2(q, c) {
if (c >= m) return;
var M =   new Map();
q.rows.forEach(function(i) {
var k = kin(v.g[i][c]), x = M.get(k);
if (!x) {
M.set(k, x = { at: i, rows: [], kids: [], up: q, deep: c + 1 });
q.kids.push(x);
}
x.rows.push(i);
});
q.kids.forEach(function(x) {
cut2(x, c + 1);
});
})(top, 0);
return top;
}
function ordered(q, v, by2, fig) {
if (!q.kids.length) return;
var c = q.deep, m = wide(v), K = by2.map(function(b) {
var a = Math.abs(b) - 1;
return a === c ? { k: q.kids.map(function(x) {
return key(v.g[x.at][c]);
}), down: b < 0 } : a >= m ? { k: q.kids.map(function(x) {
return key(fig(x, a - m));
}), down: b < 0 } : null;
}).filter(Boolean);
if (!by2.some(function(b) {
return Math.abs(b) - 1 === c;
})) K.push({ k: q.kids.map(function(x) {
return key(v.g[x.at][c]);
}), down: false });
q.kids = inOrder(q.kids.length, K).map(function(i) {
return q.kids[i];
});
q.kids.forEach(function(x) {
ordered(x, v, by2, fig);
});
}
function linesOf(top, m, deep) {
var out = [], subs = Math.abs(deep) - 1;
(function go(q) {
var t = q.deep && q.deep < m && q.deep <= subs ? { q, sub: 1 } : q.deep === 0 && deep && m ? { q, all: 1 } : null;
if (q.deep === m) {
out.push({ q });
return;
}
if (t && deep < 0) out.push(t);
q.kids.forEach(go);
if (t && deep > 0) out.push(t);
})(top);
return out;
}
function depth(A, i, m) {
var d = whole(A, i, null);
if (isE(d)) return d;
if (d === null) return m > 1 ? 2 : 1;
return Math.abs(d) > Math.max(1, m) ? fE("#VALUE!", ["depth", m]) : d;
}
function orders(A, i, most) {
if (!given(A, i)) return [];
var l = line(some(A[i])), e;
if (!l) return fE("#VALUE!");
l = l.map(fInt);
e = bad(l);
if (e) return e;
return l.some(function(b) {
return !b || Math.abs(b) > most;
}) ? fE("#VALUE!", ["order", most]) : l;
}
function asked(A, rows, cols, vals, f, hd, filt) {
var R = given(A, rows) ? some(A[rows]) : null, C = cols >= 0 && given(A, cols) ? some(A[cols]) : null, V = some(A[vals]), F = some(A[f]), e = bad([A[rows], cols >= 0 ? A[cols] : null, A[vals]]), n = high(V), h = whole(A, hd, null), head, l, w = null, ix = [];
if (e) return e;
if (isE(h)) return h;
if (h !== null && (h < 0 || h > 3)) return fE("#VALUE!");
if (!R && !C || R && high(R) !== n || C && high(C) !== n) return fE("#VALUE!", ["longs"]);
if (high(F) > 1) return fE("#VALUE!", ["beside"]);
l = F.g[0];
for (e = 0; e < l.length; e++) if (noFn(l[e])) return noFn(l[e]);
head = h === 1 || h === 3 || h === null && n > 1 && typeof V.g[0][0] === "string" && H.fWhen(V.g[0][0]) === null && (typeof V.g[1][0] === "number" || H.fWhen(V.g[1][0]) !== null);
if (given(A, filt)) {
w = line(some(A[filt]));
if (!w || w.length !== n && w.length !== n - (head ? 1 : 0)) return fE("#VALUE!", ["longs"]);
}
for (e = head ? 1 : 0; e < n; e++) {
if (w) {
l = fBool(w[w.length === n ? e : e - 1]);
if (isE(l)) return l;
if (!l) continue;
}
ix.push(e);
}
if (!ix.length) return none();
H.looked(n * (wide(V) + (R ? wide(R) : 0) + (C ? wide(C) : 0)));
return { R, C, V, F: F.g[0], n, h, head, ix, show: h === 2 || h === 3 || h === null && head && (R && wide(R) > 1 || C && wide(C) > 1) };
}
function named(f) {
return f.lam.nat || "CUSTOM";
}
function figure(T, Q, k, c, rows, all) {
var f = Q.F[k], D = T.days(Q.V), col = function(l) {
return { g: l.map(function(i) {
return [Q.V.g[i][c]];
}), wd: function(i) {
return !!D && D(l[i], c);
} };
}, q = { w: false }, v = lone(T.call(f, f.lam.nat === "PERCENTOF" || f.lam.ps && f.lam.ps.length === 2 ? [col(rows), col(all)] : [col(rows)], q));
return [v, typeof v === "number" && !!v && q.w];
}
function label(v, q, c) {
return c < q.deep ? v.g[q.at][c] : "";
}
L.GROUPBY = [3, 8, function(A, ev, T) {
var Q = asked(A, 0, -1, 1, 2, 3, 6), m, k, w, d, b, top, g = [], from = [], of = [], D, flat1 = whole(A, 7, 0), figs1, fig, L1;
if (isE(Q)) return Q;
if (!Q.R) return fE("#VALUE!");
m = wide(Q.R);
w = wide(Q.V);
k = Q.F.length;
d = depth(A, 4, flat1 === 1 ? 1 : m);
b = orders(A, 5, m + w * k);
if (isE(flat1)) return flat1;
if (isE(d)) return d;
if (isE(b)) return b;
if (flat1 !== 0 && flat1 !== 1) return fE("#VALUE!");
figs1 = function(q, i) {
var memo = q.f || (q.f = []);
if (memo[i] === void 0) memo[i] = figure(T, Q, i % k, Math.floor(i / k), q.rows, Q.ix);
return memo[i];
};
fig = function(q, i) {
return figs1(q, i)[0];
};
top = levels(Q.R, Q.ix);
ordered(top, Q.R, b, fig);
L1 = linesOf(top, m, d);
if (flat1 === 1) {
var tot = L1.filter(function(x) {
return x.all;
}), rest = L1.filter(function(x) {
return !x.all;
}), O = (b.length ? b : run(m).map(function(i) {
return i + 1;
})).map(function(y) {
var a = Math.abs(y) - 1;
return { k: rest.map(function(x) {
return key(a < m ? Q.R.g[x.q.at][a] : fig(x.q, a - m));
}), down: y < 0 };
});
rest = inOrder(rest.length, O).map(function(i) {
return rest[i];
});
L1 = d < 0 ? tot.concat(rest) : rest.concat(tot);
}
if (Q.show) {
g.push(run(m + w * k).map(function(c) {
return c < m ? Q.head ? Q.R.g[0][c] : "Row Field " + (c + 1) : Q.head ? Q.V.g[0][Math.floor((c - m) / k)] : "Value " + (Math.floor((c - m) / k) + 1);
}));
from.push(null);
}
if (k > 1) {
g.push(run(m + w * k).map(function(c) {
return c < m ? "" : named(Q.F[(c - m) % k]);
}));
from.push(null);
}
L1.forEach(function(x) {
g.push(run(m + w * k).map(function(c) {
return c >= m ? fig(x.q, c - m) : x.all ? c ? "" : Math.abs(d) > 1 ? "Grand Total" : "Total" : label(Q.R, x.q, c);
}));
from.push(x.all ? null : x.q);
of[g.length - 1] = x.q;
});
room(g.length, m + w * k);
D = T.days(Q.R);
return { g, wd: function(i, j) {
if (j >= m) return !!of[i] && figs1(of[i], j - m)[1];
var q = from[i];
return !!D && !!q && j < q.deep && j < m && D(q.at, j);
} };
}, "raw", XL + "GROUPBY", 1];
L.PIVOTBY = [4, 11, function(A, ev, T) {
var Q = asked(A, 0, 1, 2, 3, 4, 9), m, h, w, k, rd, cd, rb, cb, rel = whole(A, 10, 0), RT, CT, RL, CL, g = [], from = [], W = [], many, Dr, Dc, figs1, fig, i;
if (isE(Q)) return Q;
if (isE(rel)) return rel;
if (rel < 0 || rel > 4) return fE("#VALUE!");
m = Q.R ? wide(Q.R) : 0;
h = Q.C ? wide(Q.C) : 0;
w = wide(Q.V);
k = Q.F.length;
rd = depth(A, 5, m);
rb = orders(A, 6, m + w * k);
cd = depth(A, 7, h);
cb = orders(A, 8, h + w * k);
i = bad([rd, rb, cd, cb]);
if (i) return i;
RT = levels(Q.R, Q.ix);
CT = levels(Q.C, Q.ix);
figs1 = function(q, i2) {
var memo = q.f || (q.f = []);
if (memo[i2] === void 0) memo[i2] = figure(T, Q, i2 % k, Math.floor(i2 / k), q.rows, Q.ix);
return memo[i2];
};
fig = function(q, i2) {
return figs1(q, i2)[0];
};
if (Q.R) ordered(RT, Q.R, rb, fig);
if (Q.C) ordered(CT, Q.C, cb, fig);
RL = linesOf(RT, m, m ? rd : 1);
CL = linesOf(CT, h, h ? cd : 1);
many = w * k > 1 || !h;
room(RL.length + h + 2, CL.length * w * k + m);
CL.forEach(function(x) {
x.set = new Set(x.q.rows);
if (x.q.up) x.up = new Set(x.q.up.rows);
});
var corner = function(c, last) {
return last && Q.show && Q.R ? Q.head ? Q.R.g[0][c] : "Row Field " + (c + 1) : "";
}, side = m || 1, over = CL.length * w * k;
for (i = 0; i < h; i++) {
g.push(run(side + over).map(function(c) {
if (c < side) return corner(c, i === h - 1 && !many);
var x = CL[Math.floor((c - side) / (w * k))];
return x.all ? i ? "" : Math.abs(cd) > 1 ? "Grand Total" : "Total" : label(Q.C, x.q, i);
}));
from.push({ head: i });
}
if (many) {
g.push(run(side + over).map(function(c) {
if (c < side) return corner(c, true);
var y = (c - side) % (w * k), v = Math.floor(y / k);
return k > 1 && w === 1 ? named(Q.F[y % k]) : (Q.head ? String(Q.V.g[0][v]) : "Value " + (v + 1)) + (k > 1 ? " " + named(Q.F[y % k]) : "");
}));
from.push(null);
}
RL.forEach(function(r) {
var l = run(side).map(function(c) {
return !m ? "Total" : r.all ? c ? "" : Math.abs(rd) > 1 ? "Grand Total" : "Total" : label(Q.R, r.q, c);
});
CL.forEach(function(x) {
var rows = r.q.rows.filter(function(i2) {
return x.set.has(i2);
}), all = rel === 1 ? r.q.rows : rel === 2 ? Q.ix : rel === 3 ? x.up ? r.q.rows.filter(function(i2) {
return x.up.has(i2);
}) : r.q.rows : rel === 4 ? (r.q.up ? r.q.up.rows : r.q.rows).filter(function(i2) {
return x.set.has(i2);
}) : x.q.rows;
for (var y = 0, z; y < w * k; y++) {
z = rows.length ? figure(T, Q, y % k, Math.floor(y / k), rows, all) : [""];
if (z[1]) (W[g.length] || (W[g.length] = []))[l.length] = z[1];
l.push(z[0]);
}
});
g.push(l);
from.push(r.all || !m ? null : r.q);
});
Dr = Q.R ? T.days(Q.R) : null;
Dc = Q.C ? T.days(Q.C) : null;
return { g, wd: function(i2, j) {
var q = from[i2], x;
if (j >= side && !(q && q.head !== void 0)) return !!W[i2] && W[i2][j];
if (!q) return false;
if (q.head !== void 0) {
if (j < side || !Dc) return false;
x = CL[Math.floor((j - side) / (w * k))];
return !x.all && q.head < x.q.deep && Dc(x.q.at, q.head);
}
return !!Dr && j < q.deep && j < m && Dr(q.at, j);
} };
}, "raw", XL + "PIVOTBY", 1];
return L;
}
var names = { cutFillfns: { fillingFunctions } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/fillfns.ts", "carried": ["cutFillfns"], "dropped": [], "where": [] });
})();
PORTAL.formula.more(PORTAL.cutFillfns.fillingFunctions);
