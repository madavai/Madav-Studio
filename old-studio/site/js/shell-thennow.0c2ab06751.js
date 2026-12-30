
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
var K = /^\d{4}(-\d{2})?$/;
var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function isObj(v) {
return !!v && typeof v === "object" && !Array.isArray(v);
}
function thenNowClean(tn) {
if (tn === 1 || tn === true) return {};
if (!isObj(tn)) return null;
var o = {};
if (typeof tn.a === "string" && K.test(tn.a)) o.a = tn.a;
if (typeof tn.b === "string" && K.test(tn.b)) o.b = tn.b;
if (o.a && o.a === o.b) delete o.b;
return o;
}
function ms(months) {
return (Array.isArray(months) ? months : []).map(String).filter(function(m) {
return /^\d{4}-\d{2}$/.test(m);
}).sort().filter(function(m, i, a) {
return a.indexOf(m) === i;
});
}
function thenNowName(k) {
return k.length === 4 ? k : (MON[+k.slice(5) - 1] || k.slice(5)) + " " + k.slice(0, 4);
}
function thenNowPeriods(months) {
var M = ms(months), Y = [];
M.forEach(function(m) {
var y = m.slice(0, 4);
if (Y.indexOf(y) < 0) Y.push(y);
});
return (Y.length > 1 ? Y : []).concat(M).map(function(k) {
return { k, n: thenNowName(k) };
});
}
function of(M, k) {
return k.length === 4 ? M.filter(function(m) {
return m.slice(0, 4) === k;
}) : M.indexOf(k) >= 0 ? [k] : [];
}
function thenNowPick(months, tn) {
var M = ms(months);
if (M.length < 2) return null;
var t = thenNowClean(tn) || {};
var Y = [];
M.forEach(function(m) {
var y = m.slice(0, 4);
if (Y.indexOf(y) < 0) Y.push(y);
});
var a = t.a && of(M, t.a).length ? t.a : Y.length > 1 ? Y[0] : M[0], b = t.b && of(M, t.b).length ? t.b : Y.length > 1 ? Y[Y.length - 1] : M[M.length - 1];
if (a === b) {
b = a === M[M.length - 1] ? M[0] : M[M.length - 1];
}
return { a: { k: a, n: thenNowName(a), m: of(M, a) }, b: { k: b, n: thenNowName(b), m: of(M, b) } };
}
var names = { cutThennowYearsMonthsMay: { thenNowClean, thenNowName, thenNowPeriods, thenNowPick } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/thennow-years-months-may.ts", "carried": ["cutThennowYearsMonthsMay"], "dropped": [], "where": [] });
})();
(function(){"use strict";var a=typeof window!=="undefined"?window:globalThis;a.PORTAL=a.PORTAL||{};function c(b){return a.PORTAL.cutThennowYearsMonthsMay.thenNowClean.apply(this,arguments);}
function name(b){return a.PORTAL.cutThennowYearsMonthsMay.thenNowName.apply(this,arguments);}
function e(b){return a.PORTAL.cutThennowYearsMonthsMay.thenNowPeriods.apply(this,arguments);}
function b(b,c){return a.PORTAL.cutThennowYearsMonthsMay.thenNowPick.apply(this,arguments);}
function d(i,f){var k=a.document,p=a.PORTAL;if(!k||!i||!f)return false;var d=f.eng||null;try{d=d||(p.farWake?p.farWake(f.page):null);}catch(a){d=null;}if(!d||!d.pin||!d.lens||!d.about)return false;var j=null;try{j=d.about(f.spec,true);}catch(a){j=null;}
var g=b(j&&j.months,f.tn);if(!g)return false;function s(c){var a=d.lens();try{if(f.base&&f.base.get&&a.put)a.put(f.base.get());a.set("month",c.m);}catch(a){}var b=null;try{b=d.pin(f.spec,a);}catch(a){b=null;}return b;}
var t=s(g.a),u=s(g.b);if(!t||!u)return false;var m=i.classList&&i.classList.contains("panel")?i:i.querySelector(".panel")||i;Array.prototype.forEach.call(m.children,function(a){if(!a.classList.contains("panel-head")&&!a.classList.contains("tn-box"))a.classList.add("tn-off");});var v=m.querySelector(":scope > .tn-box");if(v)v.remove();function e(d,b,c){var a=k.createElement(d);if(b)a.className=b;(c||[]).forEach(function(b){a.appendChild(typeof b==="string"?k.createTextNode(b):b);});return a;}
var top=e("div","tn-half tn-a",[t]),x=e("div","tn-half tn-b",[u]),r=e("div","tn-line"),w=e("div","tn-stage",[x,top,r]);var n=e("span","tn-lab tn-la",[g.a.n]),o=e("span","tn-lab tn-lb",[g.b.n]);n.setAttribute("translate","no");o.setAttribute("translate","no");var l=e("div","tn-box",[w]),h=50;function q(a){h=Math.max(0,Math.min(100,a));top.style.clipPath="inset(0 "+(100-h)+"% 0 0)";r.style.left=h+"%";if(c){c.value=String(Math.round(h));c.setAttribute("aria-valuetext",Math.round(h)+"% "+g.a.n);}}
var c=null;if(!f.still){c=e("input","tn-range");c.type="range";c.min="0";c.max="100";c.step="1";c.setAttribute("aria-label","Then and now: "+g.a.n+" – "+g.b.n);["pointerdown","click","keydown"].forEach(function(a){c.addEventListener(a,function(a){a.stopPropagation();});});c.addEventListener("input",function(){q(+c.value);});l.appendChild(e("div","tn-ctl",[n,c,o]));}else l.appendChild(e("div","tn-ctl",[n,o]));m.appendChild(l);q(h);return true;}
a.PORTAL.thenNow={clean:c,periods:e,pick:b,name:name,lay:d};})();
