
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
var fin = (v) => {
const x = +v;
return isFinite(x) ? x : 0;
};
function handleSays(o) {
o = o || {};
const fmt = typeof o.fmt === "function" ? o.fmt : (v) => String(Math.round(v)), ch = fin(o.total) - fin(o.real);
if (o.kind === "plan") return "Plan, not data: " + (o.n === 1 ? "1 move" : fin(o.n) + " moves") + " \xB7 the total stays " + fmt(fin(o.total));
return "What if " + fmt(fin(o.total)) + " \xB7 really " + fmt(fin(o.real)) + ", " + (ch >= 0 ? "+" : "\u2212") + fmt(Math.abs(ch));
}
var names = { cutHandleSentenceIfPlan: { handleSays } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/handle-sentence-if-plan.ts", "carried": ["cutHandleSentenceIfPlan"], "dropped": [], "where": [] });
})();
(function(){"use strict";var d=typeof window!=="undefined"?window:globalThis;d.PORTAL=d.PORTAL||{};var g=[-50,50],j=24,h=40,n=200,m=/^[\w-]{1,60}\|[\w-]{1,60}$/;function e(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function b(a){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,60);}
function a(a){a=+a;return isFinite(a)?a:0;}
function c(a){return Math.round(a*100)/100;}
function i(a){a=Math.round(+a);return isFinite(a)?Math.max(g[0],Math.min(g[1],a)):0;}
function o(b,c){b=a(b);c=a(c);return b?i((c/b-1)*100):0;}
function k(c){var a={},d=0;if(!e(c))return a;Object.keys(c).forEach(function(g){var e=b(g),f=i(c[g]);if(!e||!f||d>=j||a[e]!==undefined)return;a[e]=f;d++;});return a;}
function t(c,a){a=a||{};var h=isFinite(+a.f)&&+a.f>0?+a.f:1,i=k(a.marks),name=typeof a.name==="function"?a.name:String,d={},g=0,f=0,e=[];((c&&c.keys)||[]).forEach(function(j){var a=c.v?c.v[j]:null;if(a==null||!isFinite(+a))return;a=+a;var l=b(name(j)),k=i[l]||0;d[j]=a*h*(1+k/100);g+=d[j];f+=a;if(k)e.push([l,k]);});return{v:d,total:g,real:f,moved:e};}
function f(e){var d=[];(Array.isArray(e)?e:[]).forEach(function(e){if(d.length>=h||!Array.isArray(e)||e.length!==3)return;var f=b(e[0]),g=b(e[1]),i=c(a(e[2]));if(!f||!g||f===g||!(i>0))return;d.push([f,g,i]);});return d;}
function l(d,g){var b={};Object.keys(e(d)?d:{}).forEach(function(c){b[c]=a(d[c]);});f(g).forEach(function(a){if(b[a[0]]===undefined||b[a[1]]===undefined)return;b[a[0]]=c(b[a[0]]-a[2]);b[a[1]]=c(b[a[1]]+a[2]);});return b;}
function p(d,g,i,m,n){d=f(d);g=b(g);i=b(i);m=c(a(m));if(!g||!i||g===i||!(m>0)||!e(n)||n[g]===undefined||n[i]===undefined)return{m:d,got:0};var o=l(n,d)[g];if(!(o>0))return{m:d,got:0};var j=c(Math.min(m,o));if(!(j>0))return{m:d,got:0};var k=d[d.length-1];if(k&&k[0]===g&&k[1]===i)d[d.length-1]=[g,i,c(k[2]+j)];else{if(d.length>=h)return{m:d,got:0};d.push([g,i,j]);}
return{m:d,got:j};}
function r(c){var a={},b=0;if(!e(c))return a;Object.keys(c).forEach(function(d){if(b>=n||!m.test(d))return;var e=f(c[d]);if(!e.length)return;a[d]=e;b++;});return a;}
function s(b,d,c){b=Math.round(a(b));c=a(c);if(b<1||!(c>0))return-1;return Math.max(0,Math.min(b-1,Math.floor(a(d)/c*b)));}
function q(a){return d.PORTAL.cutHandleSentenceIfPlan.handleSays.apply(this,arguments);}
d.PORTAL.handle={LIM:g.slice(),NM:j,NMOVE:h,pct:i,by:o,marks:k,what:t,moves:f,pour:p,poured:l,table:r,under:s,says:q};})();
