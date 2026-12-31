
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
var WORK_HOW = ["sum", "avg", "count", "ratio", "is"];
function isObj(v) {
return !!v && typeof v === "object" && !Array.isArray(v);
}
function clean(s, n2) {
return String(s == null ? "" : s).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n2 || 120);
}
function fill(fr, vals) {
return String(fr || "").replace(/\{(\w+)\}/g, (_, k) => vals[k] != null ? String(vals[k]) : "");
}
function workRows(count2, lang) {
const n2 = Math.max(0, Math.round(+count2 || 0)), sep = lang === "fr" ? "\u202F" : lang === "es" ? "." : ",";
return String(n2).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}
function workSay(working, ways) {
const w = isObj(working) ? working : {}, o = ways || {};
const F = isObj(o.frames) ? o.frames : {}, lang = o.lang || "en";
const how = WORK_HOW.indexOf(w.how) >= 0 ? w.how : "sum", n2 = Math.max(0, Math.round(+w.n || 0));
const vals = {
v: clean(w.v, 40),
m: clean(w.m, 80),
rows: n2 === 1 ? fill(F.workRow, {}) : fill(F.workRows, { n: workRows(n2, lang) }),
file: clean(w.file, 80),
when: clean(w.when, 60)
};
let lines = [fill(F["work" + how.charAt(0).toUpperCase() + how.slice(1)], vals)];
if (vals.file) lines.push(fill(vals.when ? F.workFrom : F.workFrom0, vals));
const fs = (Array.isArray(w.f) ? w.f : []).map((x) => clean(x, 80)).filter(Boolean).slice(0, 6);
lines.push(fs.length ? fill(w.own ? F.workOwn : F.workF, { f: fs.join(" \xB7 ") }) : fill(F.workF0, {}));
lines = lines.filter(Boolean);
return { head: vals.m || vals.v, lines, text: lines.join(" ") };
}
var names = { cutWorkingSaidSentences: { WORK_HOW, workRows, workSay } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/working-said-sentences.ts", "carried": ["cutWorkingSaidSentences"], "dropped": [], "where": [] });
})();
(function(){"use strict";var e=typeof window!=="undefined"?window:globalThis,h=(e.PORTAL=e.PORTAL||{});var l=450,r=6;var q=h.cutWorkingSaidSentences.WORK_HOW,w=h.cutWorkingSaidSentences.workRows,p=h.cutWorkingSaidSentences.workSay;var i=[],a=null,c=null,d=null,g=false,f=false;function s(a){return!!(a&&a.closest&&a.closest("button,a,input,select,textarea,[contenteditable],[role=button],[role=slider],[role=tab],.cv-chip,.cv-ctl,[data-ctl]"));}
function n(a){try{return!!a.root.isConnected&&(typeof a.o.can==="function"?!!a.o.can():true);}catch(a){return false;}}
function b(){clearTimeout(c);c=null;d=null;if(a){a.remove();a=null;}}
function k(h){if(a)return;var c=h[0].root.ownerDocument||e.document,d=c.defaultView||e,g=d.innerWidth||1024,f=d.innerHeight||768,b=c.createElement("div");b.className="wk-layer";b.id="wk-layer";b.setAttribute("role","status");b.setAttribute("aria-live","polite");h.forEach(function(a){var d=[],h="en",e=null;try{d=a.o.list()||[];h=a.o.lang?a.o.lang():"en";e=a.o.frames?a.o.frames():null;}catch(a){d=[];}
d.forEach(function(d,l){if(!d||!d.node||!d.node.getBoundingClientRect)return;var i=d.node.getBoundingClientRect();if(!i.width||i.bottom<0||i.top>f)return;var k=p(d.w,{frames:e,lang:h}),a=c.createElement("div"),j=c.createElement("b");a.className="wk-card";a.setAttribute("data-wk",String(d.id||l));a.setAttribute("translate","no");j.textContent=k.head;a.appendChild(j);k.lines.forEach(function(d){var b=c.createElement("span");b.textContent=d;a.appendChild(b);});a.style.left=Math.max(8,Math.min(g-288,Math.round(i.left+8)))+"px";a.style.top=Math.max(8,Math.min(f-40,Math.round(i.top+8)))+"px";b.appendChild(a);});});if(b.firstChild){c.body.appendChild(b);a=b;}}
var j=typeof WeakRef==="function"&&typeof WeakMap==="function",m=j?new WeakMap():null;function o(){var a=[];i=i.filter(function(c){var b=j?(c.deref()&&m.get(c.deref())):c;if(!b)return false;if(!j){if(b.root.isConnected)b.seen=1;else if(b.seen)return false;}a.push(b);return true;});return a;}
function v(){return o().filter(n);}
function t(g){if(!g||g.__wkOn)return;g.__wkOn=1;function h(){if(c){clearTimeout(c);c=null;}d=null;if(a&&!f)b();}
g.addEventListener("pointerup",h,true);g.addEventListener("pointercancel",h,true);g.addEventListener("keydown",function(c){if(c.key==="Escape"&&a){f=false;b();return;}
if((c.key!=="w"&&c.key!=="W")||c.ctrlKey||c.metaKey||c.altKey||c.repeat)return;var d=c.composedPath?c.composedPath()[0]:c.target;if(d&&(d.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(d.tagName||"")))return;var e=v();if(!e.length)return;f=true;k(e);});g.addEventListener("keyup",function(a){if((a.key==="w"||a.key==="W")&&f){f=false;b();}});(g.defaultView||e).addEventListener("scroll",function(){if(a){f=false;b();}},true);}
function u(f,q){if(!f||typeof f.addEventListener!=="function")return null;q=q||{};var p=o().filter(function(a){return a.root===f;})[0];if(p){p.o=q;return{on:function(){k([p]);},off:b};}
var h={root:f,o:q};if(j){m.set(f,h);i.push(new WeakRef(f));}else i.push(h);t(f.ownerDocument||e.document);f.addEventListener("pointerdown",function(e){g=false;if(e.button||s(e.composedPath?e.composedPath()[0]:e.target)||!n(h))return;b();d={x:e.clientX,y:e.clientY};c=setTimeout(function(){c=null;k([h]);if(a)g=true;},l);});f.addEventListener("pointermove",function(c){if(d&&!a&&Math.abs(c.clientX-d.x)+Math.abs(c.clientY-d.y)>r)b();});f.addEventListener("contextmenu",function(b){if(a||g)b.preventDefault();});f.addEventListener("click",function(a){if(g){g=false;a.stopPropagation();a.preventDefault();}},true);return{on:function(){k([h]);},off:b};}
h.working={say:p,rows:w,hold:u,HOW:q,HOLD:l};})();
