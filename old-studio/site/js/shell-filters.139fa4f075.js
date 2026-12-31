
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
function namesRules(ask) {
var DIGITS = /^-?\d*\.?\d+(?:e[-+]?\d+)?$/i, MONEY = /^(-?)([^\d\s.,:%-]{1,4}) ?(\d[\d,]*(?:\.\d+)?|\.\d+)$/, HOURS = /^(-?)(\d+):([0-5]\d)(?::([0-5]\d))?$/, SIGNS = null, READ =   new Map();
function has(o, k) {
return Object.prototype.hasOwnProperty.call(o, k);
}
function known(t) {
if (!SIGNS) {
SIGNS = {};
var S = ask.signs() || {};
Object.keys(S).forEach(function(k) {
SIGNS[k] = 1;
SIGNS[String(S[k]).trim().toUpperCase()] = 1;
});
}
return has(SIGNS, t.toUpperCase());
}
function read0(s) {
var m;
if (DIGITS.test(s)) return { v: +s, s: "" };
if (/%$/.test(s)) return DIGITS.test(s.slice(0, -1)) ? { v: full(+s.slice(0, -1) / 100), s: "%" } : null;
if ((m = MONEY.exec(s)) && known(m[2]) && (m[3].indexOf(",") < 0 || /^\d{1,3}(,\d{3})+(\.\d+)?$/.test(m[3]))) return { v: +(m[1] + m[3].replace(/,/g, "")), s: m[2].toUpperCase() };
m = HOURS.exec(s);
if (!m) return null;
s = (m[1] ? -1 : 1) * (+m[2] * 3600 + m[3] * 60 + (+m[4] || 0)) / 86400;
return { v: full(s), x: s, s: ":" };
}
function read(t) {
t = String(t == null ? "" : t);
if (t.length > 40 || !/\d/.test(t)) return null;
var r = READ.get(t);
if (r === void 0) {
if (READ.size > 2e4) READ.clear();
READ.set(t, r = read0(t));
}
return r;
}
function fig(t) {
var r = read(t);
return r ? r.v : null;
}
function sign(t) {
var r = read(t);
return r ? r.s : null;
}
function full(v) {
return +v.toPrecision(15);
}
function id(v) {
var s = v * 86400, n = Math.round(s);
return n && Math.abs(n) < 1e9 && Math.abs(s - n) <= 1e-14 * Math.abs(n) ? "s" + n : String(full(v));
}
function show(t, f) {
var x, w;
t = String(t == null ? "" : t);
if (/%$/.test(t)) return DIGITS.test(t.slice(0, -1)) ? t : null;
if (!f || !/^(cur|dur|pct)$/.test(f.k) || !DIGITS.test(t)) return null;
x = full(+t);
if (f.k === "pct") return String(full(x * 100)) + "%";
w = ask.figWords(x, f);
if (w && f.k === "cur" && f.th !== 0) w = w.replace(/\d+/, function(n) {
return n.replace(/\B(?=(\d{3})+$)/g, ",");
});
return w && fig(w) !== null && id(fig(w)) === id(x) && sign(w) ? w : null;
}
function bare(t) {
var r = read(t);
return r ? r.s === ":" ? String(r.x) : String(full(r.v)) : String(t);
}
function look(names2, d, th) {
var s = null, two = false, least = 9;
(names2 || []).forEach(function(t) {
var r = read(t), at;
if (!r || !r.s) return;
if (s === null) s = r.s;
else if (s !== r.s) two = true;
at = String(t).indexOf(".");
least = Math.min(least, at < 0 ? 0 : String(t).length - at - 1);
});
if (s === null || two) return null;
var L = { s };
if (s !== "%" && s !== ":") {
L.d = d == null ? least : d;
if (th === 0) L.th = 0;
}
return L;
}
function worn(v, L) {
if (!L || !L.s) return null;
if (L.s === "%") return String(full(v * 100)) + "%";
var S = ask.signs() || {}, cur = Object.keys(S).filter(function(k) {
return String(S[k]).trim().toUpperCase() === L.s;
})[0] || L.s;
return show(String(v), L.s === ":" ? { k: "dur" } : L.th === 0 ? { k: "cur", cur, d: L.d, th: 0 } : { k: "cur", cur, d: L.d });
}
var CODE = /^0\d+$/;
var MOST = 5e3;
function kept(stood, now, M, L, bare2) {
var on = {}, x = [], seen = {}, had = {}, anew = {};
M = M || {};
(stood || []).concat(M.x || []).forEach(function(t) {
had["$" + t] = 1;
});
L = M.s ? M : L || {};
(now || []).forEach(function(t) {
var r;
on["$" + t] = 1;
if (!has(had, "$" + t) && (r = read(t))) anew[id(r.v)] = 1;
});
(M.x || []).concat(stood || []).forEach(function(t) {
var r;
if (has(on, "$" + t) || has(seen, "$" + t)) return;
seen["$" + t] = 1;
r = read(t);
if (r && now === null) x.push(t);
else if (r && !has(anew, id(r.v)) && worn(r.x === void 0 ? r.v : r.x, L) !== t && !(bare2 && !r.s && String(+t) === t)) x.push(t);
});
var o = {};
if (L.s) {
o.s = L.s;
if (L.d != null) o.d = L.d;
if (L.th === 0) o.th = 0;
}
if (x.length) o.x = x.slice(-MOST);
return o.s || o.x ? o : null;
}
function one(names2, stood, how, M) {
var is = {}, was = {}, by2 = {}, wasBy = {}, figs = {}, wasFig = {}, plain = {}, wasPlain = {}, own = {};
var put = function(l, is2, by3, figs2, plain2) {
(l || []).forEach(function(t) {
var r = read(t), k;
is2["$" + t] = 1;
if (!r) return;
k = id(r.v);
if (r.s) {
if (!has(by3, r.s + "|" + k)) by3[r.s + "|" + k] = t;
} else if (!has(plain2, k)) plain2[k] = t;
if (!has(figs2, k)) figs2[k] = t;
else if (figs2[k] !== t) figs2[k] = null;
});
};
put(stood, is, by2, figs, plain);
if (how && M) put(M.x, was, wasBy, wasFig, wasPlain);
var now = {};
names2.forEach(function(t) {
now["$" + t] = 1;
});
if (how && how !== "list") names2.forEach(function(t) {
var r = read(t), k;
if (!r) return;
k = id(r.v);
own[k] = (own[k] || 0) | (r.s ? 1 : 2);
});
return names2.map(function(t) {
var r = has(is, "$" + t) || CODE.test(t) ? null : read(t), f, k, two;
if (!r) return t;
f = id(r.v);
k = r.s + "|" + f;
if (how === "again" && r.s && figs[f]) return figs[f];
if (has(was, "$" + t)) return t;
if (how === "again" && figs[f]) return figs[f];
if (how === "typed" && figs[f] && !has(now, "$" + figs[f])) return t;
two = !how || own[f] === 3;
if (r.s) return has(by2, k) ? by2[k] : by2[k] = has(wasBy, k) ? wasBy[k] : !two && has(plain, f) ? plain[f] : !two && has(wasPlain, f) ? wasPlain[f] : how && M && M.s === r.s && worn(r.x === void 0 ? r.v : r.x, M) || t;
return two || figs[f] === null ? t : figs[f] || wasFig[f] || (wasFig[f] === null ? t : worn(r.v, M) || t);
});
}
function by(d) {
return d && (Array.isArray(d.mine) && d.mine.length ? d.mine : d.sheet) || void 0;
}
function places(hand, names2) {
var M =   new Map(), C = typeof Intl === "object" && Intl.Collator ? new Intl.Collator().compare : function(a, b) {
return a.localeCompare(b);
}, n = 0;
(hand || []).forEach(function(t) {
t = String(t);
if (!M.has(t)) M.set(t, n++);
});
Array.from(new Set(names2)).filter(function(t) {
return !M.has(t);
}).sort(C).forEach(function(t) {
M.set(t, n++);
});
return M;
}
function sorter(names2, on) {
if (Array.isArray(on)) {
var M = places(on, (names2 || []).map(String)), last = function(t) {
return t === "\uFFFF" ? Infinity : ask.empty(t) ? 1e12 : M.has(t) ? M.get(t) : 1e11;
};
return function(a, b) {
var x = last(String(a)), y = last(String(b));
return x === y ? 0 : x < y ? -1 : 1;
};
}
if (!on || !(names2 || []).some(function(t) {
return !!sign(t);
})) return null;
return function(a, b) {
var x = fig(a), y = fig(b);
if (x === null || y === null) return x === null ? y === null ? String(a).localeCompare(String(b)) : 1 : -1;
return x - y || String(a).localeCompare(String(b));
};
}
function several(names2, sep, ons) {
if (!ons.some(Array.isArray)) return null;
var P =   new Map(), part = function(t) {
var x = P.get(t);
if (!x) P.set(t, x = String(t).split(sep));
return x;
}, S = ons.map(function(on, j) {
return sorter(names2.map(function(t) {
return part(t)[j];
}), on);
});
return function(a, b) {
var x = part(a), y = part(b), j, c = 0;
for (j = 0; j < ons.length && !c; j++) c = S[j] ? S[j](x[j], y[j]) : String(x[j]).localeCompare(String(y[j]));
return c;
};
}
function ordered(keys, nm, on) {
var N = {}, l = keys.filter(function(k) {
return k !== "~";
}), byN;
l.forEach(function(k) {
N[k] = nm(k);
});
byN = typeof on === "function" ? on(l.map(function(k) {
return N[k];
})) : sorter(l.map(function(k) {
return N[k];
}), on);
l.sort(function(a, b) {
return byN ? byN(N[a], N[b]) : N[a].localeCompare(N[b]);
});
return l.length < keys.length ? l.concat("~") : l;
}
var FOUND = typeof WeakMap === "function" ?   new WeakMap() : null;
function key(t, on) {
var r = read(t);
return r && (r.s ? on : String(+t) === t) ? "#" + id(r.v) : "=" + t;
}
function meet(names2, nm, a, b) {
if (!Array.isArray(names2)) return [];
nm = String(nm);
a = a === 1;
b = b === 1;
if (!a && !b) {
var i = names2.indexOf(nm);
return i < 0 ? [] : [i];
}
var F = FOUND && FOUND.get(names2);
if (!F || F.n !== names2.length || F.a !== a) {
F = { n: names2.length, a, by:   new Map() };
names2.forEach(function(t, j) {
t = String(t);
[key(t, a), "=" + t].forEach(function(k, x, l2) {
if (x && k === l2[0]) return;
if (F.by.has(k)) F.by.get(k).push(j);
else F.by.set(k, [j]);
});
});
if (FOUND) FOUND.set(names2, F);
}
var l = F.by.get(key(nm, b)) || [], m = F.by.get("=" + nm) || [];
return m.length && l.indexOf(m[0]) < 0 ? l.concat(m).sort(function(x, y) {
return x - y;
}) : l;
}
return { fig, sign, show, bare, look, kept, one, by, places, sorter, several, ordered, meet };
}
var names = { cutNamesValueNamedOrdered: { namesRules } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/names-value-named-ordered.ts", "carried": ["cutNamesValueNamedOrdered"], "dropped": [], "where": [] });
})();
PORTAL.names=(function(){"use strict";var c=PORTAL.cutNamesValueNamedOrdered.namesRules({signs:function(){return PORTAL.SIGNS;},figWords:function(c,b){var a=PORTAL.sources;return a&&a.figWords?a.figWords(c,b):null;},empty:function(a){return!!PORTAL.filters&&PORTAL.filters.bare(a)==="";}});var b="\u2026";function a(a){return!!a&&typeof a==="object"&&Object.keys(a).length>0;}
function d(c,m){var e=Object.assign({},c),i=PORTAL.filters,h=m.can,l=function(a,b){return a==="month"||m.has(a,b);};var q=function(b){var a=i.away(b);return a===null?String(b):a;},j=function(b){var a={};Object.keys(b).forEach(function(c){if(h(c))a[c]=b[c];});return a;};var k=function(c,a){return a.length<3?a:a.map(function(a,d){return l(c,a)?a:b+d;});},o=function(a,b){return b.filter(function(b){return l(a,b);});};if(Array.isArray(c.co))e.co=c.co.map(function(a,c){return h(a.p)?a:{p:b+c,t:b};});if(c.colors){e.colors=j(c.colors);if(!a(e.colors))delete e.colors;}
if(c.pc){e.pc={};Object.keys(c.pc).forEach(function(a){if(h(a)||(a.charAt(0)==="="&&h(a.slice(1))))e.pc[a]=c.pc[a];});if(!a(e.pc))delete e.pc;}
if(a(c.sort)&&c.sort.hand){e.sort=Object.assign({},c.sort,{hand:{}});Object.keys(c.sort.hand).forEach(function(a){e.sort.hand[a]=c.sort.hand[a].filter(function(a){return h(a);});});}
if(c.hid)e.hid=c.hid.filter(function(a){return a==="~"||/^=\d+$/.test(a)||(!c.split&&!(c.tb||{}).split&&i.away(a)===null)||h(q(a));});if(c.sln&&!PORTAL.plot.time(c.split)&&!h(c.sln))delete e.sln;if(c.ord&&c.ord[0].charAt(0)==="c"&&i.away(c.ord[0].slice(1))!==null&&!h(q(c.ord[0].slice(1))))delete e.ord;if(c.dr)e.dr=Object.assign({},c.dr,{at:c.dr.at.map(function(a){return d(a,m);})});if(a(c.only)){e.only={};Object.keys(c.only).forEach(function(b){var a=c.only[b];e.only[b]=Array.isArray(a)?k(b,a):a&&Array.isArray(a.in)&&!a.last?Object.assign({},a,{in:k(b,a.in)}):a;});}
if(c.xf){e.xf={};Object.keys(c.xf).forEach(function(a){var b=o(a,c.xf[a]);if(b.length)e.xf[a]=b;});if(!a(e.xf))delete e.xf;}
if(c.pv){var g=e.pv=Object.assign({},c.pv),p=function(a,b){return b.every(function(c,d){var b=(a||[])[d];return!b||b.k==="month"||!!b.g||c==="~"||c===""||h(c);});};["r","c","f"].forEach(function(a){if(g[a])g[a]=g[a].map(function(a){if(!a.out||a.g)return a;var b=Object.assign({},a,{out:o(a.k,a.out)});if(!b.out.length)delete b.out;return b;});});if(g.op){g.op=g.op.filter(function(a){return p(g.r,a.slice(a.indexOf(":")+1).split("\u0002"));});if(!g.op.length)delete g.op;}
if(g.so&&typeof g.so.c==="string"&&g.so.c!=="*"&&!p(g.c,g.so.c.slice(g.so.c.indexOf(":")+1).split("\u0002")))delete g.so;}
if(c.tb&&c.tb.cv)e.tb=Object.assign({},c.tb,{cv:c.tb.cv.filter(function(a){return String(a.c).slice(0,2)!=="c:"||h(a.c.slice(2));}).map(function(a){if(typeof a.f!=="string"||a.f.slice(0,2)!=="c:"||h(a.f.slice(2)))return a;a=Object.assign({},a);delete a.f;return a;})});if(c.bk){var f=e.bk=Object.assign({},c.bk),r=function(d){var c=j(d),e=Object.keys(d);if(!a(c))c[b]=d[e[0]];return c;};delete f.fg;if(a(f.mc))f.mc=r(f.mc);if(a(f.pic)){f.pic=j(f.pic);if(!a(f.pic))delete f.pic;}
if(f.hi&&!h(f.hi))f.hi=b;if(f.nt)f.nt=f.nt.map(function(a){return!a.to||h(a.to)?a:Object.assign({},a,{to:b});});if(f.kpi){var n={};["type","form","m","dims","split","title"].forEach(function(a){if(f.kpi[a]!==undefined)n[a]=f.kpi[a];});f.kpi=n;}}
return e;}
function g(b,a){(b||[]).forEach(function(b){if(!Array.isArray(b.mine))return;var c=new Set(a[b.key]||[]);b.mine=b.mine.filter(function(a){return c.has(a);});if(!b.mine.length)delete b.mine;});}
function i(b){var a=new Set();b.forEach(function(c){c=String(c);a.add(c);var b=c.replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim();a.add(b);if(b.length>40){a.add(b.slice(0,40));a.add(b.slice(0,120));}});return function(b){return a.has(String(b));};}
var e={amp:"&",quot:"\"",lt:"<",gt:">",nbsp:"\u00a0"};function f(a){return(String(a||"").match(/\sdata-mb="[^"]*"/g)||[]).map(function(a){return a.slice(10,-1).replace(/&(amp|quot|lt|gt|nbsp);/g,function(b,a){return e[a];});});}
function h(c,d){var a={};Object.keys(c).forEach(function(e){a[e]=c[e].map(function(a,c){return d(a)?a:b+c;});});return a;}
c.handed=d;c.mined=g;c.parts=h;c.telling=i;c.marked=f;return c;})();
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
var isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
function filterRules(ask) {
var FILTER_OLD2 = ask.words.FILTER_OLD, FILTER_READY2 = ask.words.FILTER_READY, FILTER_TIMES2 = ask.words.FILTER_TIMES;
var OF = { month: 1, quarter: 3, year: 12 }, DAYS2 = { day: 1, week: 7 }, DAY = /^(\d{4})-(\d\d)-(\d\d)$/, NONE = "~", MON2 = /^\d{4}-(0[1-9]|1[0-2])$/;
function no(m) {
return +m.slice(0, 4) * 12 + +m.slice(5) - 1;
}
function key(n2) {
var m = n2 % 12 + 1;
return Math.floor(n2 / 12) + "-" + (m < 10 ? "0" : "") + m;
}
function span(v, all, now) {
var ms = (all || []).filter(function(m) {
return MON2.test(m);
}), n2 = OF[v.of], b;
if (!ms.length || !n2) return null;
var top = ms.reduce(function(a, m) {
return m > a ? m : a;
});
if (now && now < top) top = now;
b = Math.floor(no(top) / n2) - (v.back || 0);
return [key((b - v.last + 1) * n2), v.back ? key((b + 1) * n2 - 1) : top];
}
function months(v, all, now) {
var s = span(v, all, now);
return !s ? [] : all.filter(function(m) {
return m >= s[0] && m <= s[1] && (!v.in || v.in.indexOf(m) >= 0);
});
}
function dayAt(y, m, d) {
y -= m <= 2 ? 1 : 0;
var e = Math.floor(y / 400), k = y - e * 400;
return e * 146097 + k * 365 + Math.floor(k / 4) - Math.floor(k / 100) + Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 693900;
}
function long(y, m) {
return dayAt(m > 11 ? y + 1 : y, m % 12 + 1, 1) - dayAt(y, m, 1);
}
function dayNo(t) {
var x = DAY.exec(t), y = x && +x[1], m = x && +x[2], d = x && +x[3];
return x && m > 0 && m < 13 && d > 0 && d <= long(y, m) ? dayAt(y, m, d) : null;
}
function ends(t) {
var n2, y, m;
if (typeof t !== "string") return null;
if (MON2.test(t)) {
y = +t.slice(0, 4);
m = +t.slice(5);
n2 = dayAt(y, m, 1);
return [n2, n2 + long(y, m) - 1];
}
n2 = dayNo(t);
return n2 === null ? null : [n2, n2];
}
function daysOf(x) {
if (typeof x === "number") return [Math.floor(x), Math.floor(x)];
var q = /^(\d{4})-Q([1-4])$/.exec(x || ""), m = q && 3 * q[2];
return q ? [dayAt(+q[1], m - 2, 1), dayAt(+q[1], m, 1) + long(+q[1], m) - 1] : ends(x);
}
function stretch(v, top, now) {
if (v.from || v.to) return [v.from ? ends(v.from)[0] : -Infinity, v.to ? ends(v.to)[1] : Infinity];
var t = now && now < top ? now : top, n2 = DAYS2[v.of], a = ends(t), s;
if (!a) return null;
if (n2) {
a = a[0];
if (n2 === 7) a += 6 - ((a - 2) % 7 + 7) % 7;
a -= (v.back || 0) * n2;
return [a - v.last * n2 + 1, a];
}
s = span(v, [t.slice(0, 7)]);
return s && [ends(s[0])[0], ends(s[1])[1]];
}
function timed(v) {
return isObj(v) && !!(v.last || v.from || v.to);
}
function daily(v) {
return timed(v) && !(v.last && OF[v.of]);
}
function touched(s, all, whole1) {
return !s ? [] : all.filter(function(m) {
var e = ends(m);
return e && (whole1 ? e[0] >= s[0] && e[1] <= s[1] : e[1] >= s[0] && e[0] <= s[1]);
});
}
function sieve(v, o) {
if (Array.isArray(v)) v = { in: v };
if (ask.figure(v)) return function(x) {
x = o.val(x);
return x != null && isFinite(x) && (v.min === void 0 || x >= v.min) && (v.max === void 0 || x <= v.max);
};
if (timed(v)) {
var s = stretch(v, o.top, o.now);
return function(x) {
x = s && daysOf(o.day(x));
return !!x && x[0] >= s[0] && x[0] <= s[1] && (x[1] <= s[1] || OF[v.of] > 1 && !v.back);
};
}
return function(x) {
return fits(v, o.name(x), "");
};
}
function rank(v, rows, o) {
var W = {}, ids =   new Map(), io = { F: {}, rows, months: function() {
return [];
}, val: function(r) {
return o.val(o.at(r));
} }, s, id = function(r) {
var n2 = bare(o.name(o.at(r))), i = ids.get(n2);
if (i === void 0) ids.set(n2, i = ids.size);
return i;
};
W.x = ask.figure(v) ? v : { top: v.top };
io.of = id;
io.by = function() {
return o.by || function() {
return 1;
};
};
s = settle(W, io);
return { kept: s.T.x, ok: ask.figure(v) ? function(r) {
return inside(s.X, function() {
return io.val(r);
});
} : function(r) {
return !!s.F.x[id(r)];
} };
}
function bare(t) {
return t == null || t === "Not given" ? "" : String(t);
}
var TYPED = "Not given\u200B", BOTH = typeof WeakMap === "function" ?   new WeakMap() : null;
function both(all) {
var b;
if (!Array.isArray(all) || !BOTH) return false;
b = BOTH.get(all);
if (!b || b.n !== all.length) BOTH.set(all, b = { n: all.length, is: all.indexOf(TYPED) >= 0 });
return b.is;
}
function called(t, all) {
return bare(t) === "" ? both(all) ? "Not given (empty)" : "Not given" : t === TYPED ? "Not given" : String(t);
}
var AWAY = "~+";
function away(k) {
return typeof k === "string" && k.slice(0, 2) === AWAY ? k.slice(2) : null;
}
function low(t) {
t = String(t == null ? "" : t).toLowerCase();
return t.normalize ? t.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : t;
}
function fits(v, name, none) {
name = bare(name);
var t = low(name || (none === void 0 ? "Not given" : none)).trim();
if (v.in && v.in.some(function(x) {
return bare(x) === name;
}) === !!v.not) return false;
if (v.end && (t.length < low(v.end).length || t.slice(-low(v.end).length) !== low(v.end))) return false;
return !(v.begin && t.indexOf(low(v.begin)) !== 0) && !(v.hold && t.indexOf(low(v.hold)) < 0) && !(v.lack && t.indexOf(low(v.lack)) >= 0);
}
function inside(X, val) {
for (var k in X) {
var x = X[k], v = val(k, x);
if (v == null || !isFinite(v) || v < x.lo || v > x.hi || x.gt !== void 0 && !(v > x.gt)) return false;
}
return true;
}
function some(set) {
if (!Object.keys(set).length) set[NONE] = 1;
return set;
}
function settle(W, io) {
var F = {}, X = {}, late = [], ks = Object.keys(W || {}), exact2 = ask.exact(), add = exact2 && exact2.add ? exact2.add : function(a, b) {
return a + b;
};
Object.keys(io.F || {}).forEach(function(k) {
if (!ks.some(function(w) {
return w === k;
})) F[k] = io.F[k];
});
ks.forEach(function(k) {
var v = W[k], set = {};
if (daily(v)) {
var s = stretch(v, io.top || (v.last ? "" : "x"), io.today);
touched(s, io.months(), !io.top).forEach(function(m) {
if (!v.in || v.in.indexOf(m) >= 0) set[m] = 1;
});
F[k] = some(set);
if (io.top && s) X[k] = { lo: s[0], hi: s[1] + 0.999999 };
return;
}
if (v.last) {
months(v, io.months(), io.now).forEach(function(m) {
set[m] = 1;
});
F[k] = some(set);
return;
}
if (ask.figure(v)) {
if (v.most || v.over) late.push(k);
else X[k] = { lo: v.min === void 0 ? -Infinity : v.min, hi: v.max === void 0 ? Infinity : v.max };
return;
}
if (v.top) late.push(k);
if (v.in || v.begin || v.end || v.hold || v.lack) {
io.names(k).forEach(function(nm, i) {
if (fits(v, nm)) set[i] = 1;
});
F[k] = some(set);
}
});
var F0 = {}, X0 = {}, T = {};
Object.keys(F).forEach(function(k) {
F0[k] = F[k];
});
Object.keys(X).forEach(function(k) {
X0[k] = X[k];
});
if (!late.length) return { F, X, F0, X0, T };
var left = io.rows.filter(function(r) {
for (var k in F) if (!F[k][io.of(r, k)]) return false;
return inside(X, function(m, x) {
return io.val(r, m, x);
});
}), put = [];
late.forEach(function(k) {
var v = W[k];
if (ask.figure(v)) {
var l = left.map(function(r) {
return io.val(r, k);
}).filter(function(x2) {
return x2 != null && isFinite(x2);
}), x = { lo: -Infinity, hi: Infinity };
if (!l.length) x.lo = Infinity;
else if (v.over) x.gt = l.reduce(function(a, b) {
return add(a, b);
}, 0) / l.length;
else {
l.sort(function(a, b) {
return b - a;
});
x.lo = l[Math.min(v.most, l.length) - 1];
T[k] = l.filter(function(n2) {
return n2 >= x.lo;
}).length;
}
put.push(function() {
X[k] = x;
});
return;
}
var tot = {}, by = io.by(v.by || ""), set = {};
left.forEach(function(r) {
var m = io.of(r, k);
tot[m] = add(tot[m] || 0, +by(r) || 0);
});
var ord = Object.keys(tot).sort(function(a, b) {
return tot[b] - tot[a] || +a - +b;
}), last = tot[ord[Math.min(v.top, ord.length) - 1]];
ord.forEach(function(m) {
if (tot[m] >= last) set[m] = 1;
});
T[k] = Object.keys(set).length;
put.push(function() {
F[k] = some(set);
});
});
put.forEach(function(f) {
f();
});
return { F, X, F0, X0, T };
}
function passes(W, io) {
var s = settle(W, io), ks = Object.keys(s.F), xs = Object.keys(s.X).length;
return { T: s.T, ok: function(r) {
for (var i = 0; i < ks.length; i++) if (!s.F[ks[i]][io.of(r, ks[i])]) return false;
return !xs || inside(s.X, function(m, x) {
return io.val(r, m, x);
});
} };
}
function through(W, io) {
var s = passes(W, io);
return { T: s.T, rows: io.rows.filter(s.ok) };
}
function ranking(v) {
return isObj(v) && !!(v.top || v.most || v.over);
}
function ranks(f) {
return Object.keys(f || {}).some(function(k) {
return ranking(f[k]);
});
}
function unranked(v) {
if (!ranking(v)) return v;
var o = {};
Object.keys(v).forEach(function(k) {
if (!{ top: 1, by: 1, most: 1, over: 1 }[k]) o[k] = v[k];
});
return Object.keys(o).length ? o : null;
}
function apiece(f, groups) {
return ranks(f) && !Object.keys(f).some(function(k) {
return ranking(f[k]) && f[k].top && groups.indexOf(k) >= 0;
});
}
function asks(p) {
return p.tn || p.mt && p.mt.k === "walk" ? "every" : ranks(p.f || p.only) ? "before" : "own";
}
var FEW = 1e4;
function running(rows, W, io, of, keys, V) {
var R = io.rules([]), s0 = settle(W, R), F = s0.F0, X = s0.X0, E = ask.exact(), late = Object.keys(W).filter(function(k) {
return ranking(W[k]);
}), day = keys.map(function() {
return [];
}), at2 =   new Map(), out = {}, l = [], n2, i, fine = true, fk = Object.keys(F), xs = Object.keys(X).length;
keys.forEach(function(k, i2) {
at2.set(k, i2);
});
rows.forEach(function(r) {
var d = at2.get(of(r)), a;
if (d === void 0) return;
for (a = 0; a < fk.length; a++) if (!F[fk[a]][R.of(r, fk[a])]) return;
if (!xs || inside(X, function(m, x) {
return R.val(r, m, x);
})) {
day[d].push(l.length);
l.push(r);
}
});
n2 = l.length;
function fill(fn) {
var a = new Float64Array(n2), t = 0, j, v, u;
for (j = 0; j < n2; j++) {
a[j] = v = +fn(l[j]) || 0;
u = Math.round(v * E.S);
if (u / E.S !== v) fine = false;
t += Math.abs(u);
}
if (!(t <= 9007199254740991)) fine = false;
return a;
}
function marks(fn) {
var a = new Uint8Array(n2), j;
if (!fn) return a.fill(1);
for (j = 0; j < n2; j++) if (fn(l[j])) a[j] = 1;
return a;
}
var add = fill(V.one), on = marks(V.on), had = marks(V.has), tops = [], figs = [];
late.forEach(function(k) {
if (W[k].top) {
var ids =   new Map(), m = new Int32Array(n2), by = R.by(W[k].by || ""), x, id;
for (i = 0; i < n2; i++) {
x = R.of(l[i], k);
id = ids.get(x);
if (id === void 0) ids.set(x, id = ids.size);
m[i] = id;
}
tops.push({ n: W[k].top, m, by: fill(by), tot: new Float64Array(ids.size), seen: new Uint8Array(ids.size) });
return;
}
var x9 = fill(function(r) {
var v = R.val(r, k);
return v != null && isFinite(v) ? v : 0;
}), some9 = marks(function(r) {
var v = R.val(r, k);
return v != null && isFinite(v);
}), all = x9.filter(function(v, j) {
return some9[j];
}).sort().filter(function(v, j, a) {
return !j || v !== a[j - 1];
}), ix =   new Map(), g = new Int32Array(n2);
all.forEach(function(v, j) {
ix.set(v, j);
});
for (i = 0; i < n2; i++) g[i] = some9[i] ? ix.get(x9[i]) : -1;
figs.push({ v: W[k], all, g, x: x9, here: [] });
});
if (!fine && n2 <= FEW) {
var so = [], y0 = "";
keys.forEach(function(k, d) {
if (k.slice(0, 4) !== y0) {
y0 = k.slice(0, 4);
so = [];
}
so = so.concat(day[d]).sort(function(a, b) {
return a - b;
});
var rs = through(W, io.rules(so.map(function(j) {
return l[j];
}))).rows;
if (V.on) rs = rs.filter(V.on);
out[k] = rs.length ? V.all(rs) : null;
});
return out;
}
if (fine) {
var whole9 = function(a) {
for (i = 0; i < n2; i++) a[i] = Math.round(a[i] * E.S);
};
whole9(add);
tops.forEach(function(t) {
whole9(t.by);
});
figs.forEach(function(f) {
whole9(f.x);
});
}
var tu = tops.length === 1 ? tops[0].m : new Int32Array(n2), of9 = [0];
tops.forEach(function(t) {
if (tops.length < 2) return;
var ids9 =   new Map(), size9 = t.tot.length, i9;
of9 = [];
for (i = 0; i < n2; i++) {
i9 = tu[i] * size9 + t.m[i];
if (!ids9.has(i9)) {
ids9.set(i9, of9.length);
of9.push(i);
}
tu[i] = ids9.get(i9);
}
});
if (tops.length > 1) tops.forEach(function(t) {
t.of = Int32Array.from(of9, function(j) {
return t.m[j];
});
});
var K = tops.length === 1 ? tops[0].tot.length : tops.length ? of9.length : 1, sum = new Float64Array(K), num = new Int32Array(K), figd = new Int32Array(K), bad = new Uint8Array(n2), yr = null;
function count2(j, w) {
if (!on[j]) return;
var t = tu[j];
sum[t] += w * add[j];
num[t] += w;
if (had[j]) figd[t] += w;
}
function begin() {
sum.fill(0);
num.fill(0);
figd.fill(0);
bad.fill(0);
tops.forEach(function(t) {
t.tot.fill(0);
t.seen.fill(0);
});
figs.forEach(function(f) {
f.here = [];
f.q = f.c = f.n = f.s = 0;
});
}
function enter(j) {
var a, t, f, g;
for (a = 0; a < tops.length; a++) {
t = tops[a];
t.tot[t.m[j]] += t.by[j];
t.seen[t.m[j]] = 1;
}
for (a = 0; a < figs.length; a++) {
f = figs[a];
g = f.g[j];
if (g < 0) {
bad[j]++;
continue;
}
(f.here[g] = f.here[g] || []).push(j);
f.n++;
f.s += f.x[j];
if (g >= f.q) f.c++;
else bad[j]++;
}
if (!bad[j]) count2(j, 1);
}
function size(f, g) {
return f.here[g] ? f.here[g].length : 0;
}
function limit(f) {
if (!f.n) return;
var q = f.q, a, b, m, k;
if (f.v.over) {
m = (fine ? f.s / E.S : f.s) / f.n;
a = 0;
b = f.all.length;
while (a < b) {
k = a + b >> 1;
if (f.all[k] > m) b = k;
else a = k + 1;
}
q = a;
} else {
m = Math.min(f.v.most, f.n);
k = f.c;
while (k < m) k += size(f, --q);
while (k - size(f, q) >= m) k -= size(f, q++);
}
while (f.q < q) {
for (a = f.here[f.q] || [], b = 0; b < a.length; b++) if (!bad[a[b]]++) count2(a[b], -1);
f.c -= size(f, f.q++);
}
while (f.q > q) {
for (a = f.here[--f.q] || [], b = 0; b < a.length; b++) if (!--bad[a[b]]) count2(a[b], 1);
f.c += size(f, f.q);
}
}
function lastOf(t) {
var l9 = [], m = t.tot.length, j, v, p;
for (j = 0; j < m; j++) {
if (!t.seen[j]) continue;
v = t.tot[j];
if (l9.length === t.n && v <= l9[l9.length - 1]) continue;
for (p = l9.length; p > 0 && l9[p - 1] < v; p--) l9[p] = l9[p - 1];
l9[p] = v;
if (l9.length > t.n) l9.pop();
}
t.last = l9.length ? l9[l9.length - 1] : Infinity;
}
keys.forEach(function(k, d) {
if (k.slice(0, 4) !== yr) {
yr = k.slice(0, 4);
begin();
}
for (i = 0; i < day[d].length; i++) enter(day[d][i]);
figs.forEach(limit);
tops.forEach(lastOf);
var s = 0, c = 0, h = 0, t, a;
for (t = 0; t < K; t++) {
if (!num[t]) continue;
for (a = 0; a < tops.length; a++) if (tops[a].tot[tops[a].of ? tops[a].of[t] : t] < tops[a].last) break;
if (a === tops.length) {
s += sum[t];
c += num[t];
h += figd[t];
}
}
out[k] = !c || V.has && !h && !s ? null : fine ? s / E.S : s;
});
return out;
}
function own(rows, f, xf, io, per) {
var fr = {}, said2 = [], dead = [], miss = 0, gone = 0;
Object.keys(f || {}).forEach(function(k) {
if (ask.rule(f[k])) {
fr[k] = f[k];
said2.push(io.label(k) + ": " + io.words(k, f[k]));
return;
}
var set = {}, names2 = [], c = io.col(k), r0 = rows;
f[k].forEach(function(nm) {
var m = io.find(k, nm);
if (m === null) miss++;
else {
set[m] = 1;
names2.push(io.called(k, nm));
}
});
if (!names2.length) {
dead.push(io.label(k));
return;
}
rows = io.once(r0, "own|" + c + ":" + Object.keys(set).sort().join(","), function() {
return r0.filter(function(r) {
return set[r[c]];
});
});
said2.push(io.label(k) + ": " + (names2.length <= 2 ? names2.join(", ") : names2.length + " " + io.many(k)));
});
var ks = Object.keys(fr).filter(io.has).sort(), r1 = rows;
if (per && per.run) return { rows: r1, said: said2, dead, miss, gone, run: function(keys, V) {
var W = {}, gone9 = [];
ks.forEach(function(k) {
W[k] = fr[k];
});
Object.keys(xf || {}).forEach(function(k) {
var c = io.col(k), o = {};
if (k === "month" || !io.has(k)) return;
xf[k].forEach(function(nm) {
var m = io.find(k, nm);
if (m !== null) o[m] = 1;
});
gone9.push(function(r) {
return !o[r[c]];
});
});
if (V.on) gone9.push(V.on);
return running(r1, W, io, per.of, keys, Object.assign({}, V, { on: gone9.length ? function(r) {
for (var i = 0; i < gone9.length; i++) if (!gone9[i](r)) return false;
return true;
} : null }));
} };
if (ks.length) rows = io.once(r1, "rule|" + ks.map(function(k) {
return k + ":" + sig(fr[k]);
}).join(";") + (per === void 0 ? "" : "|" + (per.key || per)), function() {
var W = {}, by = {}, on, at2 = per && per.of ? function(r) {
return per.of(r);
} : function(r) {
return r[per];
};
ks.forEach(function(k) {
var v = per && per.plain ? unranked(fr[k]) : fr[k];
if (v) W[k] = v;
});
if (per === void 0 || per.plain || !ranks(W)) return through(W, io.rules(r1)).rows;
on = r1.map(at2);
r1.forEach(function(r, i) {
(by[on[i]] = by[on[i]] || []).push(r);
});
Object.keys(by).forEach(function(m) {
by[m] = passes(W, io.rules(by[m])).ok;
});
return r1.filter(function(r, i) {
return by[on[i]](r);
});
});
Object.keys(xf || {}).forEach(function(k) {
var out = {}, c = io.col(k), r2 = rows;
if (k === "month" || !io.has(k)) return;
xf[k].forEach(function(nm) {
var m = io.find(k, nm);
if (m !== null) out[m] = 1;
else gone++;
});
if (Object.keys(out).length) rows = io.once(r2, "xf|" + c + ":" + Object.keys(out).sort().join(","), function() {
return r2.filter(function(r) {
return !out[r[c]];
});
});
});
return { rows, said: said2, dead, miss, gone };
}
function times(all, now) {
return FILTER_TIMES2.map(function(t) {
return [t[0], t[1], ask.clean(t[2]), months(t[2], all || [], now).length];
});
}
function ready(top, now) {
var is = !now || now <= top;
return FILTER_READY2.map(function(t) {
return [t[0], !is && FILTER_OLD2[t[0]] || t[1], ask.clean(t[2]), stretch(t[2], top, now)];
});
}
function sig(v) {
v = ask.clean(v);
if (!v) return "";
if (Array.isArray(v)) return JSON.stringify(v.slice().sort());
return JSON.stringify(Object.keys(v).sort().map(function(k) {
return [k, k === "in" ? v[k].slice().sort() : v[k]];
}));
}
function same(a, b) {
return sig(a) === sig(b);
}
return { ends, filters: { TYPED, called, AWAY, away, months, span, period: ask.words.period, fits, bare, settle, through, ranks, apiece, asks, own, goneSaid: ask.words.filterGone, inside, says: ask.words.filterSays, times, dayNo, daysOf, stretch, ready, timed, daily, sieve, rank, sig, same, NONE } };
}
var MON = /^\d{4}-(0[1-9]|1[0-2])$/;
var figure = (v) => v.min !== void 0 || v.max !== void 0 || !!v.most || !!v.over;
var filterGone = (n2) => n2 + (n2 === 1 ? " value it leaves out is" : " values it leaves out are") + " not in this data";
var FILTER_TIMES = [["m0", "This month", { last: 1, of: "month" }], ["m1", "Last month", { last: 1, of: "month", back: 1 }], ["m3", "Last 3 months", { last: 3, of: "month" }], ["q0", "This quarter", { last: 1, of: "quarter" }], ["y0", "This year so far", { last: 1, of: "year" }], ["y1", "Last year", { last: 1, of: "year", back: 1 }]];
var DAYS = [["d0", "Today", { last: 1, of: "day" }], ["d1", "Yesterday", { last: 1, of: "day", back: 1 }], ["w0", "This week", { last: 1, of: "week" }], ["w1", "Last week", { last: 1, of: "week", back: 1 }], ["d7", "Last 7 days", { last: 7, of: "day" }]];
var withDays = () => DAYS.concat(FILTER_TIMES.slice(0, 4), [["q1", "Last quarter", { last: 1, of: "quarter", back: 1 }]], FILTER_TIMES.slice(4));
var FILTER_READY =   withDays();
var FILTER_OLD = { d0: "Newest day", d1: "The day before" };
function period(all, on, say2) {
let ms = all.filter((m) => on && on[m]);
if (!ms.length) ms = all;
if (!ms.length) return "";
const a = all.indexOf(ms[0]), b = all.indexOf(ms[ms.length - 1]);
if (ms.length === b - a + 1) return say2(ms[0]) + (b > a ? " to " + say2(ms[ms.length - 1]) : "");
return ms.length <= 4 ? ms.map(say2).join(", ") : ms.length + " months";
}
function named(l, o) {
const n2 = l.map((x) => x === "" ? "Not given" : o.name ? o.name(x) : x);
return n2.length > 2 ? n2.length + " chosen" : n2.join(", ");
}
function timeOf(v, old) {
const t = FILTER_READY.filter((x) => x[2].last === v.last && x[2].of === v.of && (x[2].back || 0) === (v.back || 0))[0];
return t ? old && FILTER_OLD[t[0]] || t[1] : "Last " + v.last + " " + v.of + "s";
}
var ties = (n2, o) => o.kept > n2 ? ", " + o.kept + " with ties" : "";
function filterSays(v, o) {
const num = o.num || String, out = [];
if (Array.isArray(v)) return named(v, o);
if (v.last) return timeOf(v, o.old) + (v.in ? ", " + named(v.in, { name: o.month }) : "");
if (v.from || v.to) {
const say2 = (t) => MON.test(t) ? (o.month || String)(t) : (o.day || String)(t);
let a = v.from && say2(v.from);
const z = v.to && say2(v.to);
a = !z ? "from " + a : !a ? "up to " + z : a === z ? a : a + " to " + z;
return a + (v.in ? ", " + named(v.in, { name: o.month }) : "");
}
if (v.over) return "above average";
if (v.most) return "the " + v.most + " largest" + ties(v.most, o);
if (figure(v)) return v.max === void 0 ? "at least " + num(v.min) : v.min === void 0 ? "at most " + num(v.max) : num(v.min) + " to " + num(v.max);
if (v.top) out.push("the " + v.top + " largest" + (v.by && o.by && o.by(v.by) ? " by " + o.by(v.by) : "") + ties(v.top, o));
if (v.begin) out.push("begins with \u201C" + v.begin + "\u201D");
if (v.end) out.push("ends with \u201C" + v.end + "\u201D");
if (v.hold) out.push("contains \u201C" + v.hold + "\u201D");
if (v.lack) out.push("does not contain \u201C" + v.lack + "\u201D");
if (v.in) out.push((v.not ? "all but " : "") + named(v.in, o));
return out.join(", ");
}
var names = {
cutFiltersFilterSaidWords: { filterRules, filterGone, period, filterSays, FILTER_TIMES, FILTER_READY, FILTER_OLD }
};
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/filters-filter-said-words.ts", "carried": ["cutFiltersFilterSaidWords"], "dropped": [], "where": [] });
})();
PORTAL.filters=(function(){var p={month:1,quarter:3,year:12},n={day:1,week:7},g=/^\d{4}-(0[1-9]|1[0-2])$/,o=/^[\w~-]{1,40}$/;function e(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function k(b){var a={};return(Array.isArray(b)?b:[]).filter(function(a){return a!=null&&typeof a!=="object";}).map(String).filter(function(b){if(a["$"+b])return false;return(a["$"+b]=1);});}
function a(a,c,b){a=typeof a==="number"?Math.round(a):NaN;return a>=c?Math.min(a,b):0;}
function q(a){return typeof a==="string"?a.replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,80):"";}
function d(a){return typeof a==="number"&&isFinite(a);}
function i(b){if(Array.isArray(b)){b=k(b);return b.length?b:null;}
if(!e(b))return null;var f={},h=k(b.in);if(p[b.of]&&a(b.last,1,60)){f={last:a(b.last,1,60),of:b.of};if(a(b.back,1,60))f.back=a(b.back,1,60);h=h.filter(function(a){return g.test(a);});if(h.length)f.in=h;return f;}
if(n[b.of]&&a(b.last,1,400)){f={last:a(b.last,1,400),of:b.of};if(a(b.back,1,400))f.back=a(b.back,1,400);return l(f,h);}
if(c(b.from)||c(b.to)){var i=c(b.from),j=c(b.to);if(i&&j&&i[0]>j[0]){f.from=b.to;f.to=b.from;}else{if(i)f.from=b.from;if(j)f.to=b.to;}return l(f,h);}
if(b.over)return{over:1};if(a(b.most,1,1000))return{most:a(b.most,1,1000)};if(d(b.min)||d(b.max)){if(d(b.min))f.min=b.min;if(d(b.max))f.max=b.max;if(f.min>f.max)f={min:b.max,max:b.min};return f;}
if(h.length)f.in=h;if(h.length&&b.not)f.not=1;["begin","end","hold","lack"].forEach(function(c){var a=q(b[c]);if(a)f[c]=a;});if(a(b.top,1,100)){f.top=a(b.top,1,100);if(typeof b.by==="string"&&o.test(b.by))f.by=b.by;}
var m=Object.keys(f);return!m.length?null:m.length===1&&f.in?f.in:f;}
function l(b,a){a=a.filter(function(a){return g.test(a);});if(a.length)b.in=a;return b;}
function m(a){return e(a);}
function j(a){return e(a)&&(a.min!==undefined||a.max!==undefined||!!a.most||!!a.over);}
var h=PORTAL.cutFiltersFilterSaidWords,f=h.filterRules({words:h,exact:function(){var a=PORTAL.exact;return a?{S:a.S,add:a.add}:null;},clean:i,rule:m,figure:j}),c=f.ends,b=f.filters;b.clean=i;b.rule=m;b.figure=j;return b;})();
