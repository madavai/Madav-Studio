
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
var REGISTER_FRAMES = {
en: {
mo: "{thing} {does} {ease} when {by}.",
rc: "When {when}, {thing} {then}.",
ctl: "{ctl} \u201C{nm}\u201D moves",
ctl0: "{ctl} moves",
and: " and ",
sep: ", ",
libMo: "{does} when {by}",
libRc: "When {when}: {then}",
libData: "{block}, with {data}",
why: "Your data has {data}: {name}.",
whyOn: "A ready effect for {thing}.",
whyHas: "{thing} has {data}.",
whyData: "Your data has {data}.",
tile: "{form}: {m} by {by}.",
tile0: "{form}: {m}.",
blkLead: "{top} leads {m} with {v}, {p} of the whole.",
blkLead1: "{top} leads {m} with {v}.",
blkFig: "{m} stands at {v}.",
blkFigT: "{m} stands at {v}, {p} of its target.",
blkRise: "{m} rose {p} from {a} to {b}.",
blkFall: "{m} fell {p} from {a} to {b}.",
blkHeld: "{m} held at {v} from {a} to {b}.",
workSum: "{v} = the sum of {m} over {rows}.",
workAvg: "{v} = the average of {m} over {rows}.",
workCount: "{v} = {m}, each counted once, in {rows}.",
workRatio: "{v} = {m}, worked out from the totals of {rows}.",
workIs: "{v} = {m}, read from {rows}.",
workRows: "{n} rows",
workRow: "one row",
workFrom: "From {file}, {when}.",
workFrom0: "From {file}.",
workF: "Filters in force: {f}.",
workF0: "Filters in force: none.",
workOwn: "Its own filters, whatever the page says: {f}.",
remHalf: "{n} alone is more than half of {t}: {p}.",
remBig: "{n} is the largest of {t}: {v}, {p} of the whole.",
remRise: "{n} rose fastest in {t}: up {p} in {m}, from {a} to {b}.",
remFall: "{n} fell the most in {t}: down {p} in {m}, from {a} to {b}.",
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
},
fr: {
mo: "{thing} {does} {ease} quand {by}.",
rc: "Quand {when}, {thing} {then}.",
ctl: "{ctl} \xAB {nm} \xBB bouge",
ctl0: "{ctl} bouge",
and: " et ",
sep: ", ",
libMo: "{does} quand {by}",
libRc: "Quand {when} : {then}",
libData: "{block}, avec {data}",
why: "Vos donn\xE9es ont {data} : {name}.",
whyOn: "Un effet pr\xEAt pour {thing}.",
whyHas: "{thing} contient {data}.",
whyData: "Vos donn\xE9es ont {data}.",
tile: "{form} : {m} par {by}.",
tile0: "{form} : {m}.",
blkLead: "{top} m\xE8ne {m} avec {v}, {p} du total.",
blkLead1: "{top} m\xE8ne {m} avec {v}.",
blkFig: "{m} s\u2019\xE9tablit \xE0 {v}.",
blkFigT: "{m} s\u2019\xE9tablit \xE0 {v}, {p} de son objectif.",
blkRise: "{m} a augment\xE9 de {p} de {a} \xE0 {b}.",
blkFall: "{m} a baiss\xE9 de {p} de {a} \xE0 {b}.",
blkHeld: "{m} est rest\xE9 \xE0 {v} de {a} \xE0 {b}.",
workSum: "{v} = la somme de {m} sur {rows}.",
workAvg: "{v} = la moyenne de {m} sur {rows}.",
workCount: "{v} = {m}, chacun compt\xE9 une fois, dans {rows}.",
workRatio: "{v} = {m}, calcul\xE9 \xE0 partir des totaux de {rows}.",
workIs: "{v} = {m}, lu dans {rows}.",
workRows: "{n} lignes",
workRow: "une ligne",
workFrom: "De {file}, {when}.",
workFrom0: "De {file}.",
workF: "Filtres en vigueur : {f}.",
workF0: "Filtres en vigueur : aucun.",
workOwn: "Ses propres filtres, quoi que dise la page : {f}.",
remHalf: "{n} fait \xE0 lui seul plus de la moiti\xE9 de {t} : {p}.",
remBig: "{n} est le plus grand de {t} : {v}, {p} du total.",
remRise: "{n} a le plus progress\xE9 dans {t} : en hausse de {p} en {m}, de {a} \xE0 {b}.",
remFall: "{n} a le plus recul\xE9 dans {t} : en baisse de {p} en {m}, de {a} \xE0 {b}.",
ntSpike: "{t} : {m} a bondi \xE0 {v}, {p} au-dessus de la moyenne des {b}.",
ntDip: "{t} : {m} est tomb\xE9 \xE0 {v}, {p} sous la moyenne des {b}.",
ntHigh: "{t} : {m} est un record, {v}, le plus haut de {c}.",
ntLow: "{t} : {m} est un record \xE0 la baisse, {v}, le plus bas de {c}.",
ntBreakUp: "{t} : une hausse de {c} s\u2019est rompue en {m}, \xE0 {v}.",
ntBreakDown: "{t} : une baisse de {c} s\u2019est rompue en {m}, \xE0 {v}.",
ntBd: "{n} jours pr\xE9c\xE9dents",
ntBw: "{n} semaines pr\xE9c\xE9dentes",
ntBm: "{n} mois pr\xE9c\xE9dents",
ntBq: "{n} trimestres pr\xE9c\xE9dents",
ntBy: "{n} ann\xE9es pr\xE9c\xE9dentes",
ntCd: "{n} jours",
ntCw: "{n} semaines",
ntCm: "{n} mois",
ntCq: "{n} trimestres",
ntCy: "{n} ann\xE9es",
ntQ: "T",
ntW: "S"
},
es: {
mo: "{thing} {does} {ease} cuando {by}.",
rc: "Cuando {when}, {thing} {then}.",
ctl: "{ctl} \xAB{nm}\xBB se mueve",
ctl0: "{ctl} se mueve",
and: " y ",
sep: ", ",
libMo: "{does} cuando {by}",
libRc: "Cuando {when}: {then}",
libData: "{block}, con {data}",
why: "Sus datos tienen {data}: {name}.",
whyOn: "Un efecto listo para {thing}.",
whyHas: "{thing} tiene {data}.",
whyData: "Sus datos tienen {data}.",
tile: "{form}: {m} por {by}.",
tile0: "{form}: {m}.",
blkLead: "{top} lidera {m} con {v}, {p} del total.",
blkLead1: "{top} lidera {m} con {v}.",
blkFig: "{m} se sit\xFAa en {v}.",
blkFigT: "{m} se sit\xFAa en {v}, {p} de su objetivo.",
blkRise: "{m} subi\xF3 un {p} de {a} a {b}.",
blkFall: "{m} baj\xF3 un {p} de {a} a {b}.",
blkHeld: "{m} se mantuvo en {v} de {a} a {b}.",
workSum: "{v} = la suma de {m} en {rows}.",
workAvg: "{v} = el promedio de {m} en {rows}.",
workCount: "{v} = {m}, cada uno contado una vez, en {rows}.",
workRatio: "{v} = {m}, calculado a partir de los totales de {rows}.",
workIs: "{v} = {m}, le\xEDdo en {rows}.",
workRows: "{n} filas",
workRow: "una fila",
workFrom: "De {file}, {when}.",
workFrom0: "De {file}.",
workF: "Filtros vigentes: {f}.",
workF0: "Filtros vigentes: ninguno.",
workOwn: "Sus propios filtros, diga lo que diga la p\xE1gina: {f}.",
remHalf: "{n} es por s\xED solo m\xE1s de la mitad de {t}: {p}.",
remBig: "{n} es el mayor de {t}: {v}, {p} del total.",
remRise: "{n} fue lo que m\xE1s subi\xF3 en {t}: {p} m\xE1s en {m}, de {a} a {b}.",
remFall: "{n} fue lo que m\xE1s baj\xF3 en {t}: {p} menos en {m}, de {a} a {b}.",
ntSpike: "{t}: {m} salt\xF3 a {v}, {p} por encima de la media de {b}.",
ntDip: "{t}: {m} cay\xF3 a {v}, {p} por debajo de la media de {b}.",
ntHigh: "{t}: {m} es un r\xE9cord, {v}, el m\xE1s alto de {c}.",
ntLow: "{t}: {m} es un r\xE9cord a la baja, {v}, el m\xE1s bajo de {c}.",
ntBreakUp: "{t}: una subida de {c} se rompi\xF3 en {m}, hasta {v}.",
ntBreakDown: "{t}: una bajada de {c} se rompi\xF3 en {m}, hasta {v}.",
ntBd: "los {n} d\xEDas anteriores",
ntBw: "las {n} semanas anteriores",
ntBm: "los {n} meses anteriores",
ntBq: "los {n} trimestres anteriores",
ntBy: "los {n} a\xF1os anteriores",
ntCd: "{n} d\xEDas",
ntCw: "{n} semanas",
ntCm: "{n} meses",
ntCq: "{n} trimestres",
ntCy: "{n} a\xF1os",
ntQ: "T",
ntW: "S"
}
};
var REGISTER_DATA = {
measure: { en: "a measure", fr: "une mesure", es: "una medida", w: 0 },
two: { en: "a second measure", fr: "une deuxi\xE8me mesure", es: "una segunda medida", w: 3 },
month: { en: "months", fr: "des mois", es: "meses", w: 2 },
grouping: { en: "a grouping", fr: "un regroupement", es: "una agrupaci\xF3n", w: 1 },
countries: { en: "countries", fr: "des pays", es: "pa\xEDses", w: 5 },
target: { en: "a target", fr: "un objectif", es: "un objetivo", w: 4 },
range: { en: "a range of figures", fr: "une plage de chiffres", es: "un intervalo de cifras", w: 1 },
figure: { en: "a figure in words", fr: "un chiffre dans le texte", es: "una cifra en el texto", w: 1 },
stages: { en: "stages in order", fr: "des \xE9tapes dans l\u2019ordre", es: "etapas en orden", w: 3 },
levels: { en: "a hierarchy of groupings", fr: "une hi\xE9rarchie de regroupements", es: "una jerarqu\xEDa de agrupaciones", w: 4 }
};
var REGISTER_PHRASE = {
en: {
by: ["by", "per", "over", "across"],
of: ["of", "on", "about"],
in: ["in", "for", "during", "at"],
last: ["last", "past", "latest"],
target: ["target", "goal", "to"],
top: ["top", "first"],
mo: ["monthly", "month by month", "over time"],
skip: ["a", "an", "the", "and", "that", "which", "its", "show", "me", "make", "it", "with", "like", "please", "i", "want", "see", "give", "chart", "graph"],
num: ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"],
shape: ["shape", "shapes", "form", "pointing", "pointed", "facing", "towards", "toward", "going", "goes", "to", "sided", "side", "sides"],
alias: ["3: triangle", "5: pentagon", "6: hexagon", "7: heptagon", "8: octagon", "10: decagon", "12: dodecagon", "circle: oval", "ellipse: oval", "round: oval", "square: rectangle", "box: rectangle", "rhombus: diamond", "cylinder: can", "bubble: callout", "speech: callout", "burst: explosion", "seal: explosion", "donut: ring", "doughnut: ring", "bolt: lightning", "smiley: smiling", "banner: ribbon"]
},
fr: {
by: ["par", "selon"],
of: ["de", "du", "des", "d", "sur"],
in: ["en", "pour", "dans", "pendant", "au"],
last: ["dernier", "derniers", "derni\xE8re", "derni\xE8res"],
target: ["objectif", "cible", "jusqu"],
top: ["premiers", "top"],
mo: ["mensuel", "mois par mois", "dans le temps"],
skip: ["le", "la", "les", "l", "un", "une", "et", "qui", "que", "se", "s", "montre", "moi", "montrez", "fais", "faire", "avec", "comme", "je", "veux", "voir", "graphique"],
num: ["un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze"],
shape: ["forme", "formes", "pointant", "point\xE9e", "point\xE9", "orient\xE9e", "orient\xE9", "vers", "qui", "va", "c\xF4t\xE9", "c\xF4t\xE9s", "\xE0", "au", "aux"],
alias: ["cercle: ovale", "ellipse: ovale", "rond: ovale", "carr\xE9: rectangle", "bo\xEEte: rectangle", "pointe: branche", "pointes: branches", "beignet: anneau", "banni\xE8re: ruban"]
},
es: {
by: ["por", "seg\xFAn"],
of: ["de", "del", "sobre"],
in: ["en", "para", "durante"],
last: ["\xFAltimo", "\xFAltimos", "\xFAltima", "\xFAltimas"],
target: ["objetivo", "meta", "hasta"],
top: ["primeros", "top"],
mo: ["mensual", "mes a mes", "en el tiempo"],
skip: ["el", "la", "los", "las", "un", "una", "y", "que", "se", "muestra", "mu\xE9strame", "me", "haz", "hacer", "con", "como", "quiero", "ver", "gr\xE1fico", "a"],
num: ["uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce"],
shape: ["forma", "formas", "apuntando", "apunta", "orientada", "orientado", "hacia", "va", "lado", "lados", "al"],
alias: ["c\xEDrculo: \xF3valo", "elipse: \xF3valo", "redondo: \xF3valo", "cuadrado: rect\xE1ngulo", "caja: rect\xE1ngulo", "bocadillo: llamada", "dona: anillo", "pancarta: cinta"]
}
};
var names = { cutRegisterJsonSentencePatternsNames: { REGISTER_FRAMES, REGISTER_DATA, REGISTER_PHRASE } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/register-json-sentence-patterns-names.ts", "carried": ["cutRegisterJsonSentencePatternsNames"], "dropped": [], "where": [] });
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
function descriptions(ask) {
var KINDS = ["controller", "driver", "follower", "ease", "when", "then", "block", "form", "dash", "deck", "look", "living", "phrase", "idea", "enter", "follow", "option", "out", "pace", "sticker"], LANGS = ["en", "fr", "es"];
var BEATS = ["show", "hover", "press", "drag", "move", "set", "play", "wait"], ONS = ["slide", "dashboard", "slides"];
var PHRASE_KEYS = ["by", "of", "in", "last", "target", "top", "mo", "skip", "num", "shape", "alias"];
var FRAME_KEYS = ["mo", "rc", "ctl", "ctl0", "and", "sep", "libMo", "libRc", "libData", "why", "whyOn", "whyHas", "whyData", "tile", "tile0", "blkLead", "blkLead1", "blkFig", "blkFigT", "workSum", "workAvg", "workCount", "workRatio", "workIs", "workRows", "workRow", "workFrom", "workFrom0", "workF", "workF0", "workOwn", "remHalf", "remBig", "remRise", "remFall", "ntSpike", "ntDip", "ntHigh", "ntLow", "ntBreakUp", "ntBreakDown", "ntBd", "ntBw", "ntBm", "ntBq", "ntBy", "ntCd", "ntCw", "ntCm", "ntCq", "ntCy", "ntQ", "ntW"];
var SRC = { controller: "controllers", driver: "drivers", follower: "followers", ease: "eases", when: "whens", then: "thens", block: "blocks", form: "forms", dash: "dash", deck: "deck", look: "looks", living: "livings", phrase: "phrases", idea: "ideas", enter: "enters", follow: "follows", option: "options", out: "outs", pace: "paces", sticker: "stickers" };
var ID = /^[a-z]+:[a-z0-9-]{1,30}$/, ACT = /^[a-z]+:([a-z0-9-]{1,30}|\*)$/, STEP = /^[A-Za-z0-9-]{1,12}$/;
var THING = { shape: "block:shape", text: "block:text", pic: "block:pic", icon: "block:icon", table: "block:table", chart: "block:chart", ctl: "block:ctl", logo: "block:logo", blk: "block:blk" };
var DATA_KINDS = ["controller", "form", "dash", "living"];
function isObj(v) {
return !!v && typeof v === "object" && !Array.isArray(v);
}
function text(t, n) {
return typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : "";
}
var GALS = ["steps", "controllers"];
function clean(d, data) {
if (!isObj(d) || typeof d.id !== "string" || !ID.test(d.id)) return null;
var kind = d.id.split(":")[0];
if (KINDS.indexOf(kind) < 0 || d.kind != null && d.kind !== kind) return null;
var out = { id: d.id, kind, words: {} }, w = isObj(d.words) ? d.words : {}, ok = true;
LANGS.forEach(function(l) {
var x = isObj(w[l]) ? w[l] : {}, name = text(x.name, 80);
if (!name) {
ok = false;
return;
}
out.words[l] = { name, syn: (Array.isArray(x.syn) ? x.syn : []).map(function(s) {
return text(s, 40);
}).filter(Boolean).slice(0, 12), say: text(x.say, 120) || name.toLowerCase() };
if (text(x.sayd, 120)) out.words[l].sayd = text(x.sayd, 120);
if (text(x.line, 140)) out.words[l].line = text(x.line, 140);
});
if (!ok) return null;
var dk = isObj(data) ? data : null, isData = function(k) {
return typeof k === "string" && (!dk || Object.prototype.hasOwnProperty.call(dk, k));
};
if (isObj(d.needs)) {
var n = {}, a = (Array.isArray(d.needs.data) ? d.needs.data : []).filter(isData), b = (Array.isArray(d.needs.any) ? d.needs.any : []).filter(isData);
var th = (Array.isArray(d.needs.thing) ? d.needs.thing : []).filter(function(t) {
return t === "*" || typeof t === "string" && /^block:[a-z0-9-]+$/.test(t);
});
if (a.length) n.data = a.slice(0, 6);
if (b.length) n.any = b.slice(0, 6);
if (th.length) n.thing = th.slice(0, 12);
if (n.data || n.any || n.thing) out.needs = n;
}
var acts = (Array.isArray(d.acts) ? d.acts : []).filter(function(x) {
return typeof x === "string" && ACT.test(x);
}).slice(0, 12);
if (acts.length) out.acts = acts;
var of = Math.round(+d.offer);
if (of > 0) out.offer = Math.min(3, of);
var pv = isObj(d.preview) ? d.preview : {}, beats = (Array.isArray(pv.beats) ? pv.beats : []).filter(function(x) {
return isObj(x) && BEATS.indexOf(x.a) >= 0;
}).slice(0, 12).map(function(x) {
var o = { t: Math.max(0, Math.min(2e4, Math.round(+x.t || 0))), a: x.a };
if (typeof x.v === "number" && isFinite(x.v)) o.v = x.v;
else if (typeof x.v === "string" && text(x.v, 30)) o.v = text(x.v, 30);
return o;
});
out.preview = { on: ONS.indexOf(pv.on) >= 0 ? pv.on : "slide", beats: beats.length ? beats : [{ t: 0, a: "show" }] };
if (typeof d.step === "string" && STEP.test(d.step)) out.step = d.step;
if (isObj(d.set)) {
var st = {};
Object.keys(d.set).slice(0, 6).forEach(function(k) {
var v = d.set[k];
if (!/^[a-z][a-z0-9]{0,11}$/.test(k)) return;
if (typeof v === "boolean" || typeof v === "number" && isFinite(v)) st[k] = v;
else if (text(v, 40)) st[k] = text(v, 40);
});
if (Object.keys(st).length) out.set = st;
}
if (GALS.indexOf(d.gal) >= 0) out.gal = d.gal;
return out;
}
function cleanAll(raw) {
raw = isObj(raw) ? raw : {};
var frames = {}, data = {}, caps = [], seen = {};
LANGS.forEach(function(l) {
var f = isObj(raw.frames) && isObj(raw.frames[l]) ? raw.frames[l] : {};
frames[l] = {};
FRAME_KEYS.forEach(function(k) {
frames[l][k] = typeof f[k] === "string" ? f[k].replace(/[\u0000-\u001f<>]/g, "").slice(0, 120) : "";
});
});
Object.keys(isObj(raw.data) ? raw.data : {}).forEach(function(k) {
var x = raw.data[k];
if (!/^[a-z]{1,20}$/.test(k) || !isObj(x)) return;
var o = { w: Math.max(0, Math.min(9, Math.round(+x.w || 0))) };
LANGS.forEach(function(l) {
o[l] = text(x[l], 60) || k;
});
data[k] = o;
});
(Array.isArray(raw.caps) ? raw.caps : []).forEach(function(d) {
var c = clean(d, data);
if (c && !seen[c.id]) {
seen[c.id] = 1;
caps.push(c);
}
});
var phrase = {};
LANGS.forEach(function(l) {
var f = isObj(raw.phrase) && isObj(raw.phrase[l]) ? raw.phrase[l] : {};
phrase[l] = {};
PHRASE_KEYS.forEach(function(k) {
phrase[l][k] = (Array.isArray(f[k]) ? f[k] : []).map(function(x) {
return text(x, 30);
}).filter(Boolean).slice(0, 40);
});
});
return { frames, data, caps, phrase };
}
function whole(raw) {
var W = ask.words();
return isObj(raw) ? Object.assign({ frames: W.REGISTER_FRAMES, data: W.REGISTER_DATA, phrase: W.REGISTER_PHRASE }, raw) : raw;
}
function take(raw) {
made.reg = cleanAll(whole(raw));
var core = ask.core();
if (core && core.take) core.take(isObj(raw) ? raw.core : null);
return made.reg;
}
function R(reg) {
return reg || made.reg || cleanAll({});
}
function byId(reg) {
var m = {};
R(reg).caps.forEach(function(c) {
m[c.id] = c;
});
return m;
}
function expected(src) {
src = isObj(src) ? src : {};
var out = [];
KINDS.forEach(function(k) {
(Array.isArray(src[SRC[k]]) ? src[SRC[k]] : []).forEach(function(x) {
var id = k + ":" + x;
if (out.indexOf(id) < 0) out.push(id);
});
});
return out;
}
function guard(reg, src) {
var want = expected(src), have = R(reg).caps.map(function(c) {
return c.id;
});
return { none: want.filter(function(id) {
return have.indexOf(id) < 0;
}), stray: have.filter(function(id) {
return want.indexOf(id) < 0;
}) };
}
function words(id, lang, reg) {
var c = byId(reg)[id];
return c ? c.words[LANGS.indexOf(lang) >= 0 ? lang : "en"] : null;
}
var made = { GALS, KINDS, DATA: DATA_KINDS, BEATS, SRC, LANGS, THING, reg: null, clean, cleanAll, take, expected, guard, words };
return made;
}
var names = { cutRegisterDescriptions: { descriptions } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/register-descriptions.ts", "carried": ["cutRegisterDescriptions"], "dropped": [], "where": [] });
})();
