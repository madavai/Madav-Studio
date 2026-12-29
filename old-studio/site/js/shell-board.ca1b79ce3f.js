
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
var num = (v) => typeof v === "number" && isFinite(v) ? v : 0;
var W = {
en: { now: "Now", aft: "after the board", on: "Decided on", not: "Not decided" },
fr: { now: "Maintenant", aft: "apr\xE8s le tableau", on: "D\xE9cid\xE9 le", not: "Pas d\xE9cid\xE9" },
es: { now: "Ahora", aft: "tras el tablero", on: "Decidido el", not: "Sin decidir" }
};
function boardSays(f, o) {
o = o || {};
const w = W[o.lang] || W.en, fmt = typeof o.fmt === "function" ? o.fmt : (v) => String(Math.round(v)), ch = num(f && f.after) - num(f && f.now);
return w.now + " " + fmt(num(f && f.now)) + " \xB7 " + w.aft + " " + fmt(num(f && f.after)) + ", " + (ch > 0 ? "+" : ch < 0 ? "\u2212" : "") + fmt(Math.abs(ch)) + " \xB7 " + (o.at ? w.on + " " + o.at : w.not);
}
var names = { cutBoardFootWordsThree: { boardSays } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/board-foot-words-three.ts", "carried": ["cutBoardFootWordsThree"], "dropped": [], "where": [] });
})();
(function(){"use strict";var f=typeof window!=="undefined"?window:globalThis;f.PORTAL=f.PORTAL||{};var b=[["Keep",0],["Grow",10],["Cut",-100]],k=/^\d{4}-\d{2}-\d{2}$/;function d(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function e(a,b){return typeof a==="string"||typeof a==="number"?String(a).replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function n(a){a=Math.round(+a);return isFinite(a)?Math.max(-100,Math.min(200,a)):null;}
function h(a){return JSON.parse(JSON.stringify(a));}
function l(a){if(a===true||a===1||(d(a)&&!Array.isArray(a.c)))return{c:h(b)};if(!d(a))return null;var c=[],f={};a.c.slice(0,20).forEach(function(d){if(!Array.isArray(d)||c.length>=5)return;var a=e(d[0],24),b=n(d[1]);if(!a||b===null||f[a.toLowerCase()])return;f[a.toLowerCase()]=1;c.push([a,b]);});return c.length>=2?{c:c}:{c:h(b)};}
function c(c){var a=l(c);return a?a.c:h(b);}
function r(a){return c(a).map(function(a){return a[0];}).join(", ");}
function u(a){return c(a).map(function(a){return String(a[1]);}).join(", ");}
function t(h,i,j){var g=c(j),b=h==null?g.map(function(a){return a[0];}):String(h).split(",").map(function(a){return e(a,24);}).filter(Boolean);var a=i==null?g.map(function(a){return a[1];}):String(i).split(",").map(function(a){return a.trim();}).filter(function(a){return a!=="";});if(b.length<2||b.length>5)return{why:"A board has 2 to 5 columns, their names parted by commas."};if(a.some(function(a){return!/^[+-]?\d+(\.\d+)?%?$/.test(a);}))return{why:"Each column's rule is a per cent, such as 0, 10 or -100."};a=a.map(function(a){return n(parseFloat(a));});var d=b.map(function(c,b){return[c,a[b]!=null?a[b]:0];});var f=d.map(function(a){return a[0].toLowerCase();});if(f.some(function(b,a){return f.indexOf(b)!==a;}))return{why:"Each column needs a name of its own."};return{bd:{c:d}};}
function a(a){var b={p:{},at:""};if(!d(a))return b;var c=0;if(d(a.p))Object.keys(a.p).forEach(function(g){var f=e(g,120),d=Math.round(+a.p[g]);if(!f||!(d>=1&&d<=4)||c>=200)return;b.p[f]=d;c++;});if(typeof a.at==="string"&&k.test(a.at))b.at=a.at;return b;}
function w(e){var b={},c=0;if(!d(e))return b;Object.keys(e).forEach(function(d){if(c>=200||typeof d!=="string"||d.length>120||!/^[^|]{1,60}\|[\w-]{1,40}$/.test(d))return;var f=a(e[d]);if(!Object.keys(f.p).length&&!f.at)return;b[d]=f;c++;});return b;}
function g(g,d,f){var c=a(g).p[e(d,120)]||0;return c<(f||b.length)?c:0;}
function m(i,h,d,g){var c=a(i),f=e(h,120);if(!f)return c;g=g||b.length;d=Math.round(+d);if(!(d>=0&&d<g))return c;if(d)c.p[f]=d;else delete c.p[f];c.at="";return c;}
function s(e,d,a,f){a=a||b.length;var c=g(e,d,a);return m(e,d,((c+(f===-1?-1:1))%a+a)%a,a);}
function j(a){return typeof a==="number"&&isFinite(a)?a:0;}
function i(b,a){return j(b)*(100+a)/100;}
function q(f,k,h){var d=c(h),e=a(k),b={cols:d.map(function(a){return{n:a[0],p:a[1],cards:[],now:0,after:0};}),now:0,after:0};(Array.isArray(f)?f:[]).forEach(function(f){if(!f)return;var h=g(e,f.k,d.length),a=b.cols[h],c=j(f.v);a.cards.push(f.k);a.now+=c;a.after+=i(c,a.p);b.now+=c;b.after+=i(c,a.p);});return b;}
function o(d,b){var c=a(d);if(typeof b==="string"&&k.test(b))c.at=b;return c;}
function x(c){var b=a(c);b.at="";return b;}
function p(e,h,f){var b=c(f),d=a(h);return(Array.isArray(e)?e:[]).filter(Boolean).map(function(a){var c=g(d,a.k,b.length);return[String(a.n!=null?a.n:a.k),b[c][0],j(a.v),i(a.v,b[c][1])];});}
function v(a,b){return f.PORTAL.cutBoardFootWordsThree.boardSays.apply(this,arguments);}
f.PORTAL.board={COLS:h(b),clean:l,parse:t,names:r,rules:u,row:a,table:w,move:m,next:s,col:g,figs:q,decide:o,undecide:x,decision:p,says:v};})();
