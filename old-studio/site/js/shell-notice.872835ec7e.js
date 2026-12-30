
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
var NOTICE_FRAMES = {
ntSpike: "{t}: {m} jumped to {v}, {p} above the average of {b}.",
ntDip: "{t}: {m} dropped to {v}, {p} below the average of {b}.",
ntHigh: "{t}: {m} is a record, {v}, the highest of {c}.",
ntLow: "{t}: {m} is a record low, {v}, the lowest of {c}.",
ntBreakUp: "{t}: a rise of {c} broke in {m}, down to {v}.",
ntBreakDown: "{t}: a fall of {c} broke in {m}, up to {v}.",
ntBd: "the {n} days before",
ntBw: "the {n} weeks before",
ntBm: "the {n} months before",
ntBq: "the {n} quarters before",
ntBy: "the {n} years before",
ntCd: "{n} days",
ntCw: "{n} weeks",
ntCm: "{n} months",
ntCq: "{n} quarters",
ntCy: "{n} years",
ntQ: "Q",
ntW: "W"
};
var FRAME_OF = { spike: "ntSpike", dip: "ntDip", high: "ntHigh", low: "ntLow", breakUp: "ntBreakUp", breakDown: "ntBreakDown" };
var isObj = (v) => !!v && typeof v === "object" && !Array.isArray(v);
var txt = (v, n2) => String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n2);
var fill = (fr, map) => String(fr || "").replace(/\{(\w+)\}/g, (_, k) => map[k] != null ? String(map[k]) : "");
function pct(x, lang) {
const n2 = Math.round(Math.abs(x) * 100);
return lang === "fr" ? n2 + "\xA0%" : n2 + "%";
}
function noticeSay(x, t, o) {
if (!x || !isObj(x)) return "";
const key = FRAME_OF[x.kind || x.k];
if (!key) return "";
const frame = (k) => o && o.frames && isObj(o.frames) && typeof o.frames[k] === "string" && o.frames[k] ? o.frames[k] : NOTICE_FRAMES[k];
const fr = frame(key), g = /^[dwqy]$/.test(x.g) ? x.g : "m";
let mn = x.m;
if (x.key && o && typeof o.month === "function") {
try {
mn = o.month(x.key) || mn;
} catch (e) {
}
}
if (o && typeof o.t === "function") mn = o.t(mn);
if (x.g === "q" || x.g === "w") mn = String(mn).replace(x.g === "q" ? /^Q(?=[1-4]( |$))/ : /^W(?=\d)/, frame(x.g === "q" ? "ntQ" : "ntW"));
return fill(fr, { t: txt(t, 80), m: txt(mn, 40), v: x.v, p: x.p != null ? pct(x.p, o && o.lang) : "", n: x.n, b: fill(frame("ntB" + g), { n: x.n }), c: fill(frame("ntC" + g), { n: x.n }) });
}
var names = { cutNoticeSentenceLanguage: { NOTICE_FRAMES, noticeSay } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/notice-sentence-language.ts", "carried": ["cutNoticeSentenceLanguage"], "dropped": [], "where": [] });
})();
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
var NOTICE_KINDS = ["spike", "dip", "high", "low", "breakUp", "breakDown"];
var SD = 2.5;
var AWAY = 0.2;
var RUN = 3;
var REC = 5;
var BEFORE = 3;
var HALF = 0.5;
var USUAL = 2;
var SHARE = 10;
function isObj(v) {
return !!v && typeof v === "object" && !Array.isArray(v);
}
function num(v) {
return typeof v === "number" && isFinite(v) ? v : null;
}
function txt(v, n) {
return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 120);
}
function series(F) {
if (!isObj(F) || !isObj(F.tot) || !Array.isArray(F.tot.v) || !Array.isArray(F.months)) return null;
var v = F.tot.v.map(num), s = Array.isArray(F.tot.s) ? F.tot.s : [], names2 = Array.isArray(F.names) ? F.names : F.months;
return { v, s, names: names2, months: F.months.map(String) };
}
function noticeFind(F) {
return still(F) && findAt(F, true) || findAt(F, false);
}
function still(F) {
return isObj(F) && F.late === 1 && !!F.up;
}
function findAt(F, now) {
var S = series(F), n = S ? S.v.length - 1 : -1, x = !S ? null : now ? finds(S, n, true) : finds(S, n - (F.late > 0 ? F.late : 0));
if (x && /^[dwqy]$/.test(F.g)) x.g = F.g;
return x;
}
function finds(S, L, waits) {
var v = S.v, then = v.slice(L + 1).filter(function(y) {
return y != null;
});
if (L < BEFORE || v[L] == null) return null;
var prev = v.slice(0, L).filter(function(x2) {
return x2 != null;
});
if (prev.length < BEFORE) return null;
var at = { m: txt(S.names[L], 40), v: txt(S.s[L] != null ? S.s[L] : v[L], 40) }, x = v[L];
var mu = prev.reduce(function(a, b) {
return a + b;
}, 0) / prev.length;
var sd = Math.sqrt(prev.reduce(function(a, b) {
return a + (b - mu) * (b - mu);
}, 0) / prev.length);
var side = Math.abs(mu) >= HALF * prev.reduce(function(a, b) {
return a + Math.abs(b);
}, 0) / prev.length;
if (mu !== 0 && side && !(waits && x < mu) && Math.abs(x - mu) > SD * sd && Math.abs(x - mu) / Math.abs(mu) >= AWAY)
return { kind: x > mu ? "spike" : "dip", m: at.m, v: at.v, p: (x - mu) / Math.abs(mu), n: prev.length };
if (prev.length >= REC) {
if (x > Math.max.apply(null, prev) && !then.some(function(y) {
return y > x;
})) return { kind: "high", m: at.m, v: at.v, p: 0, n: prev.length + 1 };
if (!waits && x < Math.min.apply(null, prev) && !then.some(function(y) {
return y < x;
})) return { kind: "low", m: at.m, v: at.v, p: 0, n: prev.length + 1 };
}
var dir = 0, run = 0;
for (var i = L - 1; i > 0; i--) {
if (v[i] == null || v[i - 1] == null || v[i] === v[i - 1]) break;
var d = v[i] > v[i - 1] ? 1 : -1;
if (dir && d !== dir) break;
dir = d;
run++;
}
if (run >= RUN && v[L - 1] != null && v[L] !== v[L - 1] && (v[L] > v[L - 1] ? 1 : -1) === -dir && !(waits && dir > 0))
return { kind: dir > 0 ? "breakUp" : "breakDown", m: at.m, v: at.v, p: 0, n: run + 1 };
return null;
}
function noticePick(F, time) {
return still(F) && pickAt(F, time, true) || pickAt(F, time, false);
}
function pickAt(F, time, now) {
var w = findAt(F, now);
if (w && time) return w;
var best = null;
if (isObj(F) && Array.isArray(F.rows)) F.rows.forEach(function(r) {
if (!isObj(r) || !Array.isArray(r.v) || r.v.length !== (F.months || []).length) return;
var x = findAt({ months: F.months, names: F.names, late: F.late, tot: { v: r.v, s: r.s } }, now);
if (!x) return;
x.who = txt(r.n, 60);
if (!best || NOTICE_KINDS.indexOf(x.kind) < NOTICE_KINDS.indexOf(best.kind) || x.kind === best.kind && (Math.abs(x.p) > Math.abs(best.p) || Math.abs(x.p) === Math.abs(best.p) && x.n > best.n)) best = x;
});
return best || w;
}
function into(s, g) {
var y = +s.slice(0, 4), m = +s.slice(5, 7), d = s.length > 7 ? +s.slice(8, 10) : 0, n = m === 2 ? y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 29 : 28 : m === 4 || m === 6 || m === 9 || m === 11 ? 30 : 31;
if (g === "w") {
var a = m < 3 ? y - 1 : y, w = (a + Math.floor(a / 4) - Math.floor(a / 100) + Math.floor(a / 400) + [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4][m - 1] + d + 6) % 7;
return [0, w, 6 - w];
}
return [g === "q" ? 2 - (m - 1) % 3 : g === "y" ? 12 - m : 0, d || n, d ? n - d : 0];
}
function further(a, b) {
return a[0] < b[0] || a[0] === b[0] && a[2] < b[2];
}
function whole2(a) {
return a[0] === 0 && a[2] === 0;
}
function asEarly(a, b) {
return !whole2(a) && (a[0] > b[0] || a[0] === b[0] && (a[1] <= b[1] || a[2] >= b[2]));
}
function noticeOver(stamps, g, periods) {
var P = periods, far = {}, ks, l, n;
(stamps || []).forEach(function(given) {
var s = String(given == null ? "" : given);
if (!/^\d{4}-\d\d(-\d\d)?$/.test(s) || s.length < 8 && (g === "w" || g === "d")) return;
var k = P.key(s, g), i = into(s, g);
if (!far[k] || further(i, far[k])) far[k] = i;
});
ks = Object.keys(far).sort();
if (!ks.length) return null;
l = ks.pop();
if (g === "d" || whole2(far[l])) return l;
n = ks.filter(function(k) {
return asEarly(far[k], far[l]);
}).length;
return n >= USUAL && n * SHARE >= ks.length ? l : ks.length ? ks[ks.length - 1] : "";
}
var names = { cutNoticeCountsSpikeRecord: { NOTICE_KINDS, noticeFind, noticePick, noticeOver } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/notice-counts-spike-record.ts", "carried": ["cutNoticeCountsSpikeRecord"], "dropped": [], "where": [] });
})();
(function(){"use strict";var a=typeof window!=="undefined"?window:globalThis;a.PORTAL=a.PORTAL||{};var h=a.PORTAL.cutNoticeCountsSpikeRecord.NOTICE_KINDS;var g=a.PORTAL.cutNoticeSentenceLanguage.NOTICE_FRAMES;function l(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function q(a,b){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b||120);}
function j(b){return a.PORTAL.cutNoticeCountsSpikeRecord.noticeFind.apply(this,arguments);}
function e(b,c){return a.PORTAL.cutNoticeCountsSpikeRecord.noticePick.apply(this,arguments);}
function o(c,b){return a.PORTAL.cutNoticeCountsSpikeRecord.noticeOver(c,b,{key:function(c,b){return a.PORTAL.periods.key(c,b);}});}
function f(d,c,b){return a.PORTAL.cutNoticeSentenceLanguage.noticeSay.apply(this,arguments);}
function p(a){return l(a)&&((Array.isArray(a.dims)&&a.dims[0]==="month")||/^(line|area)$/.test(String(a.form||""))&&!(Array.isArray(a.dims)&&a.dims.length&&a.dims[0]!=="month"));}
var d={KINDS:h,FRAMES:g,find:j,pick:e,over:o,timed:p,say:f};var c={spike:"M4 17l5-5 3 3 8-8",dip:"M4 7l5 5 3-3 8 8",high:"M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16.2 6.6 19.2l1.3-6L3.4 9.2l6-.6z",low:"M12 21l2.6-5.6 6-.6-4.5-4 1.3-6L12 7.8 6.6 4.8l1.3 6-4.5 4 6 .6z",breakUp:"M4 18l6-6 4 3 6-8",breakDown:"M4 6l6 6 4-3 6 8"};function b(c,b){var a=document.createElement(c);if(b)a.className=b;return a;}
function k(d){var b="http://www.w3.org/2000/svg",a=document.createElementNS(b,"svg"),c=document.createElementNS(b,"path");a.setAttribute("viewBox","0 0 24 24");a.setAttribute("aria-hidden","true");c.setAttribute("d",d);a.appendChild(c);return a;}
function i(a){if(!a||!a.classList)return;var b=a.querySelector(":scope > .nt-say");if(b)b.remove();Array.prototype.slice.call(a.classList).forEach(function(b){if(/^nt-/.test(b))a.classList.remove(b);});}
function n(f,g){var a=b("span","nt-l nt-l-"+f),d=b("span","nt-mk");d.appendChild(k(c[f]||c.spike));a.appendChild(d);var e=b("span","nt-t");e.textContent=g;a.appendChild(e);return a;}
function m(t,g,c){if(typeof document==="undefined"||!Array.isArray(g))return 0;c=c||{};var s=c.where==="slides"?"slides":"dashboards";var h=a.PORTAL.core,p=!h||!h.allowed||h.allowed("notice",s),l=0;g.forEach(function(a){if(a&&a.node)i(a.node);});if(!p)return 0;var d=g.map(function(a){var b=null;try{b=a&&typeof a.F==="function"?a.F():a&&a.F;}catch(a){b=null;}return b;});function o(a){return!!g[a].time||!!(d[a]&&d[a].time);}
var k={};d.forEach(function(a){if(a&&Array.isArray(a.months))a.months.forEach(function(b,c){k[b]=Array.isArray(a.names)?a.names[c]:b;});});function r(){var b=a.PORTAL.shell,f=b&&b.lang&&b.lang.now?b.lang.now():c.lang,e=a.PORTAL.register,d=e&&e.reg&&e.reg.frames;return{lang:f,frames:d?d[f]||d.en:c.frames,t:c.t,month:function(a){return k[a]||a;}};}
var j=d.map(function(a,b){return e(a,o(b));}),m={};[true,false].forEach(function(a){j.forEach(function(b,d){if(!b||o(d)!==a)return;var c=[b.who||"",b.kind,b.m,b.v,b.n].join("|");if(m[c])j[d]=null;else m[c]=1;});});g.forEach(function(e,o){if(!e||!e.node||!e.node.isConnected)return;var g=j[o],d=null;if(!g)return;d=b("p","nt-say");d.setAttribute("role","note");d.setAttribute("translate","no");e.node.classList.add("nt-on","nt-"+g.kind);d.appendChild(n(g.kind,""));var h=a.PORTAL.shell,m=d.querySelector(".nt-t");function k(){var a=q(e.name,80)||"This chart";if(typeof c.t==="function"&&!(e.own&&e.name))a=c.t(a,e.node);m.textContent=f(g,g.who||a,r());d.title=d.textContent;}
if(h&&h.lang&&h.lang.told)h.lang.told(d,k);else k();var i=e.node.querySelector(":scope > .panel-head");if(i)i.after(d);else e.node.insertBefore(d,e.node.firstChild);l++;});return l;}
d.lay=m;d.MARK=c;a.PORTAL.notice=d;})();
