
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
(function(){"use strict";var a=typeof window!=="undefined"?window:globalThis;a.PORTAL=a.PORTAL||{};var f=["spike","dip","high","low","breakUp","breakDown"];var u=2.5,p=0.2,t=3,s=5,i=3,r=0.5,w=2,v=10;var q=a.PORTAL.cutNoticeSentenceLanguage.NOTICE_FRAMES;function b(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function F(a){return typeof a==="number"&&isFinite(a)?a:null;}
function e(a,b){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b||120);}
function H(a){if(!b(a)||!b(a.tot)||!Array.isArray(a.tot.v)||!Array.isArray(a.months))return null;var e=a.tot.v.map(F),d=Array.isArray(a.tot.s)?a.tot.s:[],c=Array.isArray(a.names)?a.names:a.months;return{v:e,s:d,names:c,months:a.months.map(String)};}
function z(a){return n(a)&&c(a,true)||c(a,false);}
function n(a){return b(a)&&a.late===1&&!!a.up;}
function c(b,e){var a=H(b),d=a?a.v.length-1:-1,c=!a?null:e?j(a,d,true):j(a,d-(b.late>0?b.late:0));if(c&&/^[dwqy]$/.test(b.g))c.g=b.g;return c;}
function j(k,b,o){var a=k.v,n=a.slice(b+1).filter(function(a){return a!=null;});if(b<i||a[b]==null)return null;var c=a.slice(0,b).filter(function(a){return a!=null;});if(c.length<i)return null;var g={m:e(k.names[b],40),v:e(k.s[b]!=null?k.s[b]:a[b],40)},f=a[b];var d=c.reduce(function(a,b){return a+b;},0)/c.length;var q=Math.sqrt(c.reduce(function(b,a){return b+(a-d)*(a-d);},0)/c.length);var v=Math.abs(d)>=r*c.reduce(function(a,b){return a+Math.abs(b);},0)/c.length;if(d!==0&&v&&!(o&&f<d)&&Math.abs(f-d)>u*q&&Math.abs(f-d)/Math.abs(d)>=p)
return{kind:f>d?"spike":"dip",m:g.m,v:g.v,p:(f-d)/Math.abs(d),n:c.length};if(c.length>=s){if(f>Math.max.apply(null,c)&&!n.some(function(a){return a>f;}))return{kind:"high",m:g.m,v:g.v,p:0,n:c.length+1};if(!o&&f<Math.min.apply(null,c)&&!n.some(function(a){return a<f;}))return{kind:"low",m:g.m,v:g.v,p:0,n:c.length+1};}
var j=0,l=0;for(var h=b-1;h>0;h--){if(a[h]==null||a[h-1]==null||a[h]===a[h-1])break;var m=a[h]>a[h-1]?1:-1;if(j&&m!==j)break;j=m;l++;}
if(l>=t&&a[b-1]!=null&&a[b]!==a[b-1]&&(a[b]>a[b-1]?1:-1)===-j&&!(o&&j>0))
return{kind:j>0?"breakUp":"breakDown",m:g.m,v:g.v,p:0,n:l+1};return null;}
function k(a,b){return n(a)&&l(a,b,true)||l(a,b,false);}
function l(d,i,h){var g=c(d,h);if(g&&i)return g;var a=null;if(b(d)&&Array.isArray(d.rows))d.rows.forEach(function(i){if(!b(i)||!Array.isArray(i.v)||i.v.length!==(d.months||[]).length)return;var g=c({months:d.months,names:d.names,late:d.late,tot:{v:i.v,s:i.s}},h);if(!g)return;g.who=e(i.n,60);if(!a||f.indexOf(g.kind)<f.indexOf(a.kind)||(g.kind===a.kind&&(Math.abs(g.p)>Math.abs(a.p)||(Math.abs(g.p)===Math.abs(a.p)&&g.n>a.n))))a=g;});return a||g;}
function C(e,f){var b=+e.slice(0,4),a=+e.slice(5,7),d=e.length>7?+e.slice(8,10):0,g=a===2?(b%4===0&&(b%100!==0||b%400===0)?29:28):a===4||a===6||a===9||a===11?30:31;if(f==="w"){var c=a<3?b-1:b,h=(c+Math.floor(c/4)-Math.floor(c/100)+Math.floor(c/400)+[0,3,2,5,0,3,5,1,4,6,2,4][a-1]+d+6)%7;return[0,h,6-h];}
return[f==="q"?2-(a-1)%3:f==="y"?12-a:0,d||g,d?g-d:0];}
function A(a,b){return a[0]<b[0]||(a[0]===b[0]&&a[2]<b[2]);}
function o(a){return a[0]===0&&a[2]===0;}
function x(a,b){return!o(a)&&(a[0]>b[0]||(a[0]===b[0]&&(a[1]<=b[1]||a[2]>=b[2])));}
function G(h,e){var g=a.PORTAL.periods,c={},b,d,f;(h||[]).forEach(function(a){a=String(a==null?"":a);if(!/^\d{4}-\d\d(-\d\d)?$/.test(a)||(a.length<8&&(e==="w"||e==="d")))return;var b=g.key(a,e),d=C(a,e);if(!c[b]||A(d,c[b]))c[b]=d;});b=Object.keys(c).sort();if(!b.length)return null;d=b.pop();if(e==="d"||o(c[d]))return d;f=b.filter(function(a){return x(c[a],c[d]);}).length;return f>=w&&f*v>=b.length?d:b.length?b[b.length-1]:"";}
function m(d,c,b){return a.PORTAL.cutNoticeSentenceLanguage.noticeSay.apply(this,arguments);}
function I(a){return b(a)&&((Array.isArray(a.dims)&&a.dims[0]==="month")||/^(line|area)$/.test(String(a.form||""))&&!(Array.isArray(a.dims)&&a.dims.length&&a.dims[0]!=="month"));}
var h={KINDS:f,FRAMES:q,find:z,pick:k,over:G,timed:I,say:m};var g={spike:"M4 17l5-5 3 3 8-8",dip:"M4 7l5 5 3-3 8 8",high:"M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16.2 6.6 19.2l1.3-6L3.4 9.2l6-.6z",low:"M12 21l2.6-5.6 6-.6-4.5-4 1.3-6L12 7.8 6.6 4.8l1.3 6-4.5 4 6 .6z",breakUp:"M4 18l6-6 4 3 6-8",breakDown:"M4 6l6 6 4-3 6 8"};function d(c,b){var a=document.createElement(c);if(b)a.className=b;return a;}
function B(d){var b="http://www.w3.org/2000/svg",a=document.createElementNS(b,"svg"),c=document.createElementNS(b,"path");a.setAttribute("viewBox","0 0 24 24");a.setAttribute("aria-hidden","true");c.setAttribute("d",d);a.appendChild(c);return a;}
function y(a){if(!a||!a.classList)return;var b=a.querySelector(":scope > .nt-say");if(b)b.remove();Array.prototype.slice.call(a.classList).forEach(function(b){if(/^nt-/.test(b))a.classList.remove(b);});}
function E(e,f){var a=d("span","nt-l nt-l-"+e),b=d("span","nt-mk");b.appendChild(B(g[e]||g.spike));a.appendChild(b);var c=d("span","nt-t");c.textContent=f;a.appendChild(c);return a;}
function D(r,f,b){if(typeof document==="undefined"||!Array.isArray(f))return 0;b=b||{};var q=b.where==="slides"?"slides":"dashboards";var g=a.PORTAL.core,o=!g||!g.allowed||g.allowed("notice",q),j=0;f.forEach(function(a){if(a&&a.node)y(a.node);});if(!o)return 0;var c=f.map(function(a){var b=null;try{b=a&&typeof a.F==="function"?a.F():a&&a.F;}catch(a){b=null;}return b;});function n(a){return!!f[a].time||!!(c[a]&&c[a].time);}
var i={};c.forEach(function(a){if(a&&Array.isArray(a.months))a.months.forEach(function(b,c){i[b]=Array.isArray(a.names)?a.names[c]:b;});});function p(){var c=a.PORTAL.shell,f=c&&c.lang&&c.lang.now?c.lang.now():b.lang,e=a.PORTAL.register,d=e&&e.reg&&e.reg.frames;return{lang:f,frames:d?d[f]||d.en:b.frames,t:b.t,month:function(a){return i[a]||a;}};}
var h=c.map(function(a,b){return k(a,n(b));}),l={};[true,false].forEach(function(a){h.forEach(function(b,d){if(!b||n(d)!==a)return;var c=[b.who||"",b.kind,b.m,b.v,b.n].join("|");if(l[c])h[d]=null;else l[c]=1;});});f.forEach(function(f,o){if(!f||!f.node||!f.node.isConnected)return;var g=h[o],c=null;if(!g)return;c=d("p","nt-say");c.setAttribute("role","note");c.setAttribute("translate","no");f.node.classList.add("nt-on","nt-"+g.kind);c.appendChild(E(g.kind,""));var i=a.PORTAL.shell,n=c.querySelector(".nt-t");function l(){var a=e(f.name,80)||"This chart";if(typeof b.t==="function"&&!(f.own&&f.name))a=b.t(a,f.node);n.textContent=m(g,g.who||a,p());c.title=c.textContent;}
if(i&&i.lang&&i.lang.told)i.lang.told(c,l);else l();var k=f.node.querySelector(":scope > .panel-head");if(k)k.after(c);else f.node.insertBefore(c,f.node.firstChild);j++;});return j;}
h.lay=D;h.MARK=g;a.PORTAL.notice=h;})();
