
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
var PLAY_SPEEDS = [0.5, 1, 2, 3];
var PLAY_USUAL = 1;
var MK = /^\d{4}-\d{2}$/;
var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var PLAY_KEYS = { k: "play", r: "replay", ",": "back", ".": "fwd", j: "jump", t: "bar" };
function isObj(v) {
return !!v && typeof v === "object" && !Array.isArray(v);
}
function playClean(tp) {
if (tp === 1 || tp === true) return {};
if (!isObj(tp)) return null;
var s = +tp.s;
return PLAY_SPEEDS.indexOf(s) >= 0 && s !== PLAY_USUAL ? { s } : {};
}
function playSecs(tp) {
var c = playClean(tp);
return c && c.s ? c.s : PLAY_USUAL;
}
function playMonths(list) {
return (Array.isArray(list) ? list : []).map(String).filter(function(m) {
return MK.test(m);
}).sort().filter(function(m, i, a) {
return a.indexOf(m) === i;
});
}
function playName(given) {
var m = String(given || "");
return MK.test(m) ? (MON[+m.slice(5) - 1] || m.slice(5)) + " " + m.slice(0, 4) : m;
}
function playFrame(M, i, w) {
if (!Array.isArray(M) || !M.length || i == null || !isFinite(+i)) return null;
var j = Math.max(0, Math.min(M.length - 1, Math.round(+i)));
return w === "one" ? [M[j]] : M.slice(0, j + 1);
}
function playPlace(M, m) {
if (!Array.isArray(M) || !M.length || typeof m !== "string" || !MK.test(m)) return null;
var at = 0;
for (var i = 0; i < M.length; i++) if (M[i] <= m) at = i;
return at;
}
function playNext(given, act, months, v) {
var st = isObj(given) ? given : {}, n = Math.max(0, Math.round(+months || 0));
if (n < 1) return { i: null, on: false };
var last = n - 1, i = st.i == null || !isFinite(+st.i) ? null : Math.max(0, Math.min(last, Math.round(+st.i))), on = !!st.on;
if (act === "play") {
if (on) return { i, on: false };
return { i: i == null || i >= last ? 0 : i, on: n > 1 };
}
if (act === "pause") return { i, on: false };
if (act === "replay") return { i: 0, on: n > 1 };
if (act === "back") return { i: Math.max(0, (i == null ? last : i) - 1), on: false };
if (act === "fwd") return { i: i == null ? last : Math.min(last, i + 1), on: false };
if (act === "jump") return { i: isFinite(+v) && v !== null && v !== "" ? Math.max(0, Math.min(last, Math.round(+v))) : i, on: false };
if (act === "all") return { i: null, on: false };
if (act === "tick") {
if (!on) return { i, on: false };
if (i == null) return { i: 0, on: n > 1 };
if (i >= last) return { i: last, on: false };
return { i: i + 1, on: i + 1 < last };
}
return { i, on };
}
function playKeyOf(key) {
var k = typeof key === "string" && key.length === 1 ? key.toLowerCase() : "";
return PLAY_KEYS[k] || "";
}
var names = {
cutTimeplayMonthsFrameShows: { PLAY_SPEEDS, PLAY_USUAL, PLAY_KEYS, playClean, playSecs, playMonths, playName, playFrame, playPlace, playNext, playKeyOf }
};
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/timeplay-months-frame-shows.ts", "carried": ["cutTimeplayMonthsFrameShows"], "dropped": [], "where": [] });
})();
(function(){"use strict";var a=typeof window!=="undefined"?window:globalThis;a.PORTAL=a.PORTAL||{};var j=a.PORTAL.cutTimeplayMonthsFrameShows.PLAY_SPEEDS,c=a.PORTAL.cutTimeplayMonthsFrameShows.PLAY_USUAL,i=a.PORTAL.cutTimeplayMonthsFrameShows.PLAY_KEYS;function l(b){return a.PORTAL.cutTimeplayMonthsFrameShows.playClean.apply(this,arguments);}
function h(b){return a.PORTAL.cutTimeplayMonthsFrameShows.playSecs.apply(this,arguments);}
function e(b){return a.PORTAL.cutTimeplayMonthsFrameShows.playMonths.apply(this,arguments);}
function name(b){return a.PORTAL.cutTimeplayMonthsFrameShows.playName.apply(this,arguments);}
function d(b,c,d){return a.PORTAL.cutTimeplayMonthsFrameShows.playFrame.apply(this,arguments);}
function o(b,c){return a.PORTAL.cutTimeplayMonthsFrameShows.playPlace.apply(this,arguments);}
function f(d,b,c,e){return a.PORTAL.cutTimeplayMonthsFrameShows.playNext.apply(this,arguments);}
function m(b){return a.PORTAL.cutTimeplayMonthsFrameShows.playKeyOf.apply(this,arguments);}
var b=[];function g(e){var d={i:null,on:false},g=null;function i(){if(g){a.clearTimeout(g);g=null;}}
function k(){i();if(!d.on)return;g=a.setTimeout(function(){g=null;if(!h.alive()){i();return;}j("tick");},Math.max(150,(+e.s()||c)*1000));}
function j(a,c){var b=d.i;d=f(d,a,e.n(),c);if(d.i!==b||a==="all"||a==="replay")e.put(d.i);k();if(e.told)e.told(d);return d;}
var h={st:function(){return d;},act:j,stop:function(){i();d={i:d.i,on:false};if(e.told)e.told(d);},alive:function(){return typeof e.alive==="function"?!!e.alive():true;}};b.push(h);return h;}
function k(a){var c=0;b=b.filter(function(a){return a.alive();});b.forEach(function(d){var b=d.st();if(a==="pause"&&!b.on)return;if(a==="resume"){if(b.on||b.i==null)return;d.act("play");c++;return;}if(a==="replay"&&b.i==null&&!b.on)return;d.act(a);c++;});return c;}
function p(){b=b.filter(function(a){return a.alive();});return b.some(function(a){return a.st().on;});}
function n(m,i){var n=a.document,t=a.PORTAL;if(!n||!m||!i||i.still)return false;var f=i.eng||null;try{f=f||(t.farWake?t.farWake(i.page):null);}catch(a){f=null;}if(!f||!f.pin||!f.lens||!f.about)return false;var q=null;try{q=f.about(i.spec,true);}catch(a){q=null;}
var b=e(q&&q.months);if(b.length<2)return false;var r=m.classList&&m.classList.contains("panel")?m:m.querySelector(".panel")||m;var u=r.querySelector(":scope > .tp-box");if(u)u.remove();function l(d,b,c){var a=n.createElement(d);if(b)a.className=b;(c||[]).forEach(function(b){a.appendChild(typeof b==="string"?n.createTextNode(b):b);});return a;}
var k=l("div","tp-stage"),j=l("button","tp-play"),s=l("span","tp-lab"),c=l("input","tp-range"),o=l("div","tp-box",[k,l("div","tp-ctl",[j,s,c])]);j.type="button";s.setAttribute("translate","no");c.type="range";c.min="0";c.max=String(b.length-1);c.step="1";c.value=String(b.length-1);c.setAttribute("aria-label","Play through time: the month");function w(g){var e=Array.prototype.filter.call(r.children,function(a){return!a.classList.contains("panel-head")&&a!==o;});if(g==null){e.forEach(function(a){a.classList.remove("tp-off");});k.textContent="";k.hidden=true;return;}
var a=f.lens();try{if(i.base&&i.base.get&&a.put)a.put(i.base.get());a.set("month",d(b,g));}catch(a){}
var c=null;try{c=f.pin(i.spec,a);}catch(a){c=null;}if(!c)return;e.forEach(function(a){a.classList.add("tp-off");});k.hidden=false;k.textContent="";k.appendChild(c);}
var p=g({n:function(){return b.length;},s:function(){return h(i.tp);},put:w,alive:function(){return o.isConnected;},told:v});function v(d){d=d||p.st();var a=!!d.on,e=d.i==null?b.length-1:d.i;j.textContent="";j.appendChild(x(a?"M8 5v14M16 5v14":"M7 5l12 7-12 7z"));j.setAttribute("aria-label",a?"Pause":"Play through time");j.title=a?"Pause":"Play through time";j.setAttribute("aria-pressed",a?"true":"false");s.textContent=d.i==null?name(b[0])+" – "+name(b[b.length-1]):name(b[e]);c.value=String(e);c.setAttribute("aria-valuetext",name(b[e]));o.classList.toggle("tp-on",a);}
function x(d){var b="http://www.w3.org/2000/svg",a=n.createElementNS(b,"svg"),c=n.createElementNS(b,"path");a.setAttribute("viewBox","0 0 24 24");a.setAttribute("aria-hidden","true");c.setAttribute("d",d);a.appendChild(c);return a;}
["pointerdown","click","keydown","dblclick"].forEach(function(a){o.addEventListener(a,function(a){a.stopPropagation();});});j.addEventListener("click",function(){p.act("play");});c.addEventListener("input",function(){p.act("jump",+c.value);});k.hidden=true;r.appendChild(o);v();m._tp=p;return true;}
a.PORTAL.timePlay={SPEEDS:j,S0:c,clean:l,secs:h,months:e,name:name,frame:d,place:o,next:f,keyOf:m,KEYS:i,runner:g,lay:n,all:k,playing:p};})();
