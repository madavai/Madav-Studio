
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
function switchboard(ask) {
var SURFACES = ["slides", "dashboards", "data"], PAGES = ["slide", "theme", "end", "dash", "data"], LANGS = ["en", "fr", "es"], NEW_DAYS = 60;
var ID = /^[a-z][a-z0-9-]{0,29}$/, CAP = /^[a-z]+:([a-z0-9-]{1,30}|\*)$/, STATE = /^(on|none|later|later:[A-Za-z0-9-]{1,12})$/, DAY = /^\d{4}-\d{2}-\d{2}$/, PATH = /^[MmLlHhVvCcSsQqTtAaZz0-9 .,\-]{1,400}$/;
function isObj(v) {
return !!v && typeof v === "object" && !Array.isArray(v);
}
function text(t, n) {
return typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : "";
}
function copy(v) {
return JSON.parse(JSON.stringify(v));
}
function cleanRow(r) {
if (!isObj(r) || typeof r.id !== "string" || !ID.test(r.id)) return null;
var out = { id: r.id, group: typeof r.group === "string" && ID.test(r.group) ? r.group : "", icon: [], words: {}, caps: [] }, ok = true, w = isObj(r.words) ? r.words : {};
(Array.isArray(r.icon) ? r.icon : []).slice(0, 8).forEach(function(d) {
if (typeof d === "string" && PATH.test(d)) out.icon.push(d);
});
LANGS.forEach(function(l) {
var x = isObj(w[l]) ? w[l] : {}, name = text(x.name, 40);
if (!name) {
ok = false;
return;
}
out.words[l] = { name, line: text(x.line, 100) };
});
if (!ok || !out.group) return null;
(Array.isArray(r.caps) ? r.caps : []).forEach(function(c) {
if (typeof c === "string" && CAP.test(c) && out.caps.indexOf(c) < 0) out.caps.push(c);
});
SURFACES.forEach(function(s) {
out[s] = typeof r[s] === "string" && STATE.test(r[s]) ? r[s] : "none";
});
var n = Math.round(+r.rail);
if (n >= 1 && n <= 40 && typeof r.tool === "string" && ID.test(r.tool)) {
out.tool = r.tool;
out.rail = n;
out.at = (Array.isArray(r.at) ? r.at : []).filter(function(k, i, a) {
return PAGES.indexOf(k) >= 0 && a.indexOf(k) === i;
});
}
if (typeof r.since === "string" && DAY.test(r.since)) out.since = r.since;
var oa = SURFACES.filter(function(x) {
return Array.isArray(r.offAt) && r.offAt.indexOf(x) >= 0;
});
if (oa.length) out.offAt = oa;
var sc = ask.cleanSect(r.sect, r.id, out);
if (sc) out.sect = sc;
return out;
}
function cleanAll(raw) {
raw = isObj(raw) ? raw : {};
var groups2 = [], rows2 = [], sects = [], seen = {}, gs = {}, ss = {};
(Array.isArray(raw.groups) ? raw.groups : []).forEach(function(g) {
if (!isObj(g) || typeof g.id !== "string" || !ID.test(g.id) || gs[g.id]) return;
var w = {}, x = isObj(g.words) ? g.words : {};
LANGS.forEach(function(l) {
w[l] = text(x[l], 60) || text(x.en, 60) || g.id;
});
gs[g.id] = 1;
groups2.push({ id: g.id, words: w });
});
(Array.isArray(raw.sects) ? raw.sects : []).forEach(function(s) {
var c = ask.cleanSect(s, isObj(s) ? s.id : "", null);
if (c && !ss[c.id]) {
ss[c.id] = 1;
sects.push(c);
}
});
(Array.isArray(raw.rows) ? raw.rows : []).forEach(function(r) {
var c = cleanRow(r);
if (c && !seen[c.id] && gs[c.group]) {
seen[c.id] = 1;
if (c.sect && ss[c.id]) delete c.sect;
rows2.push(c);
}
});
return { groups: groups2, rows: rows2, sects };
}
function take(raw) {
made.tab = cleanAll(raw);
return made.tab;
}
function T(tab) {
return tab || made.tab || cleanAll({});
}
function rows(tab) {
return T(tab).rows;
}
function groups(tab) {
return T(tab).groups;
}
var IX = typeof WeakMap === "function" ?   new WeakMap() : null;
function row(id, tab) {
var l = rows(tab), ix = IX ? IX.get(l) : null;
if (ix && ix.n === l.length) return Object.prototype.hasOwnProperty.call(ix.m, id) ? ix.m[id] : null;
if (IX) {
var m =   Object.create(null);
for (var j = l.length - 1; j >= 0; j--) m[l[j].id] = l[j];
IX.set(l, { m, n: l.length });
return id in m ? m[id] : null;
}
for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
return null;
}
function surface(where) {
return where === "data" ? "data" : where === "dash" || where === "dashboards" ? "dashboards" : "slides";
}
function state(id, where, tab) {
var r = row(id, tab), v = r ? r[surface(where)] : "none", i = v.indexOf(":");
return { is: i < 0 ? v : v.slice(0, i), step: i < 0 ? "" : v.slice(i + 1) };
}
function built(id, where, tab) {
var r = row(id, tab);
if (!r) return false;
if (state(id, where, tab).is !== "on") return false;
return !(r.at && PAGES.indexOf(where) >= 0 && r.at.indexOf(where) < 0);
}
function can(id, s, tab) {
return state(id, s, tab).is === "on";
}
function clean(given) {
var out = {}, n = 0;
if (!isObj(given)) return out;
Object.keys(given).sort().forEach(function(k) {
if (!ID.test(k) || n >= 80) return;
var v = given[k], l = SURFACES.filter(function(s) {
return Array.isArray(v) && v.indexOf(s) >= 0;
});
if (l.length) {
out[k] = l;
n++;
}
});
return out;
}
function now() {
var c = ask.company(), a = c && c.admin;
return !!a && typeof a === "object" && !Array.isArray(a) ? a : {};
}
function startsOff(id, s, tab) {
var r = row(id, tab);
return !!(r && r.offAt && r.offAt.indexOf(s) >= 0);
}
function off(id, s, sw, tab) {
s = surface(s);
var l = (sw || now())[id];
return (Array.isArray(l) && l.indexOf(s) >= 0) !== startsOff(id, s, tab);
}
function set(sw, id, s, on, tab) {
var out = clean(sw), l;
s = surface(s);
if (!ID.test(String(id))) return out;
l = (out[id] || []).filter(function(x) {
return x !== s;
});
if (!on !== startsOff(id, s, tab)) l.push(s);
l = SURFACES.filter(function(x) {
return l.indexOf(x) >= 0;
});
if (l.length) out[id] = l;
else delete out[id];
return clean(out);
}
function allowed(id, where, sw, tab) {
return built(id, where, tab) && !off(id, where, sw, tab);
}
function rail(kind, sw, tab) {
kind = PAGES.indexOf(kind) >= 0 ? kind : "slide";
return rows(tab).filter(function(r) {
return r.rail;
}).sort(function(a, b) {
return a.rail - b.rail;
}).map(function(r) {
return { id: r.id, k: r.tool, on: allowed(r.id, kind, sw, tab) };
});
}
function of(capId, tab) {
var l = rows(tab), kind = String(capId).split(":")[0], i, hit = "";
for (i = 0; i < l.length; i++) if (l[i].caps.indexOf(capId) >= 0) return l[i].id;
for (i = 0; i < l.length; i++) if (l[i].caps.indexOf(kind + ":*") >= 0) {
hit = l[i].id;
break;
}
return hit;
}
function guard(reg, tab) {
var l = rows(tab), ids = (reg && reg.caps || []).map(function(c) {
return c.id;
}), none = [], twice = [], stray = [];
ids.forEach(function(id) {
var kind = id.split(":")[0], exact = l.filter(function(r) {
return r.caps.indexOf(id) >= 0;
}), wild = l.filter(function(r) {
return r.caps.indexOf(kind + ":*") >= 0;
});
if (exact.length > 1 || !exact.length && wild.length > 1) twice.push(id);
else if (!exact.length && !wild.length) none.push(id);
});
l.forEach(function(r) {
r.caps.forEach(function(c) {
var k = c.split(":"), hit = k[1] === "*" ? ids.some(function(id) {
return id.split(":")[0] === k[0];
}) : ids.indexOf(c) >= 0;
if (!hit) stray.push(r.id + " " + c);
});
});
return { none, twice, stray };
}
function shows(id, s, sw, tab) {
return built(id, s, tab) && !(can(id, s, tab) && off(id, s, sw, tab));
}
function differs(id, sw, tab) {
var a = shows(id, "slides", sw, tab), b = shows(id, "dashboards", sw, tab);
return a !== b || state(id, "data", tab).is !== "none" && shows(id, "data", sw, tab) !== a;
}
function days(d) {
var m = DAY.test(String(d)) ? String(d).split("-") : null;
if (!m) return NaN;
var y = +m[0], mo = +m[1], dd = +m[2];
if (mo < 1 || mo > 12 || dd < 1 || dd > 31) return NaN;
y -= mo <= 2 ? 1 : 0;
var era = Math.floor(y / 400), yoe = y - era * 400, doy = Math.floor((153 * (mo + (mo > 2 ? -3 : 9)) + 2) / 5) + dd - 1, doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
return era * 146097 + doe;
}
function isNew(r, today) {
var a = days(r && r.since), b = days(today);
return a === a && b === b && b >= a && b - a <= NEW_DAYS;
}
function find(q, lang, tab) {
var words = text(String(q == null ? "" : q), 60).toLowerCase().split(" ").filter(Boolean), L = LANGS.indexOf(lang) >= 0 ? lang : "en";
return rows(tab).filter(function(r) {
var hay = (r.words[L].name + " " + r.words[L].line + " " + r.words.en.name).toLowerCase();
return words.every(function(w) {
return hay.indexOf(w) >= 0;
});
});
}
var made = {
SURFACES,
PAGES,
NEW_DAYS,
tab: null,
cleanRow,
cleanAll,
take,
rows,
row,
groups,
surface,
state,
built,
can,
clean,
now,
off,
set,
allowed,
rail,
of,
guard,
differs,
isNew,
find,
copy
};
return made;
}
var names = { cutCoreSwitchboard: { switchboard } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/core-switchboard.ts", "carried": ["cutCoreSwitchboard"], "dropped": [], "where": [] });
})();
(function(){"use strict";var h=typeof window!=="undefined"?window:globalThis,d=(h.PORTAL=h.PORTAL||{});var a=d.cutCoreSwitchboard.switchboard({company:function(){return d.company;},cleanSect:p});var n=a.SURFACES,i=["en","fr","es"],r=a.rows,q=a.row,o=a.allowed;var c=/^[a-z][a-z0-9-]{0,29}$/,m=/^[MmLlHhVvCcSsQqTtAaZz0-9 .,\-]{1,400}$/;function b(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function e(a,b){return typeof a==="string"?a.replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function g(b){return b||d.core.tab||a.cleanAll({});}
var l=["all","stage","band","slides","hero","dash","data","file"],f=/^#[0-9A-Fa-f]{6}$/;function k(a,d){var c={};a=b(a)?a:{};i.forEach(function(b){c[b]=e(a[b],d)||e(a.en,d);});return c.en?c:null;}
function p(d,h,f){var g=b(d)?Math.round(+d.at):0;if(!(g>=1&&g<=99)||typeof h!=="string"||!c.test(h))return null;var a={id:h,at:g,icon:[],words:{},keep:"",mid:l.indexOf(d.mid)>=0?d.mid:"all",rows:[]},j=true,n=b(d.words)?d.words:{};(Array.isArray(d.icon)?d.icon:[]).slice(0,8).forEach(function(b){if(typeof b==="string"&&m.test(b))a.icon.push(b);});if(!a.icon.length&&f)a.icon=f.icon.slice();i.forEach(function(c){var g=b(n[c])?n[c]:{},d=f?f.words[c]:{},name=e(g.name,40)||d.name;if(!name){j=false;return;}a.words[c]={name:name,line:e(g.line,100)||d.line||""};});if(!j)return null;if(!f){if(typeof d.keep==="string"&&c.test(d.keep))a.keep=d.keep;return a;}
(Array.isArray(d.rows)?d.rows:[]).forEach(function(d){if(!b(d)||typeof d.k!=="string"||!c.test(d.k)||a.rows.length>=8||a.rows.some(function(a){return a.k===d.k;}))return;var f=k(d.words,40),e=[];if(!f)return;if(d.ctl==="colour"){a.rows.push({k:d.k,ctl:"colour",words:f});return;}
(Array.isArray(d.opts)?d.opts:[]).forEach(function(c){var a=b(c)?c.v:null,d=b(c)?k(c.words,24):null;if(d&&typeof a==="number"&&a===Math.floor(a)&&a>=0&&a<=99&&e.length<4&&!e.some(function(b){return b.v===a;}))e.push({v:a,words:d});});if(d.ctl==="seg"&&e.length>=2)a.rows.push({k:d.k,ctl:"seg",words:f,opts:e});});return a.rows.length?a:null;}
function u(c,b){var a=g(b).sects.slice();r(b).forEach(function(d){if(d.sect&&n.some(function(a){return o(d.id,a,c,b);}))a.push(d.sect);});return a.map(function(b,a){return[b,a];}).sort(function(a,b){return a[0].at-b[0].at||a[1]-b[1];}).map(function(a){return a[0];});}
function j(d,e){var b=g(e).sects,c,a;for(a=0;a<b.length;a++)if(b[a].id===d)return b[a];c=q(d,e);return(c&&c.sect)||null;}
function s(a){return g(a).sects.map(function(a){return a.keep;}).filter(Boolean).concat("sects");}
function v(e){var d={},a=0;if(!b(e))return null;Object.keys(e).sort().forEach(function(j){var i=e[j],h={},g=0;if(!c.test(j)||!b(i)||a>=24)return;Object.keys(i).sort().forEach(function(b){var a=i[b];if(!c.test(b)||g>=8)return;if(typeof a==="number"&&a===Math.floor(a)&&a>=0&&a<=99){h[b]=a;g++;}else if(typeof a==="string"&&f.test(a)){h[b]=a.toUpperCase();g++;}});if(g){d[j]=h;a++;}});return a?d:null;}
function t(g,c,e,h){var d=j(g,h),a={};if(!d)return null;c=b(c)?c:{};d.rows.forEach(function(b){var d=c[b.k];if(b.ctl==="colour")a[b.k]=typeof d==="string"&&f.test(d)?d.toUpperCase():f.test(String(e))?String(e).toUpperCase():"";else a[b.k]=b.opts.some(function(a){return a.v===d;})?d:b.opts[0].v;});return a;}
a.sects=u;a.sect=j;a.sectKeys=s;a.sectsKeep=v;a.sectNow=t;d.core=a;d.core.tab=null;})();
