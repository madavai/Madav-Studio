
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
var S = 1e4;
var MAX = 9007199254740991;
function units(x) {
if (typeof x !== "number" || !isFinite(x)) return null;
const n2 = Math.round(x * S);
return n2 / S === x && Math.abs(n2) <= MAX ? n2 : null;
}
function whole(v) {
const n2 = Math.round(Math.abs(v));
return v < 0 && n2 ? -n2 : n2;
}
function plain(v) {
let a = Math.abs(v), t;
if (a >= 1 && a < 1e3) {
t = a < 100 ? 100 : 10;
const n2 = units(a);
a = Math.round(n2 === null ? a * t : n2 * t / S) / t;
if (a % 1) return (v < 0 ? "-" : "") + a;
}
if (!(a > 0 && a < 1)) return (v < 0 ? "-" : "") + String(Math.round(a)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
t = a.toFixed(4);
if (!+t) t = a.toFixed(Math.min(20, Math.ceil(-Math.log(a) / Math.LN10)));
t = t.replace(/\.?0+$/, "") || "0";
return (v < 0 && t !== "0" ? "-" : "") + t;
}
function pct(v) {
const a = Math.abs(v);
let t = a >= 10 || !a ? String(Math.round(a)) : a.toFixed(1);
if (a && !+t) t = plain(+a.toPrecision(1));
return (v < 0 && +t ? "-" : "") + t + "%";
}
function cell(v) {
return v == null ? "" : Math.abs(v) < 1 ? +plain(v) : Math.round(v * 100) / 100;
}
function parts(a, dec) {
const t = a.toFixed(dec).split(".");
t[0] = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
return t.join(".");
}
function shape(v, o) {
if (v == null || isNaN(v)) return "\u2013";
const nf = o.nf || "", dec = o.dec === "" || o.dec == null ? null : +o.dec, a = Math.abs(v);
if (nf === "acc" && !a) return "\u2013";
const cur = nf === "cur" || nf === "acc" || nf !== "num" && o.money ? o.cur || "" : "", tail = nf === "cur" || nf === "acc" ? "" : o.tail || "";
const t = nf === "k" ? parts(a / 1e3, dec == null ? 1 : dec) + "K" : nf === "mil" ? parts(a / 1e6, dec == null ? 2 : dec) + "M" : dec == null ? plain(a) : parts(a, dec);
return nf === "acc" ? v < 0 ? "(" + cur + t + ")" : cur + t : (v < 0 ? "-" : "") + cur + t + tail;
}
function word(given) {
const name = String(given == null ? "" : given);
return /^[A-Z][^A-Z]*$/.test(name) ? name.charAt(0).toLowerCase() + name.slice(1) : name;
}
var exact = { shape, plain, cell, pct, word, whole };
var names = { exact };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/exact.ts", "carried": ["exact"], "dropped": [], "where": [] });
})();
(function(){var b=10000,c=9007199254740991;var a=PORTAL.exact;a.S=b;a.on=true;a.counts={plain:0};function g(d){if(typeof d!=="number"||!isFinite(d))return null;var a=Math.round(d*b);return a/b===d&&Math.abs(a)<=c?a:null;}
function d(d,g){if(d==null)d=0;if(!a.on)return d+g;if(typeof g==="number"){var f=Math.round(g*b),e=d===0?0:Math.round(d*b),h=e+f;if(f/b===g&&e/b===d&&f<=c&&f>=-c&&e<=c&&e>=-c&&h<=c&&h>=-c)return h/b;}
a.counts.plain++;return d+g;}
function e(a){return a/b;}
function f(c){var b=0;for(var a=0;a<c.length;a++)b=d(b,c[a]);return b;}
a.units=g;a.add=d;a.of=e;a.sum=f;})();
PORTAL.howmade=(function(){var a={avg:["average","avg","\u00d8"],sum:["sum","sum","\u03a3"],div:["divided","div.","\u00f7"]},e=0.6;function c(){return PORTAL.shell&&PORTAL.shell.lang;}
function d(b,c,d){if(b)return b==="div"?"div":"avg";var a=PORTAL.ingest&&PORTAL.ingest.page;return a&&a.rated&&a.rated(String(c==null?"":c),d||{})?"sum":"";}
function i(a){return!a||a.way||a.made?"":a.over?"div":a.avg||a.mean?"avg":a.how||(a.sum===true?d(false,a.label,{money:a.cur}):"");}
function b(d){var b=c();return a[d].map(function(a,c){return c<2&&b&&b.t?b.t(a):a;});}
function j(a,c,d){return(c==null?"\u2013":b("div")[0]+" "+d)+" "+(c===1?a.one:a.many);}
function h(h,f){var d=h.createElement("span"),i=d.appendChild(h.createElement("i")),e=c(),g=function(){var a=b(f);d.title=a[0];d.setAttribute("aria-label",a[0]);d.setAttribute("data-s",a[1]);};d.className="howm howm-"+f;d.setAttribute("role","img");i.setAttribute("data-z",a[f][2]);if(e&&e.told)e.told(d,g);else g();return d;}
function g(b,j,i){if(!a[j]||!b)return b;var f=b.ownerDocument,d=b.querySelector("[data-acc]"),g=h(f,j),e,c;if(d&&d.children.length>1){d.style.alignItems="baseline";d.insertBefore(g,d.children[1]);return b;}
e=f.createElement("span");e.className="howm-f";while(b.firstChild)e.appendChild(b.firstChild);c=b.appendChild(f.createElement("span"));c.className="howm-b"+(i==="left"?" howm-l":"");if(i==="left"){c.appendChild(e);c.appendChild(g);}else{c.appendChild(g);c.appendChild(e);if(i==="center")c.appendChild(f.createElement("span")).className="howm-e";}return b;}
function f(c,d){return!a[c]?"":b(c).filter(function(b,a){return(a<2?b.length*e:1)<=d;})[0]||"";}
return{of:d,measure:i,words:b,told:j,lay:g,fit:f};})();
