
PORTAL.names=(function(){"use strict";var i=/^-?\d*\.?\d+(?:e[-+]?\d+)?$/i,u=/^(-?)([^\d\s.,:%-]{1,4}) ?(\d[\d,]*(?:\.\d+)?|\.\d+)$/,t=/^(-?)(\d+):([0-5]\d)(?::([0-5]\d))?$/,g=null,k=new Map();function a(b,a){return Object.prototype.hasOwnProperty.call(b,a);}
function A(c){if(!g){g={};var b=PORTAL.SIGNS||{};Object.keys(b).forEach(function(a){g[a]=1;g[String(b[a]).trim().toUpperCase()]=1;});}return a(g,c.toUpperCase());}
function I(b){var a;if(i.test(b))return{v:+b,s:""};if(/%$/.test(b))return i.test(b.slice(0,-1))?{v:f(+b.slice(0,-1)/100),s:"%"}:null;if((a=u.exec(b))&&A(a[2])&&(a[3].indexOf(",")<0||/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(a[3])))return{v:+(a[1]+a[3].replace(/,/g,"")),s:a[2].toUpperCase()};a=t.exec(b);if(!a)return null;b=(a[1]?-1:1)*(+a[2]*3600+a[3]*60+(+a[4]||0))/86400;return{v:f(b),x:b,s:":"};}
function b(a){a=String(a==null?"":a);if(a.length>40||!/\d/.test(a))return null;var b=k.get(a);if(b===undefined){if(k.size>20000)k.clear();k.set(a,b=I(a));}return b;}
function h(c){var a=b(c);return a?a.v:null;}
function l(c){var a=b(c);return a?a.s:null;}
function f(a){return+a.toPrecision(15);}
function d(c){var b=c*86400,a=Math.round(b);return a&&Math.abs(a)<1e9&&Math.abs(b-a)<=1e-14*Math.abs(a)?"s"+a:String(f(c));}
function r(b,c){var g=PORTAL.sources,e,a;b=String(b==null?"":b);if(/%$/.test(b))return i.test(b.slice(0,-1))?b:null;if(!c||!/^(cur|dur|pct)$/.test(c.k)||!i.test(b))return null;e=f(+b);if(c.k==="pct")return String(f(e*100))+"%";a=g&&g.figWords?g.figWords(e,c):null;if(a&&c.k==="cur"&&c.th!==0)a=a.replace(/\d+/,function(a){return a.replace(/\B(?=(\d{3})+$)/g,",");});return a&&h(a)!==null&&d(h(a))===d(e)&&l(a)?a:null;}
function x(c){var a=b(c);return a?a.s===":"?String(a.x):String(f(a.v)):String(c);}
function B(g,f,h){var a=null,e=false,d=9;(g||[]).forEach(function(g){var c=b(g),f;if(!c||!c.s)return;if(a===null)a=c.s;else if(a!==c.s)e=true;f=String(g).indexOf(".");d=Math.min(d,f<0?0:String(g).length-f-1);});if(a===null||e)return null;var c={s:a};if(a!=="%"&&a!==":"){c.d=f==null?d:f;if(h===0)c.th=0;}return c;}
function n(d,a){if(!a||!a.s)return null;if(a.s==="%")return String(f(d*100))+"%";var b=PORTAL.SIGNS||{},c=Object.keys(b).filter(function(c){return String(b[c]).trim().toUpperCase()===a.s;})[0]||a.s;return r(String(d),a.s===":"?{k:"dur"}:a.th===0?{k:"cur",cur:c,d:a.d,th:0}:{k:"cur",cur:c,d:a.d});}
var s=/^0\d+$/;var v=5000;function z(m,l,f,c,o){var j={},g=[],k={},i={},h={};f=f||{};(m||[]).concat(f.x||[]).forEach(function(a){i["$"+a]=1;});c=f.s?f:c||{};(l||[]).forEach(function(e){var c;j["$"+e]=1;if(!a(i,"$"+e)&&(c=b(e)))h[d(c.v)]=1;});(f.x||[]).concat(m||[]).forEach(function(f){var e;if(a(j,"$"+f)||a(k,"$"+f))return;k["$"+f]=1;e=b(f);if(e&&l===null)g.push(f);else if(e&&!a(h,d(e.v))&&n(e.x===undefined?e.v:e.x,c)!==f&&!(o&&!e.s&&String(+f)===f))g.push(f);});var e={};if(c.s){e.s=c.s;if(c.d!=null)e.d=c.d;if(c.th===0)e.th=0;}if(g.length)e.x=g.slice(-v);return e.s||e.x?e:null;}
function F(o,t,e,f){var m={},r={},g={},j={},c={},k={},i={},l={},h={};var q=function(h,g,e,c,f){(h||[]).forEach(function(j){var i=b(j),h;g["$"+j]=1;if(!i)return;h=d(i.v);if(i.s){if(!a(e,i.s+"|"+h))e[i.s+"|"+h]=j;}else if(!a(f,h))f[h]=j;if(!a(c,h))c[h]=j;else if(c[h]!==j)c[h]=null;});};q(t,m,g,c,i);if(e&&f)q(f.x,r,j,k,l);var p={};o.forEach(function(a){p["$"+a]=1;});if(e&&e!=="list")o.forEach(function(e){var c=b(e),a;if(!c)return;a=d(c.v);h[a]=(h[a]||0)|(c.s?1:2);});return o.map(function(t){var q=a(m,"$"+t)||s.test(t)?null:b(t),o,u,v;if(!q)return t;o=d(q.v);u=q.s+"|"+o;if(e==="again"&&q.s&&c[o])return c[o];if(a(r,"$"+t))return t;if(e==="again"&&c[o])return c[o];if(e==="typed"&&c[o]&&!a(p,"$"+c[o]))return t;v=!e||h[o]===3;if(q.s)return a(g,u)?g[u]:(g[u]=a(j,u)?j[u]:!v&&a(i,o)?i[o]:!v&&a(l,o)?l[o]:(e&&f&&f.s===q.s&&n(q.x===undefined?q.v:q.x,f))||t);return v||c[o]===null?t:c[o]||k[o]||(k[o]===null?t:n(q.v,f)||t);});}
function y(a){return a&&(Array.isArray(a.mine)&&a.mine.length?a.mine:a.sheet)||undefined;}
function q(d,e){var a=new Map(),c=typeof Intl==="object"&&Intl.Collator?new Intl.Collator().compare:function(a,b){return a.localeCompare(b);},b=0;(d||[]).forEach(function(c){c=String(c);if(!a.has(c))a.set(c,b++);});Array.from(new Set(e)).filter(function(b){return!a.has(b);}).sort(c).forEach(function(c){a.set(c,b++);});return a;}
function m(d,c){if(Array.isArray(c)){var a=q(c,(d||[]).map(String)),b=function(b){return b==="\uffff"?Infinity:PORTAL.filters&&PORTAL.filters.bare(b)===""?1e12:a.has(b)?a.get(b):1e11;};return function(d,e){var a=b(String(d)),c=b(String(e));return a===c?0:a<c?-1:1;};}
if(!c||!(d||[]).some(function(a){return!!l(a);}))return null;return function(c,d){var a=h(c),b=h(d);if(a===null||b===null)return a===null?(b===null?String(c).localeCompare(String(d)):1):-1;return a-b||String(c).localeCompare(String(d));};}
function J(e,f,d){if(!d.some(Array.isArray))return null;var b=new Map(),a=function(c){var a=b.get(c);if(!a)b.set(c,a=String(c).split(f));return a;},c=d.map(function(c,b){return m(e.map(function(c){return a(c)[b];}),c);});return function(h,i){var f=a(h),g=a(i),b,e=0;for(b=0;b<d.length&&!e;b++)e=c[b]?c[b](f[b],g[b]):String(f[b]).localeCompare(String(g[b]));return e;};}
function G(e,f,d){var a={},b=e.filter(function(a){return a!=="~";}),c;b.forEach(function(b){a[b]=f(b);});c=typeof d==="function"?d(b.map(function(b){return a[b];})):m(b.map(function(b){return a[b];}),d);b.sort(function(b,d){return c?c(a[b],a[d]):a[b].localeCompare(a[d]);});return b.length<e.length?b.concat("~"):b;}
var j=typeof WeakMap==="function"?new WeakMap():null;function p(c,e){var a=b(c);return a&&(a.s?e:String(+c)===c)?"#"+d(a.v):"="+c;}
function D(b,d,c,e){if(!Array.isArray(b))return[];d=String(d);c=c===1;e=e===1;if(!c&&!e){var h=b.indexOf(d);return h<0?[]:[h];}
var a=j&&j.get(b);if(!a||a.n!==b.length||a.a!==c){a={n:b.length,a:c,by:new Map()};b.forEach(function(b,d){b=String(b);[p(b,c),"="+b].forEach(function(b,e,c){if(e&&b===c[0])return;if(a.by.has(b))a.by.get(b).push(d);else a.by.set(b,[d]);});});if(j)j.set(b,a);}
var f=a.by.get(p(d,e))||[],g=a.by.get("="+d)||[];return g.length&&f.indexOf(g[0])<0?f.concat(g).sort(function(a,b){return a-b;}):f;}
var e="\u2026";function c(a){return!!a&&typeof a==="object"&&Object.keys(a).length>0;}
function o(a,l){var b=Object.assign({},a),h=PORTAL.filters,g=l.can,k=function(a,b){return a==="month"||l.has(a,b);};var q=function(b){var a=h.away(b);return a===null?String(b):a;},i=function(b){var a={};Object.keys(b).forEach(function(c){if(g(c))a[c]=b[c];});return a;};var j=function(b,a){return a.length<3?a:a.map(function(a,c){return k(b,a)?a:e+c;});},n=function(a,b){return b.filter(function(b){return k(a,b);});};if(Array.isArray(a.co))b.co=a.co.map(function(a,b){return g(a.p)?a:{p:e+b,t:e};});if(a.colors){b.colors=i(a.colors);if(!c(b.colors))delete b.colors;}
if(a.pc){b.pc={};Object.keys(a.pc).forEach(function(c){if(g(c)||(c.charAt(0)==="="&&g(c.slice(1))))b.pc[c]=a.pc[c];});if(!c(b.pc))delete b.pc;}
if(c(a.sort)&&a.sort.hand){b.sort=Object.assign({},a.sort,{hand:{}});Object.keys(a.sort.hand).forEach(function(c){b.sort.hand[c]=a.sort.hand[c].filter(function(a){return g(a);});});}
if(a.hid)b.hid=a.hid.filter(function(b){return b==="~"||/^=\d+$/.test(b)||(!a.split&&!(a.tb||{}).split&&h.away(b)===null)||g(q(b));});if(a.sln&&!PORTAL.plot.time(a.split)&&!g(a.sln))delete b.sln;if(a.ord&&a.ord[0].charAt(0)==="c"&&h.away(a.ord[0].slice(1))!==null&&!g(q(a.ord[0].slice(1))))delete b.ord;if(a.dr)b.dr=Object.assign({},a.dr,{at:a.dr.at.map(function(a){return o(a,l);})});if(c(a.only)){b.only={};Object.keys(a.only).forEach(function(d){var c=a.only[d];b.only[d]=Array.isArray(c)?j(d,c):c&&Array.isArray(c.in)&&!c.last?Object.assign({},c,{in:j(d,c.in)}):c;});}
if(a.xf){b.xf={};Object.keys(a.xf).forEach(function(c){var d=n(c,a.xf[c]);if(d.length)b.xf[c]=d;});if(!c(b.xf))delete b.xf;}
if(a.pv){var f=b.pv=Object.assign({},a.pv),p=function(a,b){return b.every(function(c,d){var b=(a||[])[d];return!b||b.k==="month"||!!b.g||c==="~"||c===""||g(c);});};["r","c","f"].forEach(function(a){if(f[a])f[a]=f[a].map(function(a){if(!a.out||a.g)return a;var b=Object.assign({},a,{out:n(a.k,a.out)});if(!b.out.length)delete b.out;return b;});});if(f.op){f.op=f.op.filter(function(a){return p(f.r,a.slice(a.indexOf(":")+1).split("\u0002"));});if(!f.op.length)delete f.op;}
if(f.so&&typeof f.so.c==="string"&&f.so.c!=="*"&&!p(f.c,f.so.c.slice(f.so.c.indexOf(":")+1).split("\u0002")))delete f.so;}
if(a.tb&&a.tb.cv)b.tb=Object.assign({},a.tb,{cv:a.tb.cv.filter(function(a){return String(a.c).slice(0,2)!=="c:"||g(a.c.slice(2));}).map(function(a){if(typeof a.f!=="string"||a.f.slice(0,2)!=="c:"||g(a.f.slice(2)))return a;a=Object.assign({},a);delete a.f;return a;})});if(a.bk){var d=b.bk=Object.assign({},a.bk),r=function(b){var a=i(b),d=Object.keys(b);if(!c(a))a[e]=b[d[0]];return a;};delete d.fg;if(c(d.mc))d.mc=r(d.mc);if(c(d.pic)){d.pic=i(d.pic);if(!c(d.pic))delete d.pic;}
if(d.hi&&!g(d.hi))d.hi=e;if(d.nt)d.nt=d.nt.map(function(a){return!a.to||g(a.to)?a:Object.assign({},a,{to:e});});if(d.kpi){var m={};["type","form","m","dims","split","title"].forEach(function(a){if(d.kpi[a]!==undefined)m[a]=d.kpi[a];});d.kpi=m;}}
return b;}
function E(b,a){(b||[]).forEach(function(b){if(!Array.isArray(b.mine))return;var c=new Set(a[b.key]||[]);b.mine=b.mine.filter(function(a){return c.has(a);});if(!b.mine.length)delete b.mine;});}
function K(b){var a=new Set();b.forEach(function(c){c=String(c);a.add(c);var b=c.replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim();a.add(b);if(b.length>40){a.add(b.slice(0,40));a.add(b.slice(0,120));}});return function(b){return a.has(String(b));};}
var w={amp:"&",quot:"\"",lt:"<",gt:">",nbsp:"\u00a0"};function C(a){return(String(a||"").match(/\sdata-mb="[^"]*"/g)||[]).map(function(a){return a.slice(10,-1).replace(/&(amp|quot|lt|gt|nbsp);/g,function(b,a){return w[a];});});}
function H(b,c){var a={};Object.keys(b).forEach(function(d){a[d]=b[d].map(function(a,b){return c(a)?a:e+b;});});return a;}
return{fig:h,sign:l,show:r,bare:x,look:B,kept:z,one:F,by:y,places:q,sorter:m,several:J,ordered:G,meet:D,handed:o,mined:E,parts:H,telling:K,marked:C};})();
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
cutFiltersFilterSaidWords: { filterGone, period, filterSays, FILTER_TIMES, FILTER_READY, FILTER_OLD }
};
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/filters-filter-said-words.ts", "carried": ["cutFiltersFilterSaidWords"], "dropped": [], "where": [] });
})();
PORTAL.filters=(function(){var j={month:1,quarter:3,year:12},C={day:1,week:7},M=/^(\d{4})-(\d\d)-(\d\d)$/,D="~",i=/^\d{4}-(0[1-9]|1[0-2])$/,O=/^[\w~-]{1,40}$/;function h(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function I(b){var a={};return(Array.isArray(b)?b:[]).filter(function(a){return a!=null&&typeof a!=="object";}).map(String).filter(function(b){if(a["$"+b])return false;return(a["$"+b]=1);});}
function a(a,c,b){a=typeof a==="number"?Math.round(a):NaN;return a>=c?Math.min(a,b):0;}
function ai(a){return typeof a==="string"?a.replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,80):"";}
function l(a){return typeof a==="number"&&isFinite(a);}
function k(c){if(Array.isArray(c)){c=I(c);return c.length?c:null;}
if(!h(c))return null;var d={},e=I(c.in);if(j[c.of]&&a(c.last,1,60)){d={last:a(c.last,1,60),of:c.of};if(a(c.back,1,60))d.back=a(c.back,1,60);e=e.filter(function(a){return i.test(a);});if(e.length)d.in=e;return d;}
if(C[c.of]&&a(c.last,1,400)){d={last:a(c.last,1,400),of:c.of};if(a(c.back,1,400))d.back=a(c.back,1,400);return J(d,e);}
if(b(c.from)||b(c.to)){var f=b(c.from),g=b(c.to);if(f&&g&&f[0]>g[0]){d.from=c.to;d.to=c.from;}else{if(f)d.from=c.from;if(g)d.to=c.to;}return J(d,e);}
if(c.over)return{over:1};if(a(c.most,1,1000))return{most:a(c.most,1,1000)};if(l(c.min)||l(c.max)){if(l(c.min))d.min=c.min;if(l(c.max))d.max=c.max;if(d.min>d.max)d={min:c.max,max:c.min};return d;}
if(e.length)d.in=e;if(e.length&&c.not)d.not=1;["begin","end","hold","lack"].forEach(function(b){var a=ai(c[b]);if(a)d[b]=a;});if(a(c.top,1,100)){d.top=a(c.top,1,100);if(typeof c.by==="string"&&O.test(c.by))d.by=c.by;}
var k=Object.keys(d);return!k.length?null:k.length===1&&d.in?d.in:d;}
function J(b,a){a=a.filter(function(a){return i.test(a);});if(a.length)b.in=a;return b;}
function L(a){return h(a);}
function e(a){return h(a)&&(a.min!==undefined||a.max!==undefined||!!a.most||!!a.over);}
function Y(a){return+a.slice(0,4)*12+ +a.slice(5)-1;}
function H(b){var a=b%12+1;return Math.floor(b/12)+"-"+(a<10?"0":"")+a;}
function y(c,f,e){var d=(f||[]).filter(function(a){return i.test(a);}),a=j[c.of],b;if(!d.length||!a)return null;var top=d.reduce(function(a,b){return b>a?b:a;});if(e&&e<top)top=e;b=Math.floor(Y(top)/a)-(c.back||0);return[H((b-c.last+1)*a),c.back?H((b+1)*a-1):top];}
function x(b,c,d){var a=y(b,c,d);return!a?[]:c.filter(function(c){return c>=a[0]&&c<=a[1]&&(!b.in||b.in.indexOf(c)>=0);});}
function d(d,c,e){d-=c<=2?1:0;var b=Math.floor(d/400),a=d-b*400;return b*146097+a*365+Math.floor(a/4)-Math.floor(a/100)+Math.floor((153*(c+(c>2?-3:9))+2)/5)+e-693900;}
function w(b,a){return d(a>11?b+1:b,a%12+1,1)-d(b,a,1);}
function F(f){var a=M.exec(f),e=a&&+a[1],b=a&&+a[2],c=a&&+a[3];return a&&b>0&&b<13&&c>0&&c<=w(e,b)?d(e,b,c):null;}
function b(b){var a,e,c;if(typeof b!=="string")return null;if(i.test(b)){e=+b.slice(0,4);c=+b.slice(5);a=d(e,c,1);return[a,a+w(e,c)-1];}a=F(b);return a===null?null:[a,a];}
function G(c){if(typeof c==="number")return[Math.floor(c),Math.floor(c)];var a=/^(\d{4})-Q([1-4])$/.exec(c||""),e=a&&3*a[2];return a?[d(+a[1],e-2,1),d(+a[1],e,1)+w(+a[1],e)-1]:b(c);}
function r(a,top,f){if(a.from||a.to)return[a.from?b(a.from)[0]:-Infinity,a.to?b(a.to)[1]:Infinity];var g=f&&f<top?f:top,d=C[a.of],c=b(g),e;if(!c)return null;if(d){c=c[0];if(d===7)c+=6-((c-2)%7+7)%7;c-=(a.back||0)*d;return[c-a.last*d+1,c];}
e=y(a,[g.slice(0,7)]);return e&&[b(e[0])[0],b(e[1])[1]];}
function A(a){return h(a)&&!!(a.last||a.from||a.to);}
function E(a){return A(a)&&!(a.last&&j[a.of]);}
function ag(a,c,d){return!a?[]:c.filter(function(e){var c=b(e);return c&&(d?c[0]>=a[0]&&c[1]<=a[1]:c[1]>=a[0]&&c[0]<=a[1]);});}
function ae(a,b){if(Array.isArray(a))a={in:a};if(e(a))return function(c){c=b.val(c);return c!=null&&isFinite(c)&&(a.min===undefined||c>=a.min)&&(a.max===undefined||c<=a.max);};if(A(a)){var c=r(a,b.top,b.now);return function(d){d=c&&G(b.day(d));return!!d&&d[0]>=c[0]&&d[0]<=c[1]&&(d[1]<=c[1]||(j[a.of]>1&&!a.back));};}
return function(c){return v(a,b.name(c),"");};}
function _(h,k,b){var i={},d=new Map(),a={F:{},rows:k,months:function(){return[];},val:function(a){return b.val(b.at(a));}},c,j=function(e){var c=f(b.name(b.at(e))),a=d.get(c);if(a===undefined)d.set(c,a=d.size);return a;};i.x=e(h)?h:{top:h.top};a.of=j;a.by=function(){return b.by||function(){return 1;};};c=o(i,a);return{kept:c.T.x,ok:e(h)?function(b){return g(c.X,function(){return a.val(b);});}:function(a){return!!c.F.x[j(a)];}};}
function f(a){return a==null||a==="Not given"?"":String(a);}
var u="Not given\u200b",s=typeof WeakMap==="function"?new WeakMap():null;function V(a){var b;if(!Array.isArray(a)||!s)return false;b=s.get(a);if(!b||b.n!==a.length)s.set(a,b={n:a.length,is:a.indexOf(u)>=0});return b.is;}
function W(a,b){return f(a)===""?(V(b)?"Not given (empty)":"Not given"):a===u?"Not given":String(a);}
var B="~+";function U(a){return typeof a==="string"&&a.slice(0,2)===B?a.slice(2):null;}
function c(a){a=String(a==null?"":a).toLowerCase();return a.normalize?a.normalize("NFD").replace(/[\u0300-\u036f]/g,""):a;}
function v(a,name,d){name=f(name);var b=c(name||(d===undefined?"Not given":d)).trim();if(a.in&&a.in.some(function(a){return f(a)===name;})===!!a.not)return false;if(a.end&&(b.length<c(a.end).length||b.slice(-c(a.end).length)!==c(a.end)))return false;return!(a.begin&&b.indexOf(c(a.begin))!==0)&&!(a.hold&&b.indexOf(c(a.hold))<0)&&!(a.lack&&b.indexOf(c(a.lack))>=0);}
function g(d,e){for(var c in d){var b=d[c],a=e(c,b);if(a==null||!isFinite(a)||a<b.lo||a>b.hi||(b.gt!==undefined&&!(a>b.gt)))return false;}return true;}
function q(a){if(!Object.keys(a).length)a[D]=1;return a;}
function o(k,a){var b={},c={},f=[],m=Object.keys(k||{}),l=PORTAL.exact&&PORTAL.exact.add?PORTAL.exact.add:function(a,b){return a+b;};Object.keys(a.F||{}).forEach(function(c){if(!m.some(function(a){return a===c;}))b[c]=a.F[c];});m.forEach(function(g){var d=k[g],h={};if(E(d)){var i=r(d,a.top||(d.last?"":"x"),a.today);ag(i,a.months(),!a.top).forEach(function(a){if(!d.in||d.in.indexOf(a)>=0)h[a]=1;});b[g]=q(h);if(a.top&&i)c[g]={lo:i[0],hi:i[1]+0.999999};return;}
if(d.last){x(d,a.months(),a.now).forEach(function(a){h[a]=1;});b[g]=q(h);return;}
if(e(d)){if(d.most||d.over)f.push(g);else c[g]={lo:d.min===undefined?-Infinity:d.min,hi:d.max===undefined?Infinity:d.max};return;}
if(d.top)f.push(g);if(d.in||d.begin||d.end||d.hold||d.lack){a.names(g).forEach(function(b,a){if(v(d,b))h[a]=1;});b[g]=q(h);}});var h={},i={},d={};Object.keys(b).forEach(function(a){h[a]=b[a];});Object.keys(c).forEach(function(a){i[a]=c[a];});if(!f.length)return{F:b,X:c,F0:h,X0:i,T:d};var n=a.rows.filter(function(e){for(var d in b)if(!b[d][a.of(e,d)])return false;return g(c,function(b,c){return a.val(e,b,c);});}),j=[];f.forEach(function(h){var i=k[h];if(e(i)){var f=n.map(function(b){return a.val(b,h);}).filter(function(a){return a!=null&&isFinite(a);}),m={lo:-Infinity,hi:Infinity};if(!f.length)m.lo=Infinity;else if(i.over)m.gt=f.reduce(function(a,b){return l(a,b);},0)/f.length;else{f.sort(function(a,b){return b-a;});m.lo=f[Math.min(i.most,f.length)-1];d[h]=f.filter(function(a){return a>=m.lo;}).length;}
j.push(function(){c[h]=m;});return;}
var g={},r=a.by(i.by||""),p={};n.forEach(function(c){var b=a.of(c,h);g[b]=l(g[b]||0,+r(c)||0);});var o=Object.keys(g).sort(function(a,b){return g[b]-g[a]||(+a)-(+b);}),s=g[o[Math.min(i.top,o.length)-1]];o.forEach(function(a){if(g[a]>=s)p[a]=1;});d[h]=Object.keys(p).length;j.push(function(){b[h]=q(p);});});j.forEach(function(a){a();});return{F:b,X:c,F0:h,X0:i,T:d};}
function K(e,c){var a=o(e,c),b=Object.keys(a.F),d=Object.keys(a.X).length;return{T:a.T,ok:function(f){for(var e=0;e<b.length;e++)if(!a.F[b[e]][c.of(f,b[e])])return false;return!d||g(a.X,function(a,b){return c.val(f,a,b);});}};}
function z(c,b){var a=K(c,b);return{T:a.T,rows:b.rows.filter(a.ok)};}
function m(a){return h(a)&&!!(a.top||a.most||a.over);}
function n(a){return Object.keys(a||{}).some(function(b){return m(a[b]);});}
function ah(b){if(!m(b))return b;var a={};Object.keys(b).forEach(function(c){if(!{top:1,by:1,most:1,over:1}[c])a[c]=b[c];});return Object.keys(a).length?a:null;}
function S(a,b){return n(a)&&!Object.keys(a).some(function(c){return m(a[c])&&a[c].top&&b.indexOf(c)>=0;});}
function T(a){return a.tn||(a.mt&&a.mt.k==="walk")?"every":n(a.f||a.only)?"before":"own";}
var N=10000;function ab(X,e,Q,W,A,h){var d=Q.rules([]),J=o(e,d),F=J.F0,G=J.X0,l=PORTAL.exact,S=Object.keys(e).filter(function(a){return m(e[a]);}),r=A.map(function(){return[];}),I=new Map(),t={},f=[],c,a,k=true,y=Object.keys(F),V=Object.keys(G).length;A.forEach(function(b,a){I.set(b,a);});X.forEach(function(b){var c=I.get(W(b)),a;if(c===undefined)return;for(a=0;a<y.length;a++)if(!F[y[a]][d.of(b,y[a])])return;if(!V||g(G,function(a,c){return d.val(b,a,c);})){r[c].push(f.length);f.push(b);}});c=f.length;function x(h){var e=new Float64Array(c),g=0,a,d,b;for(a=0;a<c;a++){e[a]=d=+h(f[a])||0;b=Math.round(d*l.S);if(b/l.S!==d)k=false;g+=Math.abs(b);}if(!(g<=9007199254740991))k=false;return e;}
function B(d){var b=new Uint8Array(c),a;if(!d)return b.fill(1);for(a=0;a<c;a++)if(d(f[a]))b[a]=1;return b;}
var H=x(h.one),U=B(h.on),P=B(h.has),b=[],j=[];S.forEach(function(g){if(e[g].top){var h=new Map(),p=new Int32Array(c),r=d.by(e[g].by||""),k,i;for(a=0;a<c;a++){k=d.of(f[a],g);i=h.get(k);if(i===undefined)h.set(k,i=h.size);p[a]=i;}b.push({n:e[g].top,m:p,by:x(r),tot:new Float64Array(h.size),seen:new Uint8Array(h.size)});return;}
var l=x(function(b){var a=d.val(b,g);return a!=null&&isFinite(a)?a:0;}),q=B(function(b){var a=d.val(b,g);return a!=null&&isFinite(a);}),m=l.filter(function(b,a){return q[a];}).sort().filter(function(c,a,b){return!a||c!==b[a-1];}),o=new Map(),n=new Int32Array(c);m.forEach(function(b,a){o.set(b,a);});for(a=0;a<c;a++)n[a]=q[a]?o.get(l[a]):-1;j.push({v:e[g],all:m,g:n,x:l,here:[]});});if(!k&&c<=N){var u=[],K="";A.forEach(function(b,c){if(b.slice(0,4)!==K){K=b.slice(0,4);u=[];}u=u.concat(r[c]).sort(function(a,b){return a-b;});var a=z(e,Q.rules(u.map(function(a){return f[a];}))).rows;if(h.on)a=a.filter(h.on);t[b]=a.length?h.all(a):null;});return t;}
if(k){var E=function(b){for(a=0;a<c;a++)b[a]=Math.round(b[a]*l.S);};E(H);b.forEach(function(a){E(a.by);});j.forEach(function(a){E(a.x);});}
var D=b.length===1?b[0].m:new Int32Array(c),n=[0];b.forEach(function(g){if(b.length<2)return;var e=new Map(),f=g.tot.length,d;n=[];for(a=0;a<c;a++){d=D[a]*f+g.m[a];if(!e.has(d)){e.set(d,n.length);n.push(a);}D[a]=e.get(d);}});if(b.length>1)b.forEach(function(a){a.of=Int32Array.from(n,function(b){return a.m[b];});});var q=b.length===1?b[0].tot.length:b.length?n.length:1,C=new Float64Array(q),s=new Int32Array(q),w=new Int32Array(q),i=new Uint8Array(c),L=null;function v(a,c){if(!U[a])return;var b=D[a];C[b]+=c*H[a];s[b]+=c;if(P[a])w[b]+=c;}
function M(){C.fill(0);s.fill(0);w.fill(0);i.fill(0);b.forEach(function(a){a.tot.fill(0);a.seen.fill(0);});j.forEach(function(a){a.here=[];a.q=a.c=a.n=a.s=0;});}
function O(c){var d,e,a,f;for(d=0;d<b.length;d++){e=b[d];e.tot[e.m[c]]+=e.by[c];e.seen[e.m[c]]=1;}
for(d=0;d<j.length;d++){a=j[d];f=a.g[c];if(f<0){i[c]++;continue;}(a.here[f]=a.here[f]||[]).push(c);a.n++;a.s+=a.x[c];if(f>=a.q)a.c++;else i[c]++;}
if(!i[c])v(c,1);}
function p(a,b){return a.here[b]?a.here[b].length:0;}
function T(a){if(!a.n)return;var e=a.q,c,b,f,d;if(a.v.over){f=(k?a.s/l.S:a.s)/a.n;c=0;b=a.all.length;while(c<b){d=(c+b)>>1;if(a.all[d]>f)b=d;else c=d+1;}e=c;}
else{f=Math.min(a.v.most,a.n);d=a.c;while(d<f)d+=p(a,--e);while(d-p(a,e)>=f)d-=p(a,e++);}
while(a.q<e){for(c=a.here[a.q]||[],b=0;b<c.length;b++)if(!i[c[b]]++)v(c[b],-1);a.c-=p(a,a.q++);}
while(a.q>e){for(c=a.here[--a.q]||[],b=0;b<c.length;b++)if(!--i[c[b]])v(c[b],1);a.c+=p(a,a.q);}}
function R(d){var a=[],f=d.tot.length,c,e,b;for(c=0;c<f;c++){if(!d.seen[c])continue;e=d.tot[c];if(a.length===d.n&&e<=a[a.length-1])continue;for(b=a.length;b>0&&a[b-1]<e;b--)a[b]=a[b-1];a[b]=e;if(a.length>d.n)a.pop();}
d.last=a.length?a[a.length-1]:Infinity;}
A.forEach(function(i,m){if(i.slice(0,4)!==L){L=i.slice(0,4);M();}for(a=0;a<r[m].length;a++)O(r[m][a]);j.forEach(T);b.forEach(R);var e=0,f=0,g=0,c,d;for(c=0;c<q;c++){if(!s[c])continue;for(d=0;d<b.length;d++)if(b[d].tot[b[d].of?b[d].of[c]:c]<b[d].last)break;if(d===b.length){e+=C[c];f+=s[c];g+=w[c];}}
t[i]=!f||(h.has&&!g&&!e)?null:k?e/l.S:e;});return t;}
function Z(e,f,l,a,b){var d={},h=[],i=[],k=0,j=0;Object.keys(f||{}).forEach(function(b){if(L(f[b])){d[b]=f[b];h.push(a.label(b)+": "+a.words(b,f[b]));return;}
var g={},c=[],j=a.col(b),l=e;f[b].forEach(function(e){var d=a.find(b,e);if(d===null)k++;else{g[d]=1;c.push(a.called(b,e));}});if(!c.length){i.push(a.label(b));return;}
e=a.once(l,"own|"+j+":"+Object.keys(g).sort().join(","),function(){return l.filter(function(a){return g[a[j]];});});h.push(a.label(b)+": "+(c.length<=2?c.join(", "):c.length+" "+a.many(b)));});var g=Object.keys(d).filter(a.has).sort(),c=e;if(b&&b.run)return{rows:c,said:h,dead:i,miss:k,gone:j,run:function(i,f){var h={},e=[];g.forEach(function(a){h[a]=d[a];});Object.keys(l||{}).forEach(function(b){var d=a.col(b),c={};if(b==="month"||!a.has(b))return;l[b].forEach(function(e){var d=a.find(b,e);if(d!==null)c[d]=1;});e.push(function(a){return!c[a[d]];});});if(f.on)e.push(f.on);return ab(c,h,a,b.of,i,Object.assign({},f,{on:e.length?function(b){for(var a=0;a<e.length;a++)if(!e[a](b))return false;return true;}:null}));}};if(g.length)e=a.once(c,"rule|"+g.map(function(a){return a+":"+p(d[a]);}).join(";")+(b===undefined?"":"|"+(b.key||b)),function(){var f={},e={},h,i=b&&b.of?function(a){return b.of(a);}:function(a){return a[b];};g.forEach(function(a){var c=b&&b.plain?ah(d[a]):d[a];if(c)f[a]=c;});if(b===undefined||b.plain||!n(f))return z(f,a.rules(c)).rows;h=c.map(i);c.forEach(function(b,a){(e[h[a]]=e[h[a]]||[]).push(b);});Object.keys(e).forEach(function(b){e[b]=K(f,a.rules(e[b])).ok;});return c.filter(function(b,a){return e[h[a]](b);});});Object.keys(l||{}).forEach(function(b){var c={},d=a.col(b),f=e;if(b==="month"||!a.has(b))return;l[b].forEach(function(e){var d=a.find(b,e);if(d!==null)c[d]=1;else j++;});if(Object.keys(c).length)e=a.once(f,"xf|"+d+":"+Object.keys(c).sort().join(","),function(){return f.filter(function(a){return!c[a[d]];});});});return{rows:e,said:h,dead:i,miss:k,gone:j};}
var t=PORTAL.cutFiltersFilterSaidWords,R=t.FILTER_TIMES,Q=t.FILTER_READY,P=t.FILTER_OLD;function X(a){return PORTAL.cutFiltersFilterSaidWords.filterGone.apply(this,arguments);}
function $(a,b,c){return PORTAL.cutFiltersFilterSaidWords.period.apply(this,arguments);}
function ad(b,a){return PORTAL.cutFiltersFilterSaidWords.filterSays.apply(this,arguments);}
function af(a,b){return R.map(function(c){return[c[0],c[1],k(c[2]),x(c[2],a||[],b).length];});}
function aa(top,a){var b=!a||a<=top;return Q.map(function(c){return[c[0],!b&&P[c[0]]||c[1],k(c[2]),r(c[2],top,a)];});}
function p(a){a=k(a);if(!a)return"";if(Array.isArray(a))return JSON.stringify(a.slice().sort());return JSON.stringify(Object.keys(a).sort().map(function(b){return[b,b==="in"?a[b].slice().sort():a[b]];}));}
function ac(a,b){return p(a)===p(b);}
return{TYPED:u,called:W,AWAY:B,away:U,clean:k,rule:L,figure:e,months:x,span:y,period:$,fits:v,bare:f,settle:o,through:z,ranks:n,apiece:S,asks:T,own:Z,goneSaid:X,inside:g,says:ad,times:af,dayNo:F,daysOf:G,stretch:r,ready:aa,timed:A,daily:E,sieve:ae,rank:_,sig:p,same:ac,NONE:D};})();
