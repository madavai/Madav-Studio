
PORTAL.finder=function(a){"use strict";var n=["M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z","M15.5 15.5L20 20"],e=a.id,h=-1,c=[];function i(e,c,d){var b=document.createElement(e),a;for(a in c||{}){if(c[a]==null)continue;if(a==="text")b.textContent=c[a];else if(a==="cls")b.className=c[a];else b.setAttribute(a,c[a]);}(d||[]).forEach(function(a){if(a)b.appendChild(a);});return b;}
function o(c){var b="http://www.w3.org/2000/svg",a=document.createElementNS(b,"svg");a.setAttribute("viewBox","0 0 24 24");a.setAttribute("aria-hidden","true");a.setAttribute("class","icon");c.forEach(function(d){var c=document.createElementNS(b,"path");c.setAttribute("d",d);a.appendChild(c);});return a;}
var f=a.stands?null:i("button",{type:"button",cls:"ib tg-find",id:e+"-b",title:a.label,"aria-label":a.label,"aria-expanded":"false"},[o(n)]);var b=i("input",{type:"search",cls:"pn-in",id:e+"-in",role:a.row?"combobox":null,"aria-expanded":a.row?"false":null,"aria-autocomplete":a.row?"list":null,"aria-controls":a.row?e+"-list":null,"aria-label":a.label,placeholder:a.place,autocomplete:"off",spellcheck:"false"});var j=i("p",{cls:"tg-n",id:e+"-n",role:"status"}),d=a.row?PORTAL.menu.box({cls:"tg-list",id:e+"-list",role:"listbox",label:a.list}):null,g=i("div",{cls:"tg-seek"+(a.stands?" tg-stands":""),hidden:a.stands?null:""},[b,j,d]);function l(d){if(!a.stands){g.hidden=!d;f.setAttribute("aria-expanded",String(d));}if(a.opened)a.opened(d);if(!d){c=[];return;}b.value="";k();b.focus({preventScroll:true});}
function m(a){h=a;if(!d)return;[].slice.call(d.children).forEach(function(b,c){b.classList.toggle("mn-lit",a===c);b.setAttribute("aria-selected",String(a===c));if(a===c)b.scrollIntoView({block:"nearest"});});if(a<0)b.removeAttribute("aria-activedescendant");else b.setAttribute("aria-activedescendant",d.children[a].id);}
function k(){var g=b.value.trim(),f;c=a.lines(g)||[];if(!g&&a.row)c=[];f=c.length;j.textContent="";if(d){d.textContent="";d.hidden=!f;b.setAttribute("aria-expanded",String(!!f));}
if(g)(a.said(f,g)||[]).forEach(function(a,b){if(b)j.appendChild(document.createTextNode(" "));j.appendChild(i("span",{text:a[0],translate:a[1]?"no":null}));});if(!d){h=f?0:-1;return;}
c.forEach(function(c,f){var b=a.row(c);d.appendChild(PORTAL.menu.row({id:e+"-"+f,role:"option",t:b.t,s:b.s,dim:!!b.dim,title:b.title||null,at:Object.assign({tabindex:"-1"},b.at),fn:function(){a.take(c);}}));});m(f?Math.max(0,c.findIndex(function(b){return!a.row(b).dim;})):-1);}
if(f)f.addEventListener("click",function(){l(g.hidden);if(g.hidden)f.focus();});b.addEventListener("input",k);g.addEventListener("keydown",function(e){if(e.key==="Escape"){if(a.stands){if(!b.value)return;e.preventDefault();e.stopPropagation();b.value="";k();return;}e.preventDefault();e.stopPropagation();l(false);f.focus();return;}
if(e.key==="Enter"){e.preventDefault();if(c[h])a.take(c[h]);return;}
if(!d||(e.key!=="ArrowDown"&&e.key!=="ArrowUp"))return;var g=PORTAL.menu.step(c.length,h,e.key);e.preventDefault();if(g!=null&&c.length)m(g);});return{key:f,seek:g,inp:b,open:l,shown:function(){return!g.hidden;},look:k};};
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
function formulaPicks(ask) {
var I = ask.inner, host = I.host, limits = I.limits, on = I.on, FNS = I.FNS, colAZ = I.colAZ, farHome = I.farHome, farLow = I.farLow, farName = I.farName, farPast = I.farPast, farSay = I.farSay, farSpoken = I.farSpoken, fmKnown = I.fmKnown, fmLex = I.fmLex, fmShift = I.fmShift, fmTree = I.fmTree, numSay = I.numSay, refSay = I.refSay, tnum = I.tnum;
var CMP = [[">", "is more than", ">"], ["<", "is less than", "<"], ["=", "is equal to", "="], [">=", "is at least", "\u2265"], ["<=", "is at most", "\u2264"], ["<>", "is not", "\u2260"]];
var SEPS = [[" ", "with a space", "Space"], ["", "with nothing between", "Nothing"], [", ", "with a comma", "Comma"], [" - ", "with a dash", "Hyphen"]];
var SIGNS = [["*", "times", "\xD7"], ["+", "plus", "+"], ["-", "minus", "\u2212"], ["/", "divided by", "\xF7"]];
var ONE = { sum: "SUM", avg: "AVERAGE", count: "COUNT", min: "MIN", max: "MAX" }, CELLS = [{ k: "cells", name: "The cells" }];
var OPS2 = [["=", "is", "="], ["<>", "is not", "\u2260"], [">", "is more than", ">"], [">=", "is at least", "\u2265"], ["<", "is less than", "<"], ["<=", "is at most", "\u2264"], ["~", "is between", "\u2026"]];
function when(i, two, of) {
var on2 = two ? [i] : void 0;
return [{ k: "col", name: "The heading", join: two ? "and where" : "where", of, on: on2 }, { k: "pick", name: "Compared", list: OPS2, on: on2 }, { k: "val", name: "With", row: 1, of: i, on: on2 }, { k: "val", name: "And", join: "and", row: 1, of: i, on: [i + 1, "~"] }];
}
function where(k, name, say2, one, find) {
return { k, g: "By headings", name, say: say2, more: one ? 5 : 4, find, parts: (one ? [{ k: "col", name: one }] : []).concat(when(one ? 1 : 0, false, one ? 0 : void 0), when(one ? 5 : 4, true, 0)) };
}
var PCT = { k: "pct", d: 1 };
var CARDS = [
{ k: "find", g: "By headings", name: "Look up", say: "Brings", find: "xlookup vlookup index match search price list chercher rechercher trouver buscar traer lista", parts: [{ k: "col", name: "What to bring" }, { k: "col", name: "Where to look", join: "from the rows where", of: 0 }, { k: "mine", name: "What to look for", join: "is the same as", row: 1 }, { k: "else", name: "Where nothing is found", join: "or shows", list: ["Not found", ""] }] },
where("sumif", "Add up where\u2026", "Adds up", "What to add up", "sumif sumifs total condition somme si suma si"),
where("countif", "Count where\u2026", "Counts the rows", "", "countif countifs how many condition nombre combien cuantos contar si"),
where("avgif", "Average where\u2026", "Averages", "What to average", "averageif averageifs mean condition moyenne promedio"),
where("maxif", "Largest where\u2026", "Shows the largest", "What to look through", "maxifs maximum highest biggest condition plus grand mayor maximo si"),
where("minif", "Smallest where\u2026", "Shows the smallest", "What to look through", "minifs minimum lowest condition plus petit menor minimo si"),
{ k: "share", g: "By headings", name: "Share of the total", say: "Shows", nf: PCT, find: "percent percentage % part pourcentage porcentaje", parts: [{ k: "mine", name: "The figure", row: 1 }, { k: "col", name: "The total of", join: "as a share of the total of", from: 0 }] },
{ k: "grow", g: "By headings", name: "Growth against the row above", say: "Shows the growth of", end: "against the row above", nf: PCT, find: "percent change increase month before previous croissance evolution crecimiento variacion", parts: [{ k: "mine", name: "The figure", row: 1 }] },
{ k: "run", g: "By headings", name: "Running total", say: "Adds up", end: "from the first row down to this one", find: "cumulative sum so far cumul acumulado", parts: [{ k: "run", name: "What to add up" }] },
{ k: "rank", g: "By headings", name: "Rank", say: "Ranks", find: "rank order position place largest best rang classement puesto posicion", parts: [{ k: "mine", name: "The figure", row: 1 }, { k: "col", name: "Among", join: "among", from: 0 }, { k: "pick", name: "In which order", list: [[0, "with the largest first", "Largest"], [1, "with the smallest first", "Smallest"]] }] },
{ k: "work", g: "By headings", name: "Working days between", say: "Counts the working days from", end: "(both counted)", find: "networkdays business weekdays dates jours ouvres laborables habiles", parts: [{ k: "mine", name: "The first date", row: 1 }, { k: "mine", name: "The last date", join: "until", row: 1 }] },
{ k: "math", g: "By headings", room: 1, name: "Multiply, add, subtract or divide", say: "Works out", parts: [{ k: "mine", name: "The first figure", row: 1 }, { k: "pick", name: "What to do", list: SIGNS }, { k: "val", name: "The second figure", row: 1 }] },
{ k: "sum", g: "Figures", name: "Add up", say: "Adds up", parts: CELLS },
{ k: "avg", g: "Figures", name: "Average", say: "Averages", parts: CELLS },
{ k: "count", g: "Figures", name: "Count", say: "Counts the figures in", parts: CELLS },
{ k: "min", g: "Figures", name: "Smallest", say: "Shows the smallest of", parts: CELLS },
{ k: "max", g: "Figures", name: "Largest", say: "Shows the largest of", parts: CELLS },
{ k: "round", g: "Figures", name: "Round a figure", say: "Rounds", parts: [{ k: "cell", name: "The figure" }, { k: "pick", name: "Decimals", list: [[0, "to a whole number", "0"], [1, "to 1 decimal", "1"], [2, "to 2 decimals", "2"]] }] },
{ k: "if", g: "Choices", name: "If \u2026 then", say: "If", parts: [{ k: "cell", name: "This cell", row: 1 }, { k: "pick", name: "Compared", list: CMP }, { k: "val", name: "With", row: 1, of: 0 }, { k: "val", name: "Then show", join: "then show", row: 1 }, { k: "val", name: "Else show", join: "else show", row: 1 }] },
{ k: "join", g: "Words", name: "Join words", say: "Joins", parts: [{ k: "cell", name: "The first words" }, { k: "pick", name: "Between them", list: SEPS }, { k: "cell", name: "The second words", join: "and" }] },
{ k: "part", g: "Words", name: "A part of words", say: "Shows", parts: [{ k: "pick", name: "Which part", list: [["LEFT", "the first", "Start"], ["RIGHT", "the last", "End"]] }, { k: "num", name: "How many letters" }, { k: "cell", name: "The words", join: "letters of" }] },
{ k: "today", g: "Dates", name: "Today", say: "Shows today\u2019s date", parts: [] },
{ k: "days", g: "Dates", name: "Days between", say: "Counts the days from", parts: [{ k: "cell", name: "The first date" }, { k: "cell", name: "The second date", join: "until" }] },
{ k: "month", g: "Dates", name: "Month of", say: "Shows the month of", parts: [{ k: "cell", name: "The date" }] },
{ k: "look", g: "Cells", name: "Look at another cell", say: "Shows what is in", parts: [{ k: "cell", name: "The cell" }] }
];
function cardOf(k) {
for (var i = 0; i < CARDS.length; i++) if (CARDS[i].k === k) return CARDS[i];
return null;
}
function quote(t) {
return '"' + String(t).replace(/"/g, '""') + '"';
}
function termOf(x) {
if (!x) return null;
if (x.k === "ref") return refSay(x);
if (x.k === "far") return farSay(x);
if (x.k === "rng") return refSay(x.a) + ":" + refSay(x.b);
if (x.k === "n") return numSay(x.v);
if (x.k === "neg" && x.a.k === "n") return "-" + numSay(x.a.v);
if (x.k === "s") return quote(x.v);
return null;
}
function pkTerm(typed2) {
var t = String(typed2 == null ? "" : typed2).trim(), x;
if (!t) return "";
if (/^\$?[A-Za-z]{1,3}\$?[1-9][0-9]{0,6}(:\$?[A-Za-z]{1,3}\$?[1-9][0-9]{0,6})?$/.test(t) || isAll(t)) return t.toUpperCase();
if (/^'.+\]$/.test(t)) {
x = farHome("=" + t).slice(1);
if (isFar(x)) return x;
}
x = tnum(t);
return x && !x.pct ? numSay(x.v) : quote(t.slice(0, limits().cell));
}
function isAll(term) {
return typeof term === "string" && /^(\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3}|\$?[1-9][0-9]{0,6}:\$?[1-9][0-9]{0,6})$/.test(term);
}
function isFar(term) {
return typeof term === "string" && /^'#[a-z0-9]{4,12}'\[[a-z0-9_]{1,40}\]$/.test(term);
}
function isCol(x) {
return !!x && (x.k === "rng" || x.k === "far");
}
function pkShown(term) {
term = String(term == null ? "" : term);
return /^".*"$/.test(term) ? term.slice(1, -1).replace(/""/g, '"') : isFar(term) ? farSpoken("=" + term).slice(1) : term;
}
function inList(list, v) {
return list.some(function(o) {
return o[0] === v;
});
}
function lit(t) {
var x = tnum(t);
return x && !x.pct ? numSay(x.v) : quote(t);
}
function critOf(x) {
if (x.k === "op" && x.o === "&" && x.a.k === "s" && x.b.k === "ref" && inList(OPS2, x.a.v)) return [x.a.v, refSay(x.b)];
if (x.k !== "s") return isCol(x) || termOf(x) === null ? null : ["=", termOf(x)];
var m = /^(<=|>=|<>|<|>|=)?([\s\S]*)$/.exec(x.v), op = m[1] || "=", t = m[2];
if (op === "=" || op === "<>") {
if (/[*?]/.test(t.replace(/~[*?]/g, ""))) return null;
t = t.replace(/~([*?])/g, "$1");
}
return [op, lit(t)];
}
function critSay(op, v) {
var words = /^"/.test(v), ref = !words && /^\$?[A-Z]/.test(v), t = pkShown(v), safe = words && (op === "=" || op === "<>") ? t.replace(/[*?]/g, "~$&") : t;
if (ref) return op === "=" ? v : quote(op) + "&" + v;
if (op !== "=") return quote(op + safe);
return !words ? v : quote((/^[<>=]/.test(t) ? "=" : "") + safe);
}
function condsOf(a, i) {
var out = [], c, d, vals = [];
if ((a.length - i) % 2 || a.length <= i) return null;
for (; i < a.length; i += 2) {
c = isCol(a[i]) ? critOf(a[i + 1]) : null;
if (!c) return null;
d = out[out.length - 1];
if (d && d[0] === termOf(a[i]) && d[1] === ">=" && c[0] === "<=") {
d[1] = "~";
d[3] = c[1];
} else out.push([termOf(a[i]), c[0], c[1], null]);
}
if (out.length > 2) return null;
out.forEach(function(x) {
vals = vals.concat(x);
});
while (vals.length < 8) vals.push(null);
return vals;
}
function condsSay(v, i) {
var l = [];
[i, i + 4].forEach(function(k) {
if (v[k] == null) return;
if (v[k + 1] === "~") l.push(v[k], critSay(">=", v[k + 2]), v[k], critSay("<=", v[k + 3]));
else l.push(v[k], critSay(v[k + 1], v[k + 2]));
});
return l;
}
var IFS = { SUMIF: "sumif", AVERAGEIF: "avgif", COUNTIF: "countif", SUMIFS: "sumif", AVERAGEIFS: "avgif", COUNTIFS: "countif", MAXIFS: "maxif", MINIFS: "minif" };
function byHeads(x, a, T) {
var is = function(i2, k2) {
return !!a[i2] && (a[i2].k === k2 || k2 === "rng" && a[i2].k === "far");
}, k = x.k === "fn" ? IFS[x.n] : null, v, y, i, part = function(r, c) {
return refSay({ all: r.a.all, r: r.a.r, c, ar: r.a.ar, ac: r.a.ac }) + ":" + refSay({ all: r.b.all, r: r.b.r, c, ar: r.b.ar, ac: r.b.ac });
};
if (x.k === "op" && x.o === "/" && x.a.k === "ref" && x.b.k === "fn" && x.b.n === "SUM" && x.b.args.length === 1 && isCol(x.b.args[0])) return { k: "share", vals: [termOf(x.a), termOf(x.b.args[0])] };
if (x.k !== "fn") return null;
if (x.n === "XLOOKUP" && (a.length === 3 || a.length === 4 && T[3] && !is(3, "rng")) && T[0] && !is(0, "rng") && is(1, "rng") && is(2, "rng")) return { k: "find", vals: [T[2], T[1], T[0], a.length > 3 ? T[3] : null] };
y = x.n === "IFERROR" && a.length === 2 && T[1] && !is(1, "rng") ? x.args[0] : x;
if (y.k === "fn" && y.n === "VLOOKUP" && y.args.length === 4 && termOf(y.args[0]) && y.args[0].k !== "rng" && y.args[1].k === "rng" && y.args[2].k === "n" && ((y.args[3].k === "b" || y.args[3].k === "n") && !y.args[3].v)) {
v = y.args[1];
if (v.a.all === "row") return null;
i = Math.min(v.a.c, v.b.c) + y.args[2].v - 1;
if (y.args[2].v >= 1 && i <= Math.max(v.a.c, v.b.c)) return { k: "find", vals: [part(v, i), part(v, Math.min(v.a.c, v.b.c)), termOf(y.args[0]), y === x ? null : T[1]] };
}
if (y.k === "fn" && y.n === "INDEX" && y.args.length === 2 && isCol(y.args[0]) && y.args[1].k === "fn" && y.args[1].n === "MATCH" && (v = y.args[1].args).length === 3 && isCol(v[1]) && v[2].k === "n" && !v[2].v && termOf(v[0]) && !isCol(v[0])) return { k: "find", vals: [termOf(y.args[0]), termOf(v[1]), termOf(v[0]), y === x ? null : T[1]] };
if (k && /S$/.test(x.n)) {
v = condsOf(a, k === "countif" ? 0 : 1);
return !v || k !== "countif" && !is(0, "rng") ? null : { k, vals: k === "countif" ? v : [T[0]].concat(v) };
}
if (k) {
v = is(0, "rng") && a.length === (k === "countif" ? 2 : 3) && (k === "countif" || is(2, "rng")) ? condsOf(a.slice(0, 2), 0) : null;
return v ? { k, vals: k === "countif" ? v : [T[2]].concat(v) } : null;
}
if (x.n === "IFERROR" && a.length === 2 && is(1, "s") && !a[1].v && is(0, "op") && a[0].o === "-" && a[0].b.k === "n" && a[0].b.v === 1) {
y = a[0].a;
if (y.k === "op" && y.o === "/" && y.a.k === "ref" && y.b.k === "ref" && above(termOf(y.a)) === termOf(y.b)) return { k: "grow", vals: [termOf(y.a)] };
}
if (x.n === "SUM" && a.length === 1 && a[0].k === "rng" && !a[0].a.all && a[0].a.ar && !a[0].b.ar && a[0].a.c === a[0].b.c) return { k: "run", vals: [T[0]] };
if (x.n === "NETWORKDAYS" && a.length === 2 && is(0, "ref") && T[1] && !is(1, "rng")) return { k: "work", vals: [T[0], T[1]] };
if (x.n === "RANK" && (a.length === 2 || a.length === 3 && is(2, "n") && inList(cardOf("rank").parts[2].list, a[2].v)) && is(0, "ref") && is(1, "rng")) return { k: "rank", vals: [T[0], T[1], a.length > 2 ? a[2].v : 0] };
return null;
}
function above(cell) {
return fmShift("=" + cell, -1, 0).slice(1);
}
function pkAsked(q, v) {
return !q.on || (q.on.length > 1 ? v[q.on[0]] === q.on[1] : v[q.on[0]] != null);
}
function pkRef(term) {
var T = fmLex("=" + term), n2 = T ? T.length : 0;
return n2 === 1 && T[0].k === "ref" ? [T[0], T[0], false] : n2 === 3 && T[0].k === "ref" && T[2].k === "ref" ? [T[0], T[2], true] : null;
}
function pkHeading(term, tabs, r) {
var p = pkRef(term), out = null;
if (isFar(term)) {
(tabs || []).forEach(function(q, i) {
var k = q.far && term.indexOf("'#" + q.far + "'[") === 0 ? q.keys.indexOf(q.key(term.slice(q.far.length + 4, -1))) : -1;
if (k >= 0) out = { tab: i, c: q.c0 + k };
});
return out;
}
if (!p || p[0].c !== p[1].c) return null;
var a = p[0], b = p[1], c = a.c;
(tabs || []).forEach(function(q, i) {
if (out || q.far || c < q.c0 || c > q.c1) return;
if (!p[2]) {
if (a.r === r && !a.ar && r >= q.a && r <= q.b) out = { tab: i, c, mine: true };
return;
}
if (a.all) {
out = { tab: i, c, all: true };
return;
}
if (a.r < q.a || b.r > q.b) return;
out = { tab: i, c };
if (a.ar && !b.ar && a.r === q.a && b.r === r) out.run = true;
else if (a.r !== q.a || b.r !== q.b) out.part = [a.r + 1, b.r + 1];
});
return out;
}
function pkLetter(k, all, c, r, a) {
if (k === "col" || k === "cells") return void 0;
return all !== "col" ? null : k === "run" ? pkColumn({ a, b: 0 }, c, "run", r) : colAZ(c) + (r + 1);
}
function pkColumn(q, c, k, r) {
var C = colAZ(c);
if (q.far) return farSay({ s: q.far, c: q.keys[c - q.c0] });
return k === "col" ? "$" + C + "$" + (q.a + 1) + ":$" + C + "$" + (q.b + 1) : k === "run" ? C + "$" + (q.a + 1) + ":" + C + (r + 1) : C + (r + 1);
}
function pkFixed(term) {
var p = pkRef(term);
if (!p) return term;
var say2 = function(t) {
return refSay({ all: t.all, r: t.r, c: t.c, ar: true, ac: true });
};
return p[2] ? say2(p[0]) + ":" + say2(p[1]) : say2(p[0]);
}
function pkRead(text) {
if (typeof text !== "string" || !/^=./.test(text)) return null;
var x = fmTree(farHome(text)), a = x.args || [], T = a.map(termOf), is = function(i2, k) {
return !!a[i2] && (a[i2].k === k || k === "rng" && a[i2].k === "far");
}, P = function(k, vals) {
return { k, vals };
}, i;
if (x.k === "ref") return P("look", [termOf(x)]);
if (i = byHeads(x, a, T)) return i;
if (x.k === "op" && inList(SIGNS, x.o) && x.a.k === "ref" && termOf(x.b) && x.b.k !== "s" && !isCol(x.b)) return P("math", [termOf(x.a), x.o, termOf(x.b)]);
if (x.k !== "fn") return null;
for (i in ONE) if (ONE[i] === x.n && a.length === 1 && (is(0, "rng") || is(0, "ref"))) return P(i, [T[0]]);
if (x.n === "ROUND" && a.length === 2 && is(0, "ref") && is(1, "n") && inList(cardOf("round").parts[1].list, a[1].v)) return P("round", [T[0], a[1].v]);
if (x.n === "IF" && a.length === 3 && is(0, "op") && inList(CMP, a[0].o) && a[0].a.k === "ref" && termOf(a[0].b) && !isCol(a[0].b) && T[1] && T[2] && !is(1, "rng") && !is(2, "rng")) return P("if", [termOf(a[0].a), a[0].o, termOf(a[0].b), T[1], T[2]]);
if (x.n === "CONCAT" && a.length === 3 && is(0, "ref") && is(1, "s") && inList(SEPS, a[1].v) && is(2, "ref")) return P("join", [T[0], a[1].v, T[2]]);
if (x.n === "CONCAT" && a.length === 2 && is(0, "ref") && is(1, "ref")) return P("join", [T[0], "", T[1]]);
if ((x.n === "LEFT" || x.n === "RIGHT") && a.length === 2 && is(0, "ref") && is(1, "n") && a[1].v >= 1 && a[1].v === Math.floor(a[1].v)) return P("part", [x.n, a[1].v, T[0]]);
if (x.n === "TODAY" && !a.length) return P("today", []);
if (x.n === "DAYS" && a.length === 2 && is(0, "ref") && is(1, "ref")) return P("days", [T[1], T[0]]);
if (x.n === "MONTH" && a.length === 1 && is(0, "ref")) return P("month", [T[0]]);
return null;
}
function pkFull(p) {
var c = p && cardOf(p.k), v = p && Array.isArray(p.vals) ? p.vals : [];
return !!c && c.parts.every(function(q, i) {
return !pkAsked(q, v) || q.k === "else" && v[i] === null || (/^(col|run|mine)$/.test(q.k) && !(q.k === "mine" && q.join) ? q.k === "col" && isFar(v[i]) || typeof v[i] === "string" && !!pkRef(v[i]) && pkRef(v[i])[2] === (q.k !== "mine") : q.k === "pick" ? inList(q.list, v[i]) : q.k === "num" ? typeof v[i] === "number" && v[i] >= 1 && v[i] <= 999 && v[i] === Math.floor(v[i]) : typeof v[i] === "string" && v[i] !== "" && (q.k !== "cell" || !/[:"]/.test(v[i])) && (q.k !== "mine" || !/^[^"]*:/.test(v[i])));
});
}
function pkWrite(p) {
if (!pkFull(p)) return "";
var v = p.vals, k = p.k;
var cs = /^(sum|avg|count|max|min)if$/.test(k) ? condsSay(v, k === "countif" ? 0 : 1) : null, fn = { sumif: "SUMIF", avgif: "AVERAGEIF", maxif: "MAXIF", minif: "MINIF" }[k] || "COUNTIF";
var t = k === "find" ? "XLOOKUP(" + [v[2], v[1], v[0]].concat(v[3] == null ? [] : v[3]).join(",") + ")" : cs ? (cs.length === 2 && !/^m/.test(k) ? fn + "(" + cs.concat(k === "countif" ? [] : v[0]) : fn + "S(" + (k === "countif" ? [] : [v[0]]).concat(cs)) + ")" : k === "share" ? v[0] + "/SUM(" + v[1] + ")" : k === "grow" ? "IFERROR(" + v[0] + "/" + above(v[0]) + '-1,"")' : k === "run" ? "SUM(" + v[0] + ")" : k === "work" ? "NETWORKDAYS(" + v[0] + "," + v[1] + ")" : k === "rank" ? "RANK(" + v.slice(0, 3) + ")" : ONE[k] ? ONE[k] + "(" + v[0] + ")" : k === "round" ? "ROUND(" + v[0] + "," + v[1] + ")" : k === "if" ? "IF(" + v[0] + v[1] + v[2] + "," + v[3] + "," + v[4] + ")" : k === "join" ? v[1] ? "CONCAT(" + v[0] + "," + quote(v[1]) + "," + v[2] + ")" : "CONCAT(" + v[0] + "," + v[2] + ")" : k === "part" ? v[0] + "(" + v[2] + "," + v[1] + ")" : k === "math" ? v[0] + v[1] + v[2] : k === "today" ? "TODAY()" : k === "days" ? "DAYS(" + v[1] + "," + v[0] + ")" : k === "month" ? "MONTH(" + v[0] + ")" : v[0];
return ("=" + t).slice(0, limits().fm);
}
var FIRST = { SUM: 0, AVERAGE: 0, MIN: 0, MAX: 0, MEDIAN: 0, LARGE: 0, SMALL: 0, SUBTOTAL: 1, ROUND: 0, ROUNDUP: 0, ROUNDDOWN: 0, INT: 0, ABS: 0, IFERROR: 0, IFNA: 0, SUMIFS: 0, AVERAGEIFS: 0, MAXIFS: 0, MINIFS: 0, SUMIF: 2, AVERAGEIF: 2, XLOOKUP: 2, INDEX: 0, IF: 1, AGGREGATE: 2, MINA: 0, MAXA: 0, AVERAGEA: 0, TRIMMEAN: 0, OFFSET: 0, "CEILING.MATH": 0, "FLOOR.MATH": 0 };
function pkForm(text, nfAt) {
var of = function(x) {
if (!x) return null;
var a, b, i;
if (x.k === "ref" || x.k === "rng") {
a = x.k === "ref" ? x : x.a;
b = nfAt(a.all === "col" ? 1 : a.r, a.c);
return b && /^(cur|acc)$/.test(b.k) ? b : null;
}
if (x.k === "neg") return of(x.a);
if (x.k === "op") {
a = of(x.a);
b = of(x.b);
return x.o === "/" ? b ? null : a : /^[*+-]$/.test(x.o) ? a || b : null;
}
if (x.k !== "fn" || !Object.prototype.hasOwnProperty.call(FIRST, x.n)) return null;
i = FIRST[x.n];
return of(x.args[i] || (/^(SUMIF|AVERAGEIF)$/.test(x.n) ? x.args[0] : null));
};
return typeof text === "string" && /^=./.test(text) ? of(fmTree(farHome(text))) : null;
}
function pkWords(q, v, x, y, name) {
if (v === '""') return [["an empty cell"]];
if (!y && isFar(v)) {
var p0 = pastOf(v);
return p0 ? [[p0.head + " \xB7 " + p0.name, true]] : [["a column that is gone"]];
}
if (y && (y.mine || q.k !== "cell")) return (y.mine ? [["this row\u2019s"]] : y.all ? [["all of"]] : []).concat([[name, true]]);
return !x.v ? null : [[q.k === "cells" ? v.replace(/\$/g, "") : /^[$A-Z]+\d*[$:]/.test(v) ? x.v.replace(/\$/g, "") : x.v, true]];
}
function pkShort(p) {
var c = cardOf(p.k), q = function(y) {
return y && y.i != null && c.parts[y.i].k === "cells";
};
return pkTold(p).filter(function(x, j, l) {
return !(q(l[j - 1]) && x.t || q(x) && q(l[j - 2]));
});
}
function pkSentence(text, tabs, r, name) {
var p = pkRead(text), c = p && cardOf(p.k), out = [];
if (!p || !pkFull(p)) return null;
pkShort(p).forEach(function(x) {
if (x.i == null || x.t) {
out.push([x.t]);
return;
}
var v = p.vals[x.i], y = typeof v === "string" ? pkHeading(v, tabs, r) : null;
out = out.concat(pkWords(c.parts[x.i], v, x, y, y && name(tabs[y.tab], y.c)) || []);
});
return out;
}
function pkTold(p) {
var c = p && cardOf(p.k), v = p && Array.isArray(p.vals) ? p.vals : [], out = [];
if (!c) return out;
out.push({ t: c.say });
c.parts.forEach(function(q, i) {
var x = v[i];
if (!pkAsked(q, v) || q.k === "else" && x === null) return;
if (q.join) out.push({ t: q.join });
if (x == null || x === "") {
out.push({ v: "\u2026", i });
return;
}
if (q.k === "pick") {
var o = q.list.filter(function(y) {
return y[0] === x;
})[0];
out.push({ t: o ? o[1] : "\u2026", i });
return;
}
var m = q.k === "cells" && !isAll(x) ? /^([^:]+):([^:]+)$/.exec(x) : null;
if (m) {
out.push({ v: m[1], i });
out.push({ t: "to" });
out.push({ v: m[2], i });
} else out.push({ v: q.k === "num" ? String(x) : pkShown(x), i });
});
if (c.end) out.push({ t: c.end });
return out;
}
var LETTER = 57344;
function pkRise(text, r, r0, last, a, o) {
var gone = function(t2) {
return t2.split("#REF!").length;
}, x, i, y, c, t, R, N, b, up, had, got, T, q, w, lit2 = function(v) {
return String(v).replace(/^\s*(TRUE|FALSE)\s*$/i.test(v) ? /[a-z]/gi : /\d/g, function(d) {
return String.fromCharCode(LETTER + d.charCodeAt(0));
});
};
var plain = function(v) {
return typeof v === "string" ? v.replace(/[\ue000-\ue07f]/g, function(d) {
return String.fromCharCode(d.charCodeAt(0) - LETTER);
}) : v;
}, wrong = function(v) {
return !!(v && v.e);
};
var other = function(c2) {
var own2 = o.words(x, c2), y2, w2;
for (y2 = a; y2 <= last && y2 < a + 200; y2++) {
w2 = o.words(y2, c2);
if (w2 !== own2 && String(w2).trim()) return w2;
}
return null;
};
var ways = function(l) {
return [function() {
return "";
}, function(z) {
return o.words(x, z[1]) === "1" ? "3" : "1";
}, function(z) {
return other(z[1]);
}].some(function(to) {
var n2 = 0, k = l.map(function(z) {
var w2 = to(z);
if (w2 === null || w2 === o.words(x, z[1])) return z;
n2++;
return [z[0], z[1], w2];
});
return n2 > 0 && !wrong(o.ask(t, x, k).v);
});
};
var said = function(l) {
var g = o.ask(t, x, l.map(function(z) {
return [z[0], z[1], lit2(z[2])];
})).v;
return wrong(g) ? wrong(got) && g.e === got.e : plain(g) === got;
};
for (x = r0; x >= 0 && x <= last; x = o.next ? o.next(x + 1) : x + 1) {
t = F.shift(text, x - r, 0);
if (gone(t) > gone(text)) return { r: x, at: null };
R = pkRefs(t);
N = pkRefs(F.shift(text, x - r + 1, 0));
up = [];
had = {};
for (i = 0; i < R.length; i++) {
b = R[i].box;
if (!N[i] || b.r0 >= a || b.r0 === N[i].box.r0) continue;
for (y = b.r0; y <= Math.min(b.r1, a - 1); y++) for (c = b.c0; c <= Math.min(b.c1, b.c0 + 99); c++) if (!had[y + "," + c]) {
had[y + "," + c] = 1;
up.push([y, c, String(o.words(y, c))]);
}
}
if (up.length) {
got = o.ask(t, x, up).v;
q = null;
if (wrong(got)) {
if (ways(up)) q = up.filter(function(z) {
return ways([z]);
})[0] || up[0];
} else {
w = up.filter(function(z) {
return z[2].trim() && o.figure(z[2]);
});
if (w.length && !said(w)) q = w.filter(function(z) {
return !said([z]);
})[0] || w[0];
}
if (q) return { r: x, at: [q[0], q[1]] };
}
if (x === r0 && x < r) {
T = fmLex(t) || [];
for (i = 0; i < T.length; i++) if (T[i].k === "far" && T[i].p && !T[i].p.a.all && !T[i].p.a.ar && T[i].p.a.r === 0 && wrong(o.ask(t, x).v)) {
y = t.slice(T[i].a, T[i].b);
if (["1", '""', F.shift("=" + y, 1, 0).slice(1)].some(function(z) {
return !wrong(o.ask(t.slice(0, T[i].a) + z + t.slice(T[i].b), x).v);
})) return { r: x, at: null, far: F.spoken("=" + y, o.own).slice(1) };
}
}
if (!up.length) return null;
}
return null;
}
function pkRefs(text, n1, m1) {
var T = typeof text === "string" && /^=/.test(text) ? fmLex(text) : null, out = [], seen = {}, n2 = 0, i = 0;
if (!T) return out;
while (i < T.length) {
var t = T[i];
if (t.k !== "ref" || i > 0 && T[i - 1].k === "op" && T[i - 1].v === "!") {
i++;
continue;
}
var rng = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref", e = rng ? T[i + 2] : t;
var box = { r0: Math.min(t.r, e.r), r1: Math.max(t.r, e.r), c0: Math.min(t.c, e.c), c1: Math.max(t.c, e.c) };
if (t.all && n1 > 0) {
box.r1 = Math.min(box.r1, n1 - 1);
box.c1 = Math.min(box.c1, m1 - 1);
}
var key = [box.r0, box.r1, box.c0, box.c1].join();
if (seen[key] == null) seen[key] = n2++ % 4;
out.push({ a: t.a, b: e.b, box, n: seen[key] });
i += rng ? 3 : 1;
}
return out;
}
var SPOKEN = ask.said, WHY = SPOKEN.FN_WHY, ABOUT = SPOKEN.FN_ABOUT, EG = SPOKEN.FN_EXAMPLE, WHY_AWAY = SPOKEN.FAR_WHY;
var BEFORE = { "=": 1, "+": 1, "-": 1, "*": 1, "/": 1, "^": 1, "&": 1, "(": 1, ",": 1, ";": 1, ":": 1, "<": 1, ">": 1, "<=": 1, ">=": 1, "<>": 1 };
var NAMED = /^(\$?[A-Za-z]{1,3}\$?[0-9]{1,7}(:\$?[A-Za-z]{1,3}\$?[0-9]{1,7})?|\$?[A-Za-z]{1,3}:\$?[A-Za-z]{1,3}|\$?[0-9]{1,7}:\$?[0-9]{1,7})$/;
function pkName(b) {
var a, z;
if (b.all) {
a = b.all === "col" ? colAZ(b.c0) : String(b.r0 + 1);
z = b.all === "col" ? colAZ(b.c1) : String(b.r1 + 1);
return a + ":" + z;
}
a = refSay({ r: b.r0, c: b.c0 });
z = refSay({ r: b.r1, c: b.c1 });
return a === z ? a : a + ":" + z;
}
function pkInsert(text, caret, name, last) {
text = typeof text === "string" ? text : "";
caret = Math.floor(+caret);
name = String(name || "");
if (!/^=/.test(text) || !(caret >= 1 && caret <= text.length) || !NAMED.test(name) || name !== name.toUpperCase()) return null;
var a = caret, b = caret, T;
if (last && last.b === caret && last.a >= 1 && last.a < last.b && NAMED.test(text.slice(last.a, last.b))) a = last.a;
else {
if (/^[A-Za-z0-9_.$"]/.test(text.slice(caret))) return null;
T = fmLex(text.slice(0, caret));
if (!T) return null;
var t = T[T.length - 1];
if (t && !(t.k === "op" && BEFORE[t.v])) return null;
}
var out = text.slice(0, a) + name + text.slice(b);
if (out.length > limits().fm) return null;
return { text: out, caret: a + name.length, span: { a, b: a + name.length } };
}
function pkHold(text, caret) {
var T = /^=/.test(text) ? fmLex(text) : null, i, t, e, say2;
if (!T) return null;
for (i = 0; i < T.length; i++) {
t = T[i];
if (t.k !== "ref") continue;
e = T[i + 1] && T[i + 1].k === "op" && T[i + 1].v === ":" && T[i + 2] && T[i + 2].k === "ref" ? T[i + 2] : t;
if (caret < t.a || caret > e.b) {
if (e !== t) i += 2;
continue;
}
var to = !t.ar && !t.ac ? [true, true] : t.ar && t.ac ? [true, false] : t.ar ? [false, true] : [false, false], one = function(x) {
return F.ref({ all: x.all, r: x.r, c: x.c, ar: to[0], ac: to[1] });
};
if (t.all) to = [t.all === "row" ? !t.ar : true, t.all === "col" ? !t.ac : true];
say2 = one(t) + (e === t ? "" : ":" + one(e));
return { text: text.slice(0, t.a) + say2 + text.slice(e.b), caret: t.a + say2.length };
}
return null;
}
function farNames(text, caret) {
if (!host() || !/^=/.test(text)) return null;
var t = text.slice(0, caret), m = /'((?:[^']|'')+)'\[((?:[^\]]|\]\])*)$/.exec(t), n2 = m ? null : /(^|[^'\]])'(?!\[)((?:[^'"]|'')*)$/.exec(t), L = host().list(), a, q;
if (!m && !n2 || t.replace(/'[^']*'/g, "").split('"').length % 2 === 0) return null;
if (m) {
a = m.index;
q = L.filter(function(x) {
return farLow(x.name) === farLow(m[1].replace(/''/g, "'"));
})[0];
return q ? { a, b: caret, list: q.cols.filter(function(c) {
return farLow(c.label).indexOf(farLow(m[2].replace(/\]\]/g, "]"))) >= 0;
}).map(function(c) {
return { t: c.label, put: farName(q.name, c.label) };
}) } : null;
}
return { a: n2.index + n2[1].length, b: caret, list: L.filter(function(x) {
return x.cols.length && farLow(x.name).indexOf(farLow(n2[2])) >= 0;
}).map(function(x) {
return { t: x.name, put: farName(x.name, "").slice(0, -1), more: 1 };
}) };
}
var OTHERS = null;
function others(own1, heads) {
var S = ask.sources(), L0 = host() ? host().list() : null, k = JSON.stringify([own1 || "", heads || 0]);
if (OTHERS && OTHERS.l === L0 && OTHERS.k === k) return OTHERS.v;
var L = host() ? host().list().filter(function(q) {
return q.id !== own1 && q.cols.length;
}) : [], near = {};
if (S && heads) S.linkable({ id: own1 || "", cols: heads.map(function(t, i) {
return { key: String(i), label: t, kind: "dim" };
}) }, L.map(function(q) {
return { id: q.id, title: q.name, cols: q.cols };
})).offers.forEach(function(o) {
near[o.id] = 1;
});
OTHERS = { l: L0, k };
return OTHERS.v = L.map(function(q) {
return { far: q.id, name: q.name, r: -1, a: 0, b: 0, c0: 0, c1: q.cols.length - 1, heads: q.cols.map(function(c) {
return c.label;
}), keys: q.cols.map(function(c) {
return c.key;
}), figs: q.cols.map(function(c) {
return c.kind === "sum";
}), key: function(k2) {
return host().key ? host().key(q.id, k2) : k2;
}, near: !!near[q.id], loop: !!own1 && !!host().loops && host().loops(own1, q.id) };
});
}
function farAtTerm(term) {
var m = isFar(term) ? /^'#([a-z0-9]+)'\[(.+)\]$/.exec(term) : null, q = m && host() ? host().column(m[1], m[2]) : null;
return m ? q ? q.why || q : "gone" : null;
}
function farListed(id, key) {
var q = host() && host().column(id, key), n2 =   new Map(), out = [];
if (!q || q.why) return out;
q.vals.forEach(function(v) {
var t = v === null ? "" : typeof v === "number" ? numSay(v) : v;
n2.set(t, (n2.get(t) || 0) + 1);
});
n2.forEach(function(k, t) {
out.push([t, k]);
});
return out.sort(function(a, b) {
return b[1] - a[1];
});
}
var own = function(o, k) {
return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : "";
}, F = ask.engine;
function pastOf(term) {
var m = isFar(term) ? /^'#([a-z0-9]+)'\[(.+)\]$/.exec(term) : null;
return m && farPast({ s: m[1], c: m[2] });
}
function tabHere(name) {
try {
return !!(host() && I.farFind && I.farFind(name));
} catch (e) {
return false;
}
}
var QS = SPOKEN.fnReasons(function(r, c) {
return F.addr(r, c);
});
return {
quote,
cards: CARDS,
parts: on(pkRead),
write: on(pkWrite),
told: on(pkTold),
short: on(pkShort),
words: pkWords,
sentence: on(pkSentence),
form: on(pkForm),
farFig: function(id, key) {
var q = host() && host().list().filter(function(x) {
return x.id === id;
})[0], k = q && host().key ? host().key(id, key) : key;
return !!q && q.cols.some(function(c) {
return c.key === k && (c.kind === "sum" || c.kind === "avg");
});
},
term: on(pkTerm),
shown: pkShown,
refs: on(pkRefs),
rise: on(pkRise),
insert: on(pkInsert),
nameOf: pkName,
isAll,
hold: on(pkHold),
asked: pkAsked,
heading: on(pkHeading),
column: on(pkColumn),
letter: on(pkLetter),
fixed: on(pkFixed),
full: on(pkFull),
isFar,
others,
namesAt: on(farNames),
farAt: farAtTerm,
farPast: pastOf,
farListed: on(farListed),
whyAway: function(w) {
w = String(w);
if (w === "rules" && F.lost()) w = "norules";
return own(WHY_AWAY, w) || (/\. /.test(w) ? w : "");
},
lit: on(lit),
box: on(function(term, n1, m1) {
var p = pkRef(term);
if (p && p[0].all) return pkRefs("=" + term, n1, m1)[0].box;
return p && { r0: Math.min(p[0].r, p[1].r), r1: Math.max(p[0].r, p[1].r), c0: Math.min(p[0].c, p[1].c), c1: Math.max(p[0].c, p[1].c) };
}),
whyKept: function(text, why, still, here, reads) {
var l = reads || [], k = F.kept ? F.kept(text) : {}, part = /^part:/.test(why || "") ? why.slice(5) : k.part;
return "From the file: " + (k.fn ? "the app does not know " + k.fn + " yet." : k.name ? "the app does not know the name " + k.name + " yet." : why === "circle" ? "the sheets read each other in a circle." : why === "array1" ? "it is an array formula." : why === "array" ? "it is one formula over several cells." : typeof k.sheet === "string" && !tabHere(k.sheet) ? "it reads the sheet " + k.sheet + ", which is no tab here." : typeof k.sheet === "string" ? "the app does not work this formula out." : k.sheet ? "it reads another sheet." : k.file ? "it reads another file." : part ? "the app does not take " + part + " as it is written there." : why === "cell" ? "it reads a cell outside this table." : why === "order" ? "the columns it reads stand in another order here." : why === "column" || k.column ? "it reads a whole column." : why === "array" ? "it is one formula over several cells." : why === "day" ? "it reads a day, and days show as months here." : why === "big" ? "its answer is over 1,000,000,000,000,000, more than a cell here can hold to its last digit." : why === "tongue" ? "it names a month or a day in a language the app does not know." : why === "other" ? "its months and days are in another language than this sheet's." : "the app does not work this formula out.") + (!here && (k.sheet || /^(cell|order|column|array)$/.test(why || "")) ? " Its letters are the file's." : "") + (l.length ? " It reads the " + (l.length === 1 ? "column " : "columns ") + l.slice(0, 5).map(function(n2) {
return "\u201C" + n2 + "\u201D";
}).join(", ") + (l.length > 5 ? " and " + (l.length - 5) + " more" : "") + "." : "") + " This is the file's last figure." + (still ? " It does not follow what you change here." : "");
},
why: function(e) {
var q = e && e.q && QS[e.q[0]] && QS[e.q[0]](e.q);
if (q) return q;
return e && e.form ? "TEXT does not know \u201C" + String(e.form).slice(0, 20) + "\u201D in its pattern." : own(WHY, String(e && e.e || e));
},
about: function(n2) {
return own(ABOUT, String(n2).toUpperCase());
},
example: function(n2) {
return own(EG, String(n2).toUpperCase());
}
};
}
var FN_WHY = {
"#REF!": "It points to a cell that is not there.",
"#DIV/0!": "It divides by nought.",
"#NAME?": "It uses a name the sheet does not know.",
"#VALUE!": "It needs a figure and found words.",
"#N/A": "Nothing was found.",
"#NUM!": "Its figure is too large, or cannot be worked out.",
"#CYCLE!": "It points back at itself.",
"#ERROR!": "It cannot be read: check its brackets and commas.",
"#SPILL!": "Something is in the way of its answer.",
"#CALC!": "Its answer holds nothing."
};
var FN_ABOUT = {
SUM: "Adds figures up",
AVERAGE: "The average of figures",
MIN: "The smallest figure",
MAX: "The largest figure",
COUNT: "How many figures",
COUNTA: "How many cells are not empty",
IF: "One answer if a test holds, another if not",
AND: "Yes when every test holds",
OR: "Yes when one test holds",
ROUND: "A figure rounded",
ABS: "A figure without its sign",
SUMIF: "Adds up the figures that pass a test",
COUNTIF: "Counts the cells that pass a test",
AVERAGEIF: "The average of the figures that pass a test",
IFERROR: "Another answer where a formula fails",
VLOOKUP: "Finds a value in a table\u2019s first column and gives its row\u2019s",
XLOOKUP: "Finds a value in one line and gives the one beside it",
INDEX: "The cell at a row and a column of a range",
MATCH: "Where a value stands in a line",
TEXT: "A figure or a date written a given way",
CONCAT: "Words joined",
LEFT: "The first letters",
RIGHT: "The last letters",
MID: "Letters from the middle",
LEN: "How many letters",
TODAY: "Today\u2019s date",
DATE: "A date from a year, a month and a day",
ROUNDUP: "A figure rounded up",
ROUNDDOWN: "A figure rounded down",
INT: "The whole number below a figure",
MOD: "What is left after dividing",
POWER: "A figure raised to a power",
SQRT: "The square root",
MEDIAN: "The middle figure",
PRODUCT: "Figures multiplied",
COUNTBLANK: "How many cells are empty",
NOT: "Yes where a test does not hold",
IFS: "The answer of the first test that holds",
ISBLANK: "Whether a cell is empty",
ISNUMBER: "Whether a cell holds a figure",
ISTEXT: "Whether a cell holds words",
TRIM: "Words without spare spaces",
UPPER: "Words in capitals",
LOWER: "Words in small letters",
PROPER: "Words with a capital first letter each",
SUBSTITUTE: "Words with some replaced",
FIND: "Where words stand inside others",
VALUE: "Words read as a figure",
TEXTJOIN: "Words joined with something between",
YEAR: "The year of a date",
MONTH: "The month of a date",
DAY: "The day of a date",
WEEKDAY: "The day of the week as a number",
DAYS: "The days between two dates",
DATEDIF: "The days, months or years between two dates",
EDATE: "A date so many months on",
EOMONTH: "The last day of a month",
SUMIFS: "Adds up the figures of the rows that pass every test",
COUNTIFS: "Counts the rows that pass every test",
AVERAGEIFS: "The average of the figures of the rows that pass every test",
RANK: "The place of a figure among others",
MAXIFS: "The largest figure of the rows that pass every test",
MINIFS: "The smallest figure of the rows that pass every test",
SUMPRODUCT: "Multiplies columns row by row and adds it all up",
SUBTOTAL: "A sum (9), an average (1) or a count (2) of the rows that show",
LARGE: "The second, third or further largest figure",
SMALL: "The second, third or further smallest figure",
PERCENTILE: "The figure under which a share of them lies, worked out between two where it falls between",
QUARTILE: "The figure under which one, two or three quarters lie",
MODE: "The figure met most often",
STDEV: "How far figures spread round their average, of a sample",
STDEVP: "How far figures spread round their average, of all there are",
"STDEV.S": "The same as STDEV: of a sample",
"STDEV.P": "The same as STDEVP: of all there are",
VAR: "The spread of figures squared, of a sample",
VARP: "The spread of figures squared, of all there are",
"VAR.S": "The same as VAR: of a sample",
"VAR.P": "The same as VARP: of all there are",
GEOMEAN: "The average of growth rates: figures multiplied, then their root",
IFNA: "Another answer where nothing was found",
SWITCH: "The answer that goes with a value, from a list of pairs",
CHOOSE: "The first, second or further answer, by a number",
XOR: "Yes when an odd number of tests hold",
ISERROR: "Whether a cell holds an error",
ISNA: "Whether a formula found nothing",
ISEVEN: "Whether a whole number is even",
ISODD: "Whether a whole number is odd",
NA: "Says that there is no value",
HLOOKUP: "Finds a value in a table\u2019s first row and gives one under it",
LOOKUP: "Finds the nearest value no larger, in a line in order",
ROW: "The number of a row",
COLUMN: "The number of a column",
ROWS: "How many rows a range has",
COLUMNS: "How many columns a range has",
CEILING: "Up to the next multiple; below zero it goes toward zero, unless the multiple is below zero too",
FLOOR: "Down to the multiple below; below zero it goes away from zero, unless the multiple is below zero too",
MROUND: "To the nearest multiple, a half going up",
TRUNC: "A figure cut off after its point, never rounded",
SIGN: "1 above zero, -1 below, 0 for zero",
EVEN: "The next even number, away from zero",
ODD: "The next odd number, away from zero",
EXP: "The number e raised to a power",
LN: "The natural logarithm",
LOG: "The logarithm to a base, 10 when none is given",
LOG10: "The logarithm to base 10",
PI: "The number pi",
SEARCH: "Where words stand inside others, capitals or not; * and ? stand for any letters",
REPLACE: "Letters at a place exchanged for others",
EXACT: "Whether words are the very same, capitals too",
REPT: "Words repeated so many times",
CHAR: "The letter of a code from 1 to 255",
CODE: "The code of the first letter",
CLEAN: "Words without signs that cannot be seen",
TEXTBEFORE: "The words before a sign",
TEXTAFTER: "The words after a sign",
NUMBERVALUE: "Words read as a figure, with the decimal sign you say",
NOW: "Today\u2019s date and the time now",
TIME: "A time from hours, minutes and seconds: a part of a day, 0.5 at noon, until the cell is written as a time",
HOUR: "The hour of a time",
MINUTE: "The minutes of a time",
SECOND: "The seconds of a time",
WEEKNUM: "The week of the year; weeks begin on Sunday, with 2 on Monday",
ISOWEEKNUM: "The week of the year as Europe counts it: from Monday, week 1 holds the first Thursday",
WORKDAY: "The date so many working days on, holidays left out",
NETWORKDAYS: "How many working days from one date to another, both counted",
PMT: "What a loan costs each period; money you pay is below zero",
PV: "What payments to come are worth today",
FV: "What savings grow to",
NPER: "How many payments until a loan is paid",
RATE: "The interest rate of a loan, for one period",
NPV: "What a row of amounts is worth today, the first one a period from now",
IRR: "The return for each period of an investment, from what is paid and what comes back",
XMATCH: "Where a value stands in a line, from its first cell or from its last",
OFFSET: "The cells so many rows down and columns across from a cell; below zero goes up or to the left",
INDIRECT: "The cell whose address is written in words, here or on another tab of this data source",
ADDRESS: "The address of a cell in words, from its row and column numbers",
AREAS: "How many separate blocks of cells are named",
FORMULATEXT: "The formula of a cell, in words",
HYPERLINK: "Words that open a web page or an email when pressed",
AVERAGEA: "The average where words count as 0 and yes as 1; a whole column's heading counts as 0 too",
MAXA: "The largest figure where words count as 0 and yes as 1; a whole column's heading counts as 0 too",
MINA: "The smallest figure where words count as 0 and yes as 1; a whole column's heading counts as 0 too",
STDEVA: "How far figures spread round their average, words as 0 and yes as 1, of a sample; a whole column's heading counts as 0 too",
VARA: "The spread of figures squared, words as 0 and yes as 1, of a sample; a whole column's heading counts as 0 too",
"MODE.SNGL": "The same as MODE, under its later name",
"RANK.EQ": "The same as RANK, under its later name",
"RANK.AVG": "The place of a figure among others; equal ones share the middle of their places",
"PERCENTILE.INC": "The same as PERCENTILE, under its later name",
"PERCENTILE.EXC": "The figure under which a share of them lies, the smallest and the largest never reached",
"QUARTILE.INC": "The same as QUARTILE, under its later name",
"QUARTILE.EXC": "The figure under which one, two or three quarters lie, the ends never reached",
PERCENTRANK: "Which share of the figures lies under one, from 0 to 1",
"PERCENTRANK.INC": "The same as PERCENTRANK, under its later name",
"PERCENTRANK.EXC": "Which share of the figures lies under one, never quite 0 nor 1",
CORREL: "How closely two columns move together: 1 fully, 0 not at all, -1 the other way",
PEARSON: "The same as CORREL, under its older name",
RSQ: "How much of one column the other explains, from 0 to 1",
SLOPE: "How much one column rises when the other rises by 1",
INTERCEPT: "What one column would be where the other is 0, on the line nearest to both",
STEYX: "How far the figures lie from the line nearest to them",
FORECAST: "What to expect at a new figure, by the straight line through what is known",
"FORECAST.LINEAR": "The same as FORECAST, under its later name",
"COVARIANCE.P": "How two columns vary together, of all there are",
"COVARIANCE.S": "How two columns vary together, of a sample",
COVAR: "The same as COVARIANCE.P, under its older name",
TRIMMEAN: "The average without the largest and the smallest figures",
HARMEAN: "The average of speeds and prices per unit: the count over the sum of 1 over each",
AVEDEV: "How far figures lie from their average, on average",
DEVSQ: "The distances from the average squared and added up",
SKEW: "Whether figures reach further above their average (over 0) or below it (under 0)",
KURT: "Whether figures have more far ones than the bell curve (over 0) or fewer (under 0)",
STANDARDIZE: "How many spreads a figure lies from the average",
"NORM.DIST": "The chance of a figure or less, on the bell curve",
NORMDIST: "The same as NORM.DIST, under its older name",
"NORM.INV": "The figure that so large a share stays under, on the bell curve",
NORMINV: "The same as NORM.INV, under its older name",
"NORM.S.DIST": "The bell curve round 0 with a spread of 1: the chance of a figure or less",
NORMSDIST: "The same as NORM.S.DIST with TRUE, under its older name",
"NORM.S.INV": "The bell curve round 0 with a spread of 1: the figure that so large a share stays under",
NORMSINV: "The same as NORM.S.INV, under its older name",
"CONFIDENCE.NORM": "How far the true average may lie from a sample\u2019s, on either side",
CONFIDENCE: "The same as CONFIDENCE.NORM, under its older name",
"BINOM.DIST": "The chance of so many hits in a number of tries",
BINOMDIST: "The same as BINOM.DIST, under its older name",
"POISSON.DIST": "The chance of so many events in a time that usually sees a given number",
POISSON: "The same as POISSON.DIST, under its older name",
DATEVALUE: "Words read as a date",
TIMEVALUE: "Words read as a time: a part of a day, 0.5 at noon",
DAYS360: "The days between two dates in a year of twelve months of thirty days",
YEARFRAC: "The years between two dates, with the part of one left over",
"NETWORKDAYS.INTL": "How many working days from one date to another, with the free days of the week you say",
"WORKDAY.INTL": "The date so many working days on, with the free days of the week you say",
IPMT: "The interest in one payment of a loan",
PPMT: "The part of one payment that pays a loan back",
CUMIPMT: "The interest of several payments together",
CUMPRINC: "What several payments pay back of a loan together",
SLN: "What a thing loses in worth each year, the same every year",
SYD: "What a thing loses in worth in a year, more in the first years",
DB: "What a thing loses in worth in a year, a fixed share of what is left",
DDB: "What a thing loses in worth in a year, at twice the even pace",
VDB: "What a thing loses in worth between two moments, at twice the even pace until that is less",
EFFECT: "What a yearly rate really comes to when interest is added several times a year",
NOMINAL: "The yearly rate named, from what it really comes to",
XNPV: "What amounts on given dates are worth on the first of them",
XIRR: "The yearly return of amounts paid and received on given dates",
MIRR: "The return for each period, with one rate for what is borrowed and one for what is put back to work",
RRI: "The growth for each period that leads from one amount to another",
PDURATION: "How many periods until an amount has grown to another",
FVSCHEDULE: "What an amount grows to at a rate that changes",
DOLLARDE: "A price in parts, such as 1.02 for 1 and 2/16, as a plain figure",
DOLLARFR: "A plain figure as a price in parts, such as 1.02 for 1 and 2/16",
RAND: "A figure by chance from 0 to 1; a new one each time a cell of the sheet changes",
RANDBETWEEN: "A whole number by chance between two; a new one each time a cell of the sheet changes",
SUMSQ: "Figures squared and added up",
SUMXMY2: "The differences of two columns, squared and added up",
SUMX2MY2: "The squares of one column less those of another, added up",
SUMX2PY2: "The squares of two columns, added up",
SERIESSUM: "A row of powers of one figure, each with its own factor, added up",
QUOTIENT: "How many whole times one figure goes into another",
GCD: "The largest whole number that divides them all",
LCM: "The smallest whole number they all divide",
FACT: "1 times 2 times 3 and so on up to a number",
COMBIN: "In how many ways a few can be chosen from many",
COMBINA: "In how many ways a few can be chosen when one may come again",
PERMUT: "In how many orders a few can be chosen from many",
AGGREGATE: "A sum, an average or a rank that passes errors and hidden rows by",
"CEILING.MATH": "Up to the next multiple; below zero toward zero",
"FLOOR.MATH": "Down to the multiple below; below zero away from zero",
ROMAN: "A number in Roman numerals",
ARABIC: "Roman numerals as a number",
BASE: "A number written with other digits, such as 2 or 16 of them",
DECIMAL: "A number written with other digits read as a plain one",
CONVERT: "A figure in another unit: miles to kilometres, pounds to kilograms",
SIN: "The sine of an angle",
COS: "The cosine of an angle",
TAN: "The tangent of an angle",
ASIN: "The angle whose sine this is",
ACOS: "The angle whose cosine this is",
ATAN: "The angle whose tangent this is",
ATAN2: "The angle from the start to a point so far across and so far up",
SINH: "The hyperbolic sine",
COSH: "The hyperbolic cosine",
TANH: "The hyperbolic tangent",
RADIANS: "Degrees as radians, which SIN, COS and TAN take",
DEGREES: "Radians as degrees",
SQRTPI: "The square root of a figure times pi",
CONCATENATE: "Words joined, one after the other",
FIXED: "A figure rounded and written as words",
DOLLAR: "A figure written as dollars, in words",
T: "The words of a cell; nothing where it holds a figure",
N: "The figure of a cell; 0 where it holds words, 1 for yes",
UNICHAR: "The letter or sign of any number, such as 9733 for a star",
UNICODE: "The number of the first letter or sign, of any script",
VALUETOTEXT: "What a cell shows, as words, an error too",
ARRAYTOTEXT: "What several cells show, in one line of words",
REGEXTEST: "Whether words hold a pattern, such as three digits",
REGEXEXTRACT: "The part of words that fits a pattern",
REGEXREPLACE: "Words with what fits a pattern exchanged for others",
ENCODEURL: "Words made fit for a web address",
TRUE: "Says yes",
FALSE: "Says no",
ISERR: "Whether a cell holds an error other than not found",
ISLOGICAL: "Whether a cell holds yes or no",
ISNONTEXT: "Whether a cell holds anything but words",
ISFORMULA: "Whether a cell holds a formula",
ISREF: "Whether this names a cell",
TYPE: "What a cell holds, as a number: 1 a figure, 2 words, 4 yes or no, 16 an error",
"ERROR.TYPE": "Which error it is, as a number: 2 divided by zero, 7 not found",
SHEET: "The number of a tab among the tabs of this data source",
SHEETS: "How many tabs this data source has",
CELL: "Something about a cell: its address, its row, its column, what it holds",
DSUM: "Adds up a column for the rows that fit a small table of conditions",
DCOUNT: "Counts the figures of the rows that fit a small table of conditions",
DCOUNTA: "Counts the filled cells of the rows that fit a small table of conditions",
DAVERAGE: "The average of a column for the rows that fit a small table of conditions",
DMAX: "The largest figure of the rows that fit a small table of conditions",
DMIN: "The smallest figure of the rows that fit a small table of conditions",
DGET: "The one value of the row that fits a small table of conditions",
FILTER: "The rows of a list that pass a test",
SORT: "A list put in order",
SORTBY: "A list put in order by other columns",
UNIQUE: "Each value of a list once",
SEQUENCE: "Numbers in a row: 1, 2, 3 and on",
TRANSPOSE: "A list turned: its rows as columns",
TAKE: "The first or the last rows of a list",
DROP: "A list without its first or last rows",
CHOOSECOLS: "Some columns of a list, in the order you say",
CHOOSEROWS: "Some rows of a list, in the order you say",
VSTACK: "Lists put one under the other",
HSTACK: "Lists put side by side",
TOCOL: "All cells of a range in one column",
TOROW: "All cells of a range in one row",
WRAPROWS: "A long line folded into rows of so many",
WRAPCOLS: "A long line folded into columns of so many",
EXPAND: "A list made larger, its new cells filled",
TEXTSPLIT: "Words cut at a sign, each piece in its own cell",
RANDARRAY: "Figures by chance, as many cells as you say",
FREQUENCY: "How many figures fall in each range",
"MODE.MULT": "Every figure that is met most often",
MMULT: "Two tables of figures multiplied as matrices",
TREND: "What to expect, by the straight line through what is known",
GROWTH: "What to expect, by the curve of steady growth",
LINEST: "The slope and the start of the straight line through figures",
LET: "A formula with names of its own for its parts",
LAMBDA: "A function of your own, made in the formula",
MAP: "One answer for each cell, by a function of your own",
REDUCE: "All cells brought down to one answer, step by step",
SCAN: "A running answer: one after each cell",
BYROW: "One answer for each row of a list",
BYCOL: "One answer for each column of a list",
MAKEARRAY: "A table worked out from the numbers of its rows and columns",
ISOMITTED: "Whether a part of your own function was left out",
GROUPBY: "A list grouped and added up, with its totals",
PIVOTBY: "A list grouped down and across, with its totals",
PERCENTOF: "Which share some figures are of all"
};
var FN_EXAMPLE = {
SUM: "=SUM(B2:B9)",
AVERAGE: "=AVERAGE(B2:B9)",
MIN: "=MIN(B2:B9)",
MAX: "=MAX(B2:B9)",
COUNT: "=COUNT(B2:B9)",
COUNTA: "=COUNTA(A2:A9)",
IF: '=IF(B2>10,"High","Low")',
AND: "=AND(B2>1,C2>1)",
OR: "=OR(B2>1,C2>1)",
ROUND: "=ROUND(B2,1)",
ABS: "=ABS(B2)",
SUMIF: '=SUMIF(A2:A9,"North",B2:B9)',
COUNTIF: '=COUNTIF(A2:A9,"North")',
AVERAGEIF: '=AVERAGEIF(A2:A9,"North",B2:B9)',
IFERROR: '=IFERROR(B2/C2,"")',
VLOOKUP: "=VLOOKUP(A2,F2:H9,3,FALSE)",
XLOOKUP: "=XLOOKUP(A2,F2:F9,G2:G9)",
INDEX: "=INDEX(A2:C9,2,3)",
MATCH: "=MATCH(A2,F2:F9,0)",
TEXT: '=TEXT(B2,"#,##0.0")',
CONCAT: '=CONCAT(A2," ",B2)',
LEFT: "=LEFT(A2,3)",
RIGHT: "=RIGHT(A2,3)",
MID: "=MID(A2,2,3)",
LEN: "=LEN(A2)",
TODAY: "=TODAY()",
DATE: "=DATE(2026,12,31)",
ROUNDUP: "=ROUNDUP(B2,0)",
ROUNDDOWN: "=ROUNDDOWN(B2,0)",
INT: "=INT(B2)",
MOD: "=MOD(B2,2)",
POWER: "=POWER(B2,2)",
SQRT: "=SQRT(B2)",
MEDIAN: "=MEDIAN(B2:B9)",
PRODUCT: "=PRODUCT(B2:D2)",
COUNTBLANK: "=COUNTBLANK(B2:B9)",
NOT: "=NOT(B2>10)",
IFS: '=IFS(B2>20,"High",B2>10,"Medium",TRUE,"Low")',
ISBLANK: "=ISBLANK(B2)",
ISNUMBER: "=ISNUMBER(B2)",
ISTEXT: "=ISTEXT(B2)",
TRIM: "=TRIM(A2)",
UPPER: "=UPPER(A2)",
LOWER: "=LOWER(A2)",
PROPER: "=PROPER(A2)",
SUBSTITUTE: '=SUBSTITUTE(A2,"-"," ")',
FIND: '=FIND("-",A2)',
VALUE: "=VALUE(A2)",
TEXTJOIN: '=TEXTJOIN(", ",TRUE,A2:A9)',
YEAR: "=YEAR(D2)",
MONTH: "=MONTH(D2)",
DAY: "=DAY(D2)",
WEEKDAY: "=WEEKDAY(D2,2)",
DAYS: "=DAYS(E2,D2)",
DATEDIF: '=DATEDIF(D2,E2,"M")',
EDATE: "=EDATE(D2,3)",
EOMONTH: "=EOMONTH(D2,0)",
SUMIFS: '=SUMIFS(C2:C9,A2:A9,"North",B2:B9,">10")',
COUNTIFS: '=COUNTIFS(A2:A9,"North",B2:B9,">10")',
AVERAGEIFS: '=AVERAGEIFS(C2:C9,A2:A9,"North",B2:B9,">10")',
RANK: "=RANK(B2,$B$2:$B$9)",
MAXIFS: '=MAXIFS(B2:B9,A2:A9,"North")',
MINIFS: '=MINIFS(B2:B9,A2:A9,"North")',
SUMPRODUCT: "=SUMPRODUCT(B2:B9,C2:C9)",
SUBTOTAL: "=SUBTOTAL(9,B2:B9)",
LARGE: "=LARGE(B2:B9,2)",
SMALL: "=SMALL(B2:B9,2)",
PERCENTILE: "=PERCENTILE(B2:B9,90%)",
QUARTILE: "=QUARTILE(B2:B9,1)",
MODE: "=MODE(B2:B9)",
STDEV: "=STDEV(B2:B9)",
STDEVP: "=STDEVP(B2:B9)",
"STDEV.S": "=STDEV.S(B2:B9)",
"STDEV.P": "=STDEV.P(B2:B9)",
VAR: "=VAR(B2:B9)",
VARP: "=VARP(B2:B9)",
"VAR.S": "=VAR.S(B2:B9)",
"VAR.P": "=VAR.P(B2:B9)",
GEOMEAN: "=GEOMEAN(B2:B9)-1",
IFNA: '=IFNA(XLOOKUP(A2,F2:F9,G2:G9),"Not found")',
SWITCH: '=SWITCH(A2,"N","North","S","South","Other")',
CHOOSE: '=CHOOSE(B2,"Low","Medium","High")',
XOR: "=XOR(B2>1,C2>1)",
ISERROR: "=ISERROR(B2)",
ISNA: "=ISNA(B2)",
ISEVEN: "=ISEVEN(B2)",
ISODD: "=ISODD(B2)",
NA: "=NA()",
HLOOKUP: '=HLOOKUP("March",A1:M9,3,FALSE)',
LOOKUP: "=LOOKUP(B2,F2:F9,G2:G9)",
ROW: "=ROW()",
COLUMN: "=COLUMN()",
ROWS: "=ROWS(A2:A9)",
COLUMNS: "=COLUMNS(A1:D1)",
CEILING: "=CEILING(B2,5)",
FLOOR: "=FLOOR(B2,5)",
MROUND: "=MROUND(B2,5)",
TRUNC: "=TRUNC(B2,1)",
SIGN: "=SIGN(B2)",
EVEN: "=EVEN(B2)",
ODD: "=ODD(B2)",
EXP: "=EXP(B2)",
LN: "=LN(B2)",
LOG: "=LOG(B2,2)",
LOG10: "=LOG10(B2)",
PI: "=PI()*B2^2",
SEARCH: '=SEARCH("north",A2)',
REPLACE: '=REPLACE(A2,1,2,"AB")',
EXACT: "=EXACT(A2,B2)",
REPT: '=REPT("*",B2)',
CHAR: "=CHAR(65)",
CODE: "=CODE(A2)",
CLEAN: "=CLEAN(A2)",
TEXTBEFORE: '=TEXTBEFORE(A2,"-")',
TEXTAFTER: '=TEXTAFTER(A2,"-")',
NUMBERVALUE: '=NUMBERVALUE(A2,",",".")',
NOW: "=NOW()",
TIME: "=TIME(14,30,0)",
HOUR: "=HOUR(D2)",
MINUTE: "=MINUTE(D2)",
SECOND: "=SECOND(D2)",
WEEKNUM: "=WEEKNUM(D2,2)",
ISOWEEKNUM: "=ISOWEEKNUM(D2)",
WORKDAY: "=WORKDAY(D2,10,H2:H9)",
NETWORKDAYS: "=NETWORKDAYS(D2,E2,H2:H9)",
PMT: "=PMT(5%/12,36,10000)",
PV: "=PV(5%,10,-1000)",
FV: "=FV(5%/12,120,-200)",
NPER: "=NPER(5%/12,-300,10000)",
RATE: "=RATE(36,-300,10000)*12",
NPV: "=NPV(8%,B3:B9)+B2",
IRR: "=IRR(B2:B9)",
XMATCH: "=XMATCH(A2,F2:F9)",
OFFSET: "=SUM(OFFSET(B1,1,0,3,1))",
INDIRECT: '=INDIRECT("B"&A2)',
ADDRESS: "=ADDRESS(2,3)",
AREAS: "=AREAS((A2:A9,C2:C9))",
FORMULATEXT: "=FORMULATEXT(B2)",
HYPERLINK: '=HYPERLINK("https://example.org","Read more")',
AVERAGEA: "=AVERAGEA(B2:B9)",
MAXA: "=MAXA(B2:B9)",
MINA: "=MINA(B2:B9)",
STDEVA: "=STDEVA(B2:B9)",
VARA: "=VARA(B2:B9)",
"MODE.SNGL": "=MODE.SNGL(B2:B9)",
"RANK.EQ": "=RANK.EQ(B2,$B$2:$B$9)",
"RANK.AVG": "=RANK.AVG(B2,$B$2:$B$9)",
"PERCENTILE.INC": "=PERCENTILE.INC(B2:B9,90%)",
"PERCENTILE.EXC": "=PERCENTILE.EXC(B2:B9,75%)",
"QUARTILE.INC": "=QUARTILE.INC(B2:B9,1)",
"QUARTILE.EXC": "=QUARTILE.EXC(B2:B9,1)",
PERCENTRANK: "=PERCENTRANK(B2:B9,B2)",
"PERCENTRANK.INC": "=PERCENTRANK.INC(B2:B9,B2)",
"PERCENTRANK.EXC": "=PERCENTRANK.EXC(B2:B9,B2)",
CORREL: "=CORREL(B2:B9,C2:C9)",
PEARSON: "=PEARSON(B2:B9,C2:C9)",
RSQ: "=RSQ(B2:B9,C2:C9)",
SLOPE: "=SLOPE(B2:B9,C2:C9)",
INTERCEPT: "=INTERCEPT(B2:B9,C2:C9)",
STEYX: "=STEYX(B2:B9,C2:C9)",
FORECAST: "=FORECAST(B9,C2:C8,B2:B8)",
"FORECAST.LINEAR": "=FORECAST.LINEAR(B9,C2:C8,B2:B8)",
"COVARIANCE.P": "=COVARIANCE.P(B2:B9,C2:C9)",
"COVARIANCE.S": "=COVARIANCE.S(B2:B9,C2:C9)",
COVAR: "=COVAR(B2:B9,C2:C9)",
TRIMMEAN: "=TRIMMEAN(B2:B9,20%)",
HARMEAN: "=HARMEAN(B2:B9)",
AVEDEV: "=AVEDEV(B2:B9)",
DEVSQ: "=DEVSQ(B2:B9)",
SKEW: "=SKEW(B2:B9)",
KURT: "=KURT(B2:B9)",
STANDARDIZE: "=STANDARDIZE(B2,AVERAGE($B$2:$B$9),STDEV($B$2:$B$9))",
"NORM.DIST": "=NORM.DIST(B2,40,1.5,TRUE)",
NORMDIST: "=NORMDIST(B2,40,1.5,TRUE)",
"NORM.INV": "=NORM.INV(90%,40,1.5)",
NORMINV: "=NORMINV(90%,40,1.5)",
"NORM.S.DIST": "=NORM.S.DIST(1.96,TRUE)",
NORMSDIST: "=NORMSDIST(1.96)",
"NORM.S.INV": "=NORM.S.INV(97.5%)",
NORMSINV: "=NORMSINV(97.5%)",
"CONFIDENCE.NORM": "=CONFIDENCE.NORM(5%,2.5,50)",
CONFIDENCE: "=CONFIDENCE(5%,2.5,50)",
"BINOM.DIST": "=BINOM.DIST(6,10,50%,FALSE)",
BINOMDIST: "=BINOMDIST(6,10,50%,FALSE)",
"POISSON.DIST": "=POISSON.DIST(2,5,FALSE)",
POISSON: "=POISSON(2,5,FALSE)",
DATEVALUE: '=DATEVALUE("22 May 2026")',
TIMEVALUE: '=TIMEVALUE("14:30")',
DAYS360: "=DAYS360(D2,E2)",
YEARFRAC: "=YEARFRAC(D2,E2,1)",
"NETWORKDAYS.INTL": "=NETWORKDAYS.INTL(D2,E2,7,H2:H9)",
"WORKDAY.INTL": "=WORKDAY.INTL(D2,10,7,H2:H9)",
IPMT: "=IPMT(5%/12,1,36,10000)",
PPMT: "=PPMT(5%/12,1,36,10000)",
CUMIPMT: "=CUMIPMT(5%/12,36,10000,1,12,0)",
CUMPRINC: "=CUMPRINC(5%/12,36,10000,1,12,0)",
SLN: "=SLN(30000,7500,10)",
SYD: "=SYD(30000,7500,10,1)",
DB: "=DB(30000,7500,10,1)",
DDB: "=DDB(30000,7500,10,1)",
VDB: "=VDB(30000,7500,10,0,2)",
EFFECT: "=EFFECT(5.25%,4)",
NOMINAL: "=NOMINAL(5.35%,4)",
XNPV: "=XNPV(9%,B2:B9,D2:D9)",
XIRR: "=XIRR(B2:B9,D2:D9)",
MIRR: "=MIRR(B2:B9,10%,12%)",
RRI: "=RRI(8,10000,11000)",
PDURATION: "=PDURATION(2.5%,2000,2200)",
FVSCHEDULE: "=FVSCHEDULE(1000,C2:C9)",
DOLLARDE: "=DOLLARDE(1.02,16)",
DOLLARFR: "=DOLLARFR(1.125,16)",
RAND: "=RAND()",
RANDBETWEEN: "=RANDBETWEEN(1,100)",
SUMSQ: "=SUMSQ(B2:B9)",
SUMXMY2: "=SUMXMY2(B2:B9,C2:C9)",
SUMX2MY2: "=SUMX2MY2(B2:B9,C2:C9)",
SUMX2PY2: "=SUMX2PY2(B2:B9,C2:C9)",
SERIESSUM: "=SERIESSUM(B2,0,2,C2:C9)",
QUOTIENT: "=QUOTIENT(B2,C2)",
GCD: "=GCD(B2,C2)",
LCM: "=LCM(B2,C2)",
FACT: "=FACT(5)",
COMBIN: "=COMBIN(8,2)",
COMBINA: "=COMBINA(8,2)",
PERMUT: "=PERMUT(8,2)",
AGGREGATE: "=AGGREGATE(9,6,B2:B9)",
"CEILING.MATH": "=CEILING.MATH(B2,5)",
"FLOOR.MATH": "=FLOOR.MATH(B2,5)",
ROMAN: "=ROMAN(2026)",
ARABIC: '=ARABIC("MMXXVI")',
BASE: "=BASE(B2,2)",
DECIMAL: '=DECIMAL("FF",16)',
CONVERT: '=CONVERT(B2,"mi","km")',
SIN: "=SIN(RADIANS(30))",
COS: "=COS(RADIANS(60))",
TAN: "=TAN(RADIANS(45))",
ASIN: "=DEGREES(ASIN(0.5))",
ACOS: "=DEGREES(ACOS(0.5))",
ATAN: "=DEGREES(ATAN(1))",
ATAN2: "=DEGREES(ATAN2(1,1))",
SINH: "=SINH(1)",
COSH: "=COSH(1)",
TANH: "=TANH(1)",
RADIANS: "=RADIANS(180)",
DEGREES: "=DEGREES(PI())",
SQRTPI: "=SQRTPI(B2)",
CONCATENATE: '=CONCATENATE(A2," ",B2)',
FIXED: "=FIXED(B2,1)",
DOLLAR: "=DOLLAR(B2)",
T: "=T(A2)",
N: "=N(B2)",
UNICHAR: "=UNICHAR(9733)",
UNICODE: "=UNICODE(A2)",
VALUETOTEXT: "=VALUETOTEXT(B2)",
ARRAYTOTEXT: "=ARRAYTOTEXT(A2:A9)",
REGEXTEST: '=REGEXTEST(A2,"[0-9]{3}")',
REGEXEXTRACT: '=REGEXEXTRACT(A2,"[0-9]+")',
REGEXREPLACE: '=REGEXREPLACE(A2,"[0-9]+","#")',
ENCODEURL: "=ENCODEURL(A2)",
TRUE: "=TRUE()",
FALSE: "=FALSE()",
ISERR: "=ISERR(B2)",
ISLOGICAL: "=ISLOGICAL(B2)",
ISNONTEXT: "=ISNONTEXT(B2)",
ISFORMULA: "=ISFORMULA(B2)",
ISREF: "=ISREF(INDIRECT(A2))",
TYPE: "=TYPE(B2)",
"ERROR.TYPE": "=ERROR.TYPE(B2)",
SHEET: "=SHEET()",
SHEETS: "=SHEETS()",
CELL: '=CELL("address",B2)',
DSUM: '=DSUM(A1:C9,"Amount",F1:F2)',
DCOUNT: '=DCOUNT(A1:C9,"Amount",F1:F2)',
DCOUNTA: '=DCOUNTA(A1:C9,"Name",F1:F2)',
DAVERAGE: '=DAVERAGE(A1:C9,"Amount",F1:F2)',
DMAX: '=DMAX(A1:C9,"Amount",F1:F2)',
DMIN: '=DMIN(A1:C9,"Amount",F1:F2)',
DGET: '=DGET(A1:C9,"Amount",F1:F2)',
FILTER: '=FILTER(A2:B9,A2:A9="North")',
SORT: "=SORT(A2:B9,2,-1)",
SORTBY: "=SORTBY(A2:A9,B2:B9,-1)",
UNIQUE: "=UNIQUE(A2:A9)",
SEQUENCE: "=SEQUENCE(5)",
TRANSPOSE: "=TRANSPOSE(A2:B9)",
TAKE: "=TAKE(A2:B9,3)",
DROP: "=DROP(A2:B9,1)",
CHOOSECOLS: "=CHOOSECOLS(A2:C9,3,1)",
CHOOSEROWS: "=CHOOSEROWS(A2:C9,1,3)",
VSTACK: "=VSTACK(A2:B4,A6:B9)",
HSTACK: "=HSTACK(A2:A9,C2:C9)",
TOCOL: "=TOCOL(A2:B9,1)",
TOROW: "=TOROW(A2:B4)",
WRAPROWS: '=WRAPROWS(A2:A9,3,"")',
WRAPCOLS: '=WRAPCOLS(A2:A9,3,"")',
EXPAND: '=EXPAND(A2:B3,4,2,"")',
TEXTSPLIT: '=TEXTSPLIT("a-b-c","-")',
RANDARRAY: "=RANDARRAY(3,2)",
FREQUENCY: "=FREQUENCY(B2:B9,D2:D4)",
"MODE.MULT": "=MODE.MULT(B2:B9,B2:B9)",
MMULT: "=MMULT(B2:C3,B2:C3)",
TREND: "=TREND(B2:B9)",
GROWTH: "=GROWTH(B2:B4)",
LINEST: "=LINEST(B2:B9)",
LET: "=LET(total,SUM(B2:B9),total*1.2)",
LAMBDA: "=LAMBDA(x,x*2)(5)",
MAP: "=MAP(B2:B9,LAMBDA(x,x*2))",
REDUCE: "=REDUCE(0,B2:B9,LAMBDA(sum,x,sum+x))",
SCAN: "=SCAN(0,B2:B9,LAMBDA(sum,x,sum+x))",
BYROW: "=BYROW(B2:C9,SUM)",
BYCOL: "=BYCOL(B2:C9,SUM)",
MAKEARRAY: "=MAKEARRAY(3,3,LAMBDA(row,col,row*col))",
ISOMITTED: "=LAMBDA(x,[y],IF(ISOMITTED(y),x,x+y))(5)",
GROUPBY: "=GROUPBY(A2:A9,B2:B9,SUM)",
PIVOTBY: "=PIVOTBY(A2:A9,D2:D9,B2:B9,SUM)",
PERCENTOF: "=PERCENTOF(B2:B4,B2:B9)"
};
var FAR_WHY = {
gone: "The data source it reads is gone. It keeps its last figures until you change it.",
nocol: "The column it reads is gone. It keeps its last figures until you change it.",
lost: "The rows it reads could not be read in this browser. It keeps its last figures.",
reading: "Reading the figures\u2026",
rules: "It is being worked out\u2026",
norules: "Some formulas could not be read, so nothing is worked out with them. Open the app again.",
tabgone: "The sheet it reads was taken out. Put the sheet back, or change the formula.",
moved: "The sheet it reads has other rows and columns than when this formula was written. Write the formula again, or bring the version that fits back under Earlier versions.",
order: "On the page of the sheet it reads these columns do not stand side by side in this order, or one is a column of your own. Write the letters its page shows now, column by column, or name the column by its heading."
};
var rowsSaid = (n2) => n2 === 1 ? "1 row" : n2 + " rows";
var colsSaid = (n2) => n2 === 1 ? "1 column" : n2 + " columns";
function fnReasons(at2) {
return {
few: (q) => {
return q[1] + (q[2] === 1 ? " needs at least 1 part." : " needs at least " + q[2] + " parts.");
},
many: (q) => {
return q[1] + (q[2] === 0 ? " takes no parts." : q[2] === 1 ? " takes 1 part, not more." : " takes " + q[2] + " parts at the most.");
},
row: (q) => {
return q[1] < 1 ? "" : "It asks for row " + q[1] + " of cells that have " + (q[2] === 1 ? "1 row." : q[2] + " rows.");
},
col: (q) => {
return q[1] < 1 ? "" : "It asks for column " + q[1] + " of cells that have " + (q[2] === 1 ? "1 column." : q[2] + " columns.");
},
cells: () => {
return "It names several cells where one belongs.";
},
wild: () => {
return "Nothing was found: here * and ? stand for themselves. With 2 as its fifth part they stand for any letters.";
},
wild3: () => {
return "Nothing was found: here * and ? stand for themselves. With 2 as its third part they stand for any letters.";
},
pat: () => {
return "The pattern looks ahead, behind or back at what it found. That could run without an end, so it is not worked out.";
},
patread: () => {
return "The pattern cannot be read.";
},
patlong: () => {
return "The pattern is too long.";
},
cell: (q) => {
const a = at2(q[1], q[2]), t = String(q[3] == null ? "" : q[3]);
return t && !/\S/.test(t) ? "There is something in the way: " + a + " holds only a space." : "There is something in the way: " + a + " holds \u201C" + t.replace(/\s+/g, " ").slice(0, 40).replace(/\. /g, ".\xA0") + (t.length > 40 ? "\u2026" : "") + "\u201D.";
},
merge: (q) => {
return "There is something in the way: " + at2(q[1], q[2]) + " is a merged cell.";
},
lies: (q) => {
return "There is something in the way: " + at2(q[1], q[2]) + " belongs to the answer of " + at2(q[3], q[4]) + ".";
},
foot: (q) => {
return "The Total row is in the way: the answer needs " + rowsSaid(q[1]) + " more.";
},
room: (q) => {
return "It needs " + (q[1] && q[2] ? rowsSaid(q[1]) + " and " + colsSaid(q[2]) : q[1] ? rowsSaid(q[1]) : colsSaid(q[2])) + " more than the table has.";
},
none: () => {
return "Its answer holds nothing.";
},
norow: () => {
return 'No row passes the test. Give a third part for what to show then, such as "None".';
},
hash: (q) => {
return at2(q[1], q[2]) + " holds no formula that fills cells.";
},
mine: () => {
return "The cells after @ have none in this formula\u2019s own row or column.";
},
sides: (q) => {
return "The test has " + rowsSaid(q[2]) + ", the list " + rowsSaid(q[1]) + ": both have to be as long.";
},
before: () => {
return "This formula stands as it was written. Open its cell and press Enter, and it works out all its cells.";
},
name: (q) => {
return "\u201C" + q[1] + "\u201D is no name here: a name is a word, never the address of a cell.";
},
last: () => {
return "What is to be worked out is missing: it is the last part, after the names.";
},
lambda: () => {
return "This is a function, not a value. Give it its parts in brackets: LAMBDA(x,x*2)(5).";
},
called: (q) => {
return "This function takes " + (q[1] === 1 ? "1 part" : q[1] + " parts") + ", and " + q[2] + (q[2] === 1 ? " was given." : " were given.");
},
nofn: () => {
return "Its last part has to be a function: LAMBDA(x,x*2), or a name such as SUM.";
},
nested: () => {
return "Its function answers several cells where one belongs.";
},
turns: () => {
return "The function calls itself more than 250 times: give it an end.";
},
depth: (q) => {
return "Totals in between need more than one column to group by: here there is " + (q[1] === 1 ? "1." : q[1] + ".");
},
order: (q) => {
return "It can be put in order by columns 1 to " + q[1] + ", below zero the other way round.";
},
longs: () => {
return "The lists have to be as long as each other.";
},
beside: () => {
return "Put the functions side by side: HSTACK(SUM,COUNT).";
}
};
}
var names = { cutFpicksFunctionsDoExamples: { FN_WHY, FN_ABOUT, FN_EXAMPLE, FAR_WHY, fnReasons, formulaPicks } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/fpicks-functions-do-examples.ts", "carried": ["cutFpicksFunctionsDoExamples"], "dropped": [], "where": [] });
})();
(function(){"use strict";var c=typeof window!=="undefined"?window:globalThis,d=c.PORTAL.formula.inner,o=d.on,u=d.FNS,D=d.fmKnown,E=d.fmLex,g=d.fmTree;var n=c.PORTAL.cutFpicksFunctionsDoExamples,b=n.formulaPicks({inner:d,said:n,engine:{addr:c.PORTAL.formula.addr,kept:c.PORTAL.formula.kept,lost:c.PORTAL.formula.lost,ref:c.PORTAL.formula.ref,shift:c.PORTAL.formula.shift,spoken:c.PORTAL.formula.spoken},sources:function(){var a=c.PORTAL.sources;return a&&{linkable:a.linkable};}}),G=b.quote;var j=16384,k=1048576,t=8192,s={"#CYCLE!":1,"#ERROR!":1};function A(f,a){var c={},d=[],e=!!a.total||!!a.cells,b=function(c,f){if(!c||typeof c!=="object")return;if(c.k==="fn"){c.args.forEach(function(a){b(a,c);});return;}if(c.k!=="rng"){b(c.a,f);b(c.b,f);return;}if(c.a.all!=="col")return;var h=false,g,i=f&&(/^(COUNTBLANK|SUMPRODUCT)$/.test(f.n)||(/^COUNTIFS?$/.test(f.n)&&f.args.some(function(a){return a.k==="s"&&(/^(=|<>)|[*?]/.test(a.v)||!a.v);})));for(g=Math.min(c.a.c,c.b.c);g<=Math.max(c.a.c,c.b.c);g++)h=h||a.fig(g);if(i||(h&&!c.top))e=true;d.push(c);};b(g(f),null);d.forEach(function(d){var b=d.top===2?[0,a.n]:e&&[d.top?0:a.a,a.z];if(b&&b[1]>b[0]){c[d.a.a]=b[0];c[d.b.a]=b[1]-1;}});return c;}
var r=/^(MIN|MAX|AVERAGE|MEDIAN|MODE|LARGE|SMALL|RANK|COUNT|COUNTA|COUNTBLANK|COUNTIFS?|MAXIFS|MINIFS|AVERAGEIFS?|SUMIFS?|XLOOKUP|VLOOKUP|LOOKUP|INDEX|MATCH|ROWS?|COLUMNS?|IF|IFS|IFERROR|IFNA|AND|OR|NOT|DAY|MONTH|YEAR|WEEKDAY|WEEKNUM|ISOWEEKNUM|EDATE|EOMONTH|DATEDIF|DAYS|NETWORKDAYS|WORKDAY|XMATCH|OFFSET|AREAS|ISREF|ISFORMULA|RANK\.EQ|RANK\.AVG|MODE\.SNGL|DAYS360|YEARFRAC|NETWORKDAYS\.INTL|WORKDAY\.INTL|XNPV|XIRR|SORT|SORTBY|FILTER|UNIQUE|TAKE|DROP|CHOOSECOLS|CHOOSEROWS|VSTACK|HSTACK|TOCOL|TOROW|WRAPROWS|WRAPCOLS|EXPAND|TRANSPOSE|ISNUMBER|ISTEXT|ISNONTEXT|TYPE|T)$/;var m=/^(INDEX|OFFSET|SORT|SORTBY|FILTER|UNIQUE|TAKE|DROP|CHOOSECOLS|CHOOSEROWS|TOCOL|TOROW|WRAPROWS|WRAPCOLS|EXPAND|TRANSPOSE)$/,l=/^(IF|IFS|IFERROR|IFNA|SWITCH|CHOOSE|XLOOKUP|VLOOKUP|HLOOKUP|LOOKUP|VSTACK|HSTACK)$/;var i={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1},y={MATCH:1,XMATCH:1,XLOOKUP:1,VLOOKUP:1,HLOOKUP:1,LOOKUP:1},h=/^(COUNT|SUM|AVERAGE|MAX|MIN)IFS?$/,x=/^(COUNTA|COUNTBLANK|ROWS?|COLUMNS?|INDEX|OFFSET|IF|IFS|IFERROR|IFNA|CHOOSE|LEN|LEFT|RIGHT|MID|UPPER|LOWER|PROPER|TRIM|CLEAN|CONCAT|CONCATENATE|TEXTJOIN|SUBSTITUTE|REPLACE|FIND|SEARCH|EXACT|ISNUMBER|ISTEXT|ISNONTEXT|TYPE|T|ISBLANK|ISERROR|ISERR|ISNA|SUM|SORTBY|FILTER|TAKE|DROP|CHOOSECOLS|CHOOSEROWS|TOCOL|TOROW|TRANSPOSE|VSTACK|HSTACK)$/;function e(a,g){var c,f,d,b=0;if(!a)return 0;if(a.k==="one")return e(a.a,g);if(a.k==="fn"){(m.test(a.n)?a.args.slice(0,1):l.test(a.n)?a.args:[]).forEach(function(a){b=b||e(a,g);});return b;}
c=a.k==="ref"?a:a.k==="rng"?a.a:null;f=a.k==="rng"?a.b:a;if(c)for(d=Math.min(c.c,f.c);!b&&d<=Math.max(c.c,f.c)&&(c.all!=="row"||d<200);d++)b=g(d)||0;return b;}
var w=/^(ISNUMBER|ISTEXT|ISNONTEXT|TYPE|T)$/;var p=/^\s*(?:[<>=]{1,2})?\s*\d{1,2}([-\/.])\d{1,2}\1\d{2,4}\s*$/;function f(a){return!!a&&a.k==="s"&&!!c.PORTAL.formula.dayOf(a.v);}
function B(a){return a&&a.k==="rng"&&!a.a.all?{k:"rng",a:a.a,b:{c:a.a.c}}:a;}
var v=/^(COUNTA|COUNTBLANK|ROWS?|COLUMNS?|INDEX|OFFSET|IF|IFS|IFERROR|IFNA|CHOOSE|LEN|LEFT|RIGHT|MID|UPPER|LOWER|PROPER|TRIM|CLEAN|CONCAT|CONCATENATE|TEXTJOIN|SUBSTITUTE|REPLACE|FIND|SEARCH|EXACT|ISBLANK|ISERROR|ISERR|ISNA|HOUR|MINUTE|SECOND|TEXT|VALUE|TIMEVALUE)$/;function C(F,E,u,D,A,z,t,s){var j=function(a){return!!t&&!!e(a,t);},q=function(a){return!s||!!e(a,s);};var d=function(a){return!!u&&!!e(a,u);},a=function(a){return!!A&&!!e(a,A);},o=function(b){return b.k==="s"?!f(b)||!!c.PORTAL.formula.dayOf(b.v).q:!!a(b);};var b=function(a){if(!a)return false;if(a.k==="one")return b(a.a);if(a.k==="fn")return m.test(a.n)?b(a.args[0])||(a.n==="FILTER"&&b(a.args[2])):l.test(a.n)&&a.args.some(b);return!!e(a,E);};var n=function(b){var a=[];if(z)b.forEach(function(b){e(b,function(b){a.push(b);return 0;});});return a.length>0&&z(a);};var C=function(c){var e=c.args,g;if(c.k==="op"){if(i[c.o]===1&&(j(c.a)||j(c.b)))return false;if(i[c.o]!==1)return c.o==="&"||!(a(c.a)||a(c.b));if(d(c.a)||d(c.b)||((c.o==="="||c.o==="<>")&&n([c.a,c.b])))return false;if(a(c.a)||a(c.b))return(c.o==="="||c.o==="<>")&&o(c.a)&&o(c.b);return!(f(c.a)&&/^(fn|op|n|neg|pct|call)$/.test(c.b.k))&&!(f(c.b)&&/^(fn|op|n|neg|pct|call)$/.test(c.a.k));}
if(c.k==="neg"||c.k==="pct")return!a(c.a);if(c.k!=="fn")return true;if(D&&e.some(d))return false;if(c.n==="SWITCH")return!e.some(function(c,b){return(!b||b%2===1)&&(d(c)||a(c));})&&!n(e.filter(function(b,a){return!a||a%2===1;}));if(y[c.n]){g=/^[VH]/.test(c.n)?B(e[1]):e[1];if(j(e[0])||j(g))return false;if(d(e[0])||d(g)||(f(e[0])&&b(g))||n([e[0],g]))return false;if(!a(e[0])&&!a(g))return true;g=c.n==="XLOOKUP"?e[4]:c.n==="LOOKUP"?{v:1}:e[c.n==="MATCH"||c.n==="XMATCH"?2:3];return o(e[0])&&(c.n==="XLOOKUP"||c.n==="XMATCH"?!g||g.k==="nil"||g.v===0:!!g&&(g.v===0||g.v===false));}
if(!v.test(c.n)&&e.some(j))return false;if(w.test(c.n)&&e.some(function(a){return d(a);}))return false;if(h.test(c.n))for(g=/IFS$/.test(c.n)&&c.n!=="COUNTIFS"?1:0;g+1<e.length;g+=2){var k=e[g+1],l=k.k==="op"&&k.o==="&"&&k.a.k==="s";if((k.k==="ref"||(l&&!/^\s*[<>](?!>)/.test(k.a.v)))&&q(e[g])&&n([e[g],l?k.b:k]))return false;}
if(h.test(c.n)&&e.some(function(a){return a.k==="s"&&p.test(a.v);})&&e.some(b))return false;if(!e.some(a))return true;if(h.test(c.n)){g=/IFS$/.test(c.n)?(c.n==="COUNTIFS"?0:1):0;return e.every(function(h,d){var f=a(h),b=e[d+1];if(!f)return true;if(d<g||(g===0&&!/IFS$/.test(c.n)&&d===2))return!/^(AVERAGE|MAX|MIN)/.test(c.n);if((d-g)%2)return true;return!!b&&(b.k==="s"?!/^\s*[<>](?!>)/.test(b.v):!!a(b));});}
return x.test(c.n);};var k=function(a){if(!a||typeof a!=="object")return true;if(!C(a))return false;if(a.k==="fn")return a.args.every(function(d,c){return k(d)&&(!b(d)||(r.test(a.n)&&!(a.n==="SUMIF"&&(c===2||a.args.length<3))&&!(a.n==="SUMIFS"&&!c)));})&&!(/^COUNTIFS?$/.test(a.n)&&a.args.some(b)&&a.args.some(function(a){return a.k==="s"&&/[*?]/.test(a.v);}));if(a.k==="op")return k(a.a)&&k(a.b)&&!((b(a.a)||b(a.b))&&(a.o==="&"||a.a.k==="s"||a.b.k==="s"));return a.k==="rng"||a.k==="ref"||k(a.a);};return k(g(F));}
var q=/^(SUBTOTAL|AGGREGATE|COUNTBLANK|RANK(\.EQ|\.AVG)?|(COUNT|SUM|AVERAGE|MAX|MIN)IFS?|D(SUM|COUNTA?|AVERAGE|MAX|MIN|GET|PRODUCT|STDEVP?|VARP?))$/;function F(f,n){if(typeof f!=="string"||f.length>t+1||!D(f))return null;if(/HSTACK/i.test(f)&&d.fmSome(g(f),function(a){return a.k==="fn"&&q.test(a.n)&&a.args.some(function(a){return a.k==="fn"&&a.n==="HSTACK";});}))return null;var b=E(f),e="",c,a,r,h,m,i={},l={},o=0,p;if(!b||!b.length)return null;m=n&&/:/.test(f)?A(f,n):{};if(n&&n.cells&&b.some(function(a){return a.k==="ref"&&a.all==="row";}))return null;d.fmSome(g(f),function(a){if(a.k==="fn"&&(a.n==="LET"||a.n==="LAMBDA"))a.args.forEach(function(a){if(a.k==="nm"&&a.n)i[a.n]=a.opt?2:i[a.n]||1;});return false;});var v=function(a){var c=b[a],d=0;if(c&&c.k==="id")a++;else if(c&&c.k==="ref")return b[a+1]&&b[a+1].k==="op"&&b[a+1].v===":"?a+2:a;for(;a<b.length;a++){if(b[a].k!=="op")continue;if(b[a].v==="(")d++;else if(b[a].v===")"&&--d<=0)return a;}return b.length-1;};for(c=0;c<b.length;c++){a=b[c];if(a.k==="s")e+=G(a.v);else if(a.k==="n")e+=f.slice(a.a,a.b);else if(a.k==="err"){if(s[a.v])return null;e+=a.v;}
else if(a.k==="ref"){if(a.all?(a.all==="col"?a.c>=j:a.r>=k):a.c>=j||a.r>=k)return null;h=f.slice(a.a,a.b).toUpperCase()+(m[a.a]===undefined?"":"$"+(m[a.a]+1));if(b[c+1]&&b[c+1].k==="op"&&b[c+1].v==="#"){e+="_xlfn.ANCHORARRAY("+h+")";c++;}else e+=h;}
else if(a.k==="id"){if(i[a.v])e+=(i[a.v]===2?"_xlop.":"_xlpm.")+f.slice(a.a,a.b);else if(b[c+1]&&b[c+1].k==="op"&&b[c+1].v==="("){r=u[a.v];h=r[4];if(h===false)return null;e+=typeof h==="string"?h:a.v;}
else e+=a.v==="TRUE"||a.v==="FALSE"?a.v:"_xleta."+a.v;}
else if(a.k==="op"){if(a.v==="@"){p=v(c+1);l[p]=(l[p]||0)+1;e+="_xlfn.SINGLE(";continue;}if(a.v==="{")o++;else if(a.v==="}")o--;if(a.v==="["||a.v==="]")continue;e+=a.v===";"&&!o?",":a.v;}
else return null;while(l[c]){e+=")";l[c]--;}}
return e;}
function z(a){var b='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';a["xl/metadata.xml"]=b+'<metadata xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:xda="http://schemas.microsoft.com/office/spreadsheetml/2017/dynamicarray"><metadataTypes count="1"><metadataType name="XLDAPR" minSupportedVersion="120000" copy="1" pasteAll="1" pasteValues="1" merge="1" splitFirst="1" rowColShift="1" clearFormats="1" clearComments="1" assign="1" coerce="1" cellMeta="1"/></metadataTypes><futureMetadata name="XLDAPR" count="1"><bk><extLst><ext uri="{bdbb8cdc-fa1e-496e-a857-3c3f30c029c3}"><xda:dynamicArrayProperties fDynamic="1" fCollapsed="0"/></ext></extLst></bk></futureMetadata><cellMetadata count="1"><bk><rc t="1" v="0"/></bk></cellMetadata></metadata>';a["[Content_Types].xml"]=a["[Content_Types].xml"].replace("</Types>",'<Override PartName="/xl/metadata.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml"/></Types>');a["xl/_rels/workbook.xml.rels"]=a["xl/_rels/workbook.xml.rels"].replace("</Relationships>",'<Relationship Id="rIdM" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sheetMetadata" Target="metadata.xml"/></Relationships>');return a;}
var a=c.PORTAL.formula;a.cards=b.cards;a.parts=b.parts;a.write=b.write;a.told=b.told;a.short=b.short;a.words=b.words;a.sentence=b.sentence;a.form=b.form;a.farFig=b.farFig;a.term=b.term;a.shown=b.shown;a.refs=b.refs;a.rise=b.rise;a.insert=b.insert;a.nameOf=b.nameOf;a.isAll=b.isAll;a.hold=b.hold;a.out=o(F);a.fileMeta=z;a.dayed=o(C);a.asked=b.asked;a.heading=b.heading;a.column=b.column;a.letter=b.letter;a.fixed=b.fixed;a.full=b.full;a.isFar=b.isFar;a.others=b.others;a.namesAt=b.namesAt;a.farAt=b.farAt;a.farPast=b.farPast;a.farListed=b.farListed;a.whyAway=b.whyAway;a.lit=b.lit;a.box=b.box;a.whyKept=b.whyKept;a.why=b.why;a.about=b.about;a.example=b.example;})();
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
function cardHeadings(ask) {
var H = ask.place, FC = ask.hand, fcCard = ask.card, say = ask.say, big = ask.big;
function fcAsks(q) {
return q.k !== "pick" && q.k !== "num";
}
function fsWhole(c) {
return !!H.sheet && !!c && (!!H.room || c.parts.some(function(q) {
return /^(col|mine|run)$/.test(q.k);
}));
}
function fsHas(c, i) {
var q = c.parts[i];
return !!H.sheet && (fsWhole(c) || !!q.row && fcAsks(q));
}
function fsAt() {
var cur = H.cur();
if (!cur || !H.sheet) return null;
var s = H.sheet(), T = ask.cells().tables(s, !!H.head), O2;
var far = function(t2) {
return cur.c < t2.c0 ? 1e5 + t2.c0 - cur.c : Math.max(0, cur.c - t2.c1 - 1);
}, near = function(l) {
return l.slice().sort(function(a, b) {
return far(a) - far(b);
})[0] || null;
};
var on = near(T.filter(function(t2) {
return cur.r >= t2.a && cur.r <= t2.b;
})), up = near(T.filter(function(t2) {
return t2.r === cur.r;
})), t = on || up || near(T), F = ask.formula();
F.refs(cur.text).some(function(x) {
var b = x.box, o = b.r0 === cur.r && b.r1 === cur.r && b.c0 === b.c1 && T.filter(function(y) {
return cur.r >= y.a && cur.r <= y.b && b.c0 >= y.c0 && b.c0 <= y.c1;
})[0];
if (o) t = on = o;
return !!o;
});
O2 = F.others(s.own, t && t.heads);
if (O2.length) T = T.concat(O2);
return { s, T, own: t, rows: !!on, r: on || !t || /^=./.test(cur.text) ? cur.r : t.a, c: cur.c, at: cur };
}
function fsName(t, c) {
return t.heads && t.heads[c - t.c0] || say("Column") + " " + ask.formula().colAZ(c);
}
function fsHeadName(t, c) {
return fsName(t, c) + (t.far ? " \xB7 " + t.name : "");
}
function fsHead(A, i) {
var v = FC.vals[i];
return v && A ? ask.formula().heading(v, A.T, A.r) : null;
}
function fsFig(t, c) {
if (t.far) return t.figs[c - t.c0];
var n = 0, r, x;
for (r = t.a; r <= t.b && n < 20; r++) {
x = H.shows(r, c);
if (!x) continue;
if (!ask.cells().tnum(x)) return false;
n++;
}
return n > 0;
}
function fsLike(t) {
return ask.header(t);
}
function fsBox(q, b) {
var F = ask.formula(), A = fsAt(), one = b.r0 === b.r1 && b.c0 === b.c1, a = F.addr(b.r0, b.c0), z = F.addr(b.r1, b.c1), inT = A.T.filter(function(t) {
return !t.far && b.c0 >= t.c0 && b.c0 <= t.c1 && b.r0 >= t.r && b.r0 <= t.b;
})[0];
if (b.all) {
var T1 = A.T.filter(function(t) {
return !t.far && b.c0 >= t.c0 && b.c0 <= t.c1 && A.r >= t.r && A.r <= t.b;
})[0] || A.own, v = F.letter(q.k, b.all, b.c0, A.r, T1 ? T1.a : Math.min(1, A.r));
if (v !== void 0) return v;
}
if (b.all) return q.k === "col" ? F.fixed(F.nameOf(b)) : F.nameOf(b);
if (q.k === "col") return one && inT ? F.column(inT, b.c0, "col") : F.fixed(a + ":" + z);
if (q.k === "cells") return one && inT ? F.column(inT, b.c0, "col") : one ? a : a + ":" + z;
if (q.k === "cell") return inT && inT === A.own ? F.column(inT, b.c0, "mine", A.r) : a;
if (q.k === "run") return F.column({ a: !one || !inT ? b.r0 : inT.a, b: 0 }, b.c0, "run", A.r);
return inT && inT === A.own ? F.column(inT, b.c0, "mine", A.r) : F.fixed(a);
}
function fsGive(i) {
var F = ask.formula(), c = fcCard(), v = FC.vals, A = fsAt(), x = fsHead(A, i), best = null, O = A && A.own;
if (c.parts[i].k === "else") FC.said = true;
if (!x) return;
var T = A.T[x.tab];
c.parts.forEach(function(q, j) {
if (q.from === i && !x.part) v[j] = F.column(T, x.c, q.k, A.r);
if (q.of !== i || !v[j]) return;
var y = fsHead(A, j);
if (q.k === "col" && y && y.tab !== x.tab) {
v[j] = "";
c.parts.forEach(function(p, k) {
if (p.of === j && /^"/.test(v[k])) v[k] = "";
});
}
if (q.k === "val" && c.parts[i].k === "col" && /^"/.test(v[j])) v[j] = "";
});
if (c.k === "find" && !i && !FC.said) v[3] = fsFig(T, x.c) ? '""' : F.lit(say(c.parts[3].list[0]));
if (c.k !== "find" || !O || i > 1) return;
var from = i ? [x.c] : T.heads ? T.heads.map(function(t, k) {
return T.c0 + k;
}).filter(function(k) {
return k !== x.c;
}).sort(function(a, b) {
return Math.abs(a - x.c) - Math.abs(b - x.c);
}) : [];
if (!v[i ? 2 : 1]) from.forEach(function(a) {
if (!best && O.heads) O.heads.forEach(function(t, k) {
var b = O.c0 + k;
if (!best && b !== A.c && fsLike(t) && fsLike(t) === fsLike(fsName(T, a)) && !(O === T && a === b)) best = [a, b];
});
});
if (best) {
v[1] = F.column(T, best[0], "col");
v[2] = F.column(O, best[1], "mine", A.r);
}
}
function fsLines(i) {
var F = ask.formula(), c = fcCard(), q = c.parts[i], A = fsAt(), l = [], O = A && A.own, of = q.of == null ? null : fsHead(A, q.of), op = c.parts[i - 1], k;
var mine = function(only) {
if (O) {
for (k = O.c0; k <= O.c1; k++) if ((only == null || k === only) && (k !== A.c || O.heads && O.heads[k - O.c0])) l.push({ v: F.column(O, k, "mine", A.r), t: fsName(O, k), own: 1, mine: 1, s: F.colAZ(k) });
}
};
if (q.k === "pick") return q.list.map(function(o) {
return { v: o[0], t: o[1] };
});
if (q.k === "num") return [1, 2, 3, 4, 5, 6, 8, 10].map(function(n) {
return { v: n, t: String(n), own: 1 };
});
if (q.k === "else") return [{ v: F.lit(say(q.list[0])), t: q.list[0] }, { v: '""', t: "an empty cell" }];
if (/^(col|run|cells)$/.test(q.k)) {
var rest = false;
A.T.slice().sort(function(a, b) {
return (a.far ? a.near ? 1 : 2 : 0) - (b.far ? b.near ? 1 : 2 : 0);
}).forEach(function(t2) {
var n = A.T.indexOf(t2);
if (of && of.tab !== n || q.k === "run" && t2 !== O) return;
if (t2.far) {
var off = !t2.near && !of && !FC.every;
if (off && !rest) {
rest = true;
l.push({ every: 1 });
}
if (t2.loop) {
l.push({ loop: 1, t: t2.name, own: 1, off });
return;
}
if (!of) l.push({ head: t2.name, own: 1, off });
for (k = 0; k <= t2.c1; k++) l.push({ v: F.column(t2, k, "col"), t: t2.heads[k], own: 1, src: of ? "" : t2.name, off });
return;
}
if (A.T.length > 1 && !of && q.k === "col") l.push({ head: t2 === O ? "This table" : "Another list, at " + F.addr(Math.max(0, t2.r), t2.c0) });
for (k = t2.c0; k <= t2.c1; k++) l.push({ v: F.column(t2, k, q.k === "cells" ? "col" : q.k, A.r), t: fsName(t2, k), own: 1, s: F.colAZ(k) });
});
return l;
}
if (of && q.k === "val" && op.k === "pick" && /^(=|<>)$/.test(FC.vals[i - 1])) {
var t = A.T[of.tab];
if (t === O) mine(of.c);
else if (O && O.heads) O.heads.forEach(function(x, n) {
if (fsLike(x) && fsLike(x) === fsLike(fsName(t, of.c))) mine(O.c0 + n);
});
(t.far ? F.farListed(t.far, t.keys[of.c]) : ask.cells().listed(A.s, of.c, t.a, t.b)).forEach(function(x) {
l.push(x[0] === "" ? { v: '""', t: "an empty cell", s: big(x[1]) } : { v: F.lit(x[0]), t: x[0], own: 1, s: big(x[1]) });
});
} else mine();
return l;
}
return { whole: fsWhole, has: fsHas, at: fsAt, name: fsName, headName: fsHeadName, head: fsHead, figures: fsFig, like: fsLike, box: fsBox, give: fsGive, lines: fsLines };
}
var names = { cutFcardHeadingsValuesPart: { cardHeadings } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/fcard-headings-values-part.ts", "carried": ["cutFcardHeadingsValuesPart"], "dropped": [], "where": [] });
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
function cardFirstRows(ask) {
var H = ask.place, FC = ask.hand, fcCard = ask.card, fcText = ask.text, fnV = ask.typing, form = ask.form, fcBox = ask.box, say = ask.say, big = ask.big;
var fsWhole = ask.headings.whole, fsAt = ask.headings.at, fsHead = ask.headings.head, fsName = ask.headings.name, fsLike = ask.headings.like;
function fsPrev() {
var V = fnV(), c = V ? { k: "", parts: [] } : fcCard(), A = c && !(V && V.short) && (H.sheet && V || fsWhole(c) || c.k === "if") ? fsAt() : null, F = ask.formula(), X = ask.cells(), t = A && (V ? F.home(V.shut) : fcText()), T = A && A.own, k;
if (!t) return null;
k = [t, A.at.r, A.c].join();
var fs = V ? [] : FC.vals.map(F.farAt);
if (FC.prev && FC.prev.s === A.s && FC.prev.k === k && FC.prev.fs.every(function(x2, i) {
return x2 === fs[i];
})) return FC.prev;
var o = FC.prev = { s: A.s, k, fs, away: fs.filter(function(x2) {
return typeof x2 === "string";
})[0] || "", A, rows: [], fills: false, same: F.shift(t, 1, 0) === t || c.parts.some(function(q) {
return q.k === "cells";
}), whole: "", cell: "", over: false }, at0 = T ? fsFirst(A) : 0, from = T ? F.shift(V ? t : F.write({ k: c.k, vals: FC.vals.map(function(v, i) {
return c.parts[i].k === "col" && v ? F.fixed(v) : v;
}) }), at0 - A.r, 0) : t, R = F.refs(t).map(function(x2) {
return x2.box;
}), r, key = c.k === "find" ? fsHead(A, 2) : null, by;
var SELF = "This formula reads the column it would stand in. Choose a cell in an empty column first.";
o.text = from;
o.r0 = at0;
if (F.wide(t)) {
r = X.trial(A.s, t, A.at.r, A.c);
r = r.box || r.no && r.no.size;
if (r && r[0] > 1) o.same = o.fills = true;
}
if (R.some(function(b) {
return A.c >= b.c0 && A.c <= b.c1 && A.at.r >= b.r0 && A.at.r <= b.r1;
})) o.cell = SELF;
else if (T && A.at.r === T.r) o.cell = H.room ? "This is the row of the headings: fill the whole column, or press a cell under it." : "This is the row of the headings: The whole column puts it in every row under it.";
else if (!A.rows && !o.same && A.r !== A.at.r) o.cell = "This cell stands beside no row under the headings.";
if (T && R.some(function(b) {
return A.c >= b.c0 && A.c <= b.c1 && T.a <= b.r1 && T.b >= b.r0;
})) o.whole = SELF;
if (!T) return o;
if (!o.whole) {
o.over = !/^=/.test(X.raw(A.s, T.a, A.c)) && X.letters(A.s, A.c, T.a, T.b) > 0;
}
if (o.same || o.whole || o.away) return o;
if (r = fsRises(A, t, at0)) {
o.whole = r;
return o;
}
by = key && key.mine ? key.c : T.c0 === A.c ? Math.min(T.c1, T.c0 + 1) : T.c0;
for (r = at0; r >= 0 && r <= T.b && o.rows.length < 3; r = fsNext(A, r + 1)) {
var x = X.trial(A.s, F.shift(from, r - at0, 0), r, A.c, X.cell(A.s, r, A.c).nf || (V ? null : form(from)));
o.rows.push({ r, name: String(X.shows(A.s, r, by)), t: String(x.t), e: x.v && x.v.e ? x.v : "" });
}
if (key && key.mine && fs[1]) o.look = [{ c: key.c, r0: T.a, r1: T.b }, { far: { s: A.T[fsHead(A, 1).tab].far, c: A.T[fsHead(A, 1).tab].keys[fsHead(A, 1).c] }, n: fs[1].vals.length }];
else if (key && key.mine && fcBox(FC.vals[1])) o.look = [{ c: key.c, r0: T.a, r1: T.b }, fcBox(FC.vals[1])];
return o;
}
function fsRuns(A) {
var X = ask.cells();
return H.room && X.runs && !(X.takes && X.takes(A.s, A.c)) ? X.runs(A.s) : null;
}
function fsNext(A, r) {
var K = fsRuns(A);
return K ? K.next(r) : r;
}
function fsFirst(A) {
var r = fsNext(A, A.own.a);
return r < 0 || r > A.own.b ? A.own.a : r;
}
function fsRises(A, t, r0) {
var F = ask.formula(), X = ask.cells(), T = A.own, bare = fsBare(A), title = bare ? fsTitle(A) : "", words = function(r, c) {
return bare && r === T.r && c === A.c ? title : c < X.cols(A.s) ? X.shows(A.s, r, c) : "";
}, q = F.rise(t, A.r, r0, T.b, T.a, { own: A.s.own, words, next: function(r) {
return fsNext(A, r);
}, figure: function(w) {
return !!X.tnum(w) || F.day(w) || /^\s*(TRUE|FALSE)\s*$/i.test(w);
}, ask: function(x, r, cells) {
return X.trial(A.s, x, r, A.c, null, cells);
} });
return !q ? "" : (q.at || q.far ? "In row " + (q.r + 1) + " this formula would read " + (q.far || F.addr(q.at[0], q.at[1])) + ", over the first row of the data." : "In row " + (q.r + 1) + " this formula would name a cell over the sheet.") + " Hold that cell with $, or fill down from here.";
}
function fsFound() {
var o = fsPrev(), J;
if (!o || !o.look || !o.look[1].far && o.look[1].c0 !== o.look[1].c1) return "";
J = FC.job;
if (!J || J.of !== o) {
J = FC.job = { of: o, w: ask.cells().found(o.s, o.look[0], o.look[1].far ? o.look[1] : { c: o.look[1].c0, r0: o.look[1].r0, r1: o.look[1].r1 }), sum: null };
if (J.w.more((o.look[1].far ? o.look[1].n : o.look[1].r1 - o.look[1].r0) < 2e4 ? 2e4 : 0)) J.sum = J.w.sum();
else (function run() {
ask.later(function() {
if (FC.job !== J) return;
if (!J.w.more(2e4)) {
run();
return;
}
J.sum = J.w.sum();
ask.again();
});
})();
}
if (!J.sum) return "Counting\u2026";
var y = J.sum.yes, n = J.sum.no, rows = function(k) {
return k === 1 ? "1 row" : big(k) + " rows";
};
return !n ? "Found for every row." : !y ? "Found for no row." : "Found for " + rows(y) + ", not for " + big(n) + ".";
}
function fsTitle(A) {
var k = FC.card, at = function(i) {
var y = fsHead(A, i);
return y ? fsName(A.T[y.tab], y.c) : "";
}, a = at(0), of = function(w) {
return say(w) + " " + a;
}, had = (A.own.heads || []).map(fsLike), t, n = 1;
t = k === "find" ? a : k === "sumif" ? of("Total of") : k === "avgif" ? of("Average of") : k === "maxif" ? of("Largest of") : k === "minif" ? of("Smallest of") : k === "work" ? say("Working days") : k === "countif" ? say("Number of rows") : k === "share" ? of("Share of") : k === "grow" ? of("Growth of") : k === "run" ? of("Running total of") : k === "rank" ? of("Rank by") : k === "math" ? a + " " + told1(1) + " " + (at(2) || ask.formula().shown(FC.vals[2])) : k === "join" ? a + ", " + at(2) : k === "round" ? of("Rounded") : k === "days" ? say("Days") : k === "month" ? say("Month") : k === "part" ? at(2) : k === "look" ? a : "";
t = String(t).trim() || say("Result");
a = t;
while (had.indexOf(fsLike(t)) >= 0) t = a + " " + ++n;
return t;
}
function fsBare(A) {
return A.own.r >= 0 && !String(ask.cells().raw(A.s, A.own.r, A.c)).trim();
}
function told1(i) {
return fcCard().parts[i].list.filter(function(o) {
return o[0] === FC.vals[i];
})[0][2];
}
return { prev: fsPrev, runs: fsRuns, found: fsFound, title: fsTitle, bare: fsBare };
}
var names = { cutFcardFirstRowsTried: { cardFirstRows } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/fcard-first-rows-tried.ts", "carried": ["cutFcardFirstRowsTried"], "dropped": [], "where": [] });
})();
PORTAL.fcard=function(b){"use strict";var _={find:["Look up\u2060",["M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z","M15.5 15.5L20 20"]],sumif:["Add up where",["M17 5H7l6 7-6 7h10"]],countif:["Count where",["M9 4L7 20","M17 4l-2 16","M4 9h16","M4 15h16"]],avgif:["Average where",["M4 12h16","M8 6v3","M16 15v3"]],maxif:["Largest where",["M12 20V7","M7 12l5-5 5 5","M5 4h14"]],minif:["Smallest where",["M12 4v13","M7 12l5 5 5-5","M5 20h14"]],share:["Share",["M12 4a8 8 0 1 0 8 8h-8z","M15 4.6A8 8 0 0 1 19.4 9H15z"]],grow:["Growth",["M4 17l5-5 4 3 7-8","M15 7h5v5"]],run:["Running total",["M5 20v-4","M10 20v-7","M15 20V9","M20 20V5"]],rank:["Rank",["M4 20v-6h5v6","M9 20V8h6v12","M15 20v-4h5v4"]],sum:["Add up",["M17 5H7l6 7-6 7h10"]],avg:["Average",["M4 12h16","M8 6v3","M16 15v3"]],count:["Count",["M9 4L7 20","M17 4l-2 16","M4 9h16","M4 15h16"]],min:["Smallest",["M12 4v13","M7 12l5 5 5-5","M5 20h14"]],max:["Largest",["M12 20V7","M7 12l5-5 5 5","M5 4h14"]],round:["Round","1.0"],if:["If \u2026 then",["M6 4v6a4 4 0 0 0 4 4h8","M14 10l4 4-4 4","M6 14v6"]],join:["Join words",["M4 8h6v8H4z","M14 8h6v8h-6z","M10 12h4"]],part:["A part",["M4 7h16v10H4z","M10 7v10"]],today:["Today",["M5 6h14v14H5z","M5 10h14","M9 3v4","M15 3v4","M12 14.5h.01"]],days:["Days between",["M4 6v12","M20 6v12","M8 12h8","M10 10l-2 2 2 2","M14 10l2 2-2 2"]],work:["Working days",["M5 6h14v14H5z","M5 10h14","M9 3v4","M15 3v4","M9 15l2 2 4-4"]],month:["Month of",["M5 6h14v14H5z","M5 10h14","M9 3v4","M15 3v4"]],math:["Multiply",["M7 7l10 10","M17 7L7 17"]],look:["Another cell",["M4 5h16v14H4z","M4 12h16","M12 5v14"]]},F=["M9 20c2 0 2.5-1.5 3-4l1.5-8c.5-2.5 1-4 3-4","M8 11h7"];var au={">":["More than",">"],"<":["Less than","<"],"=":["Equal to","="],">=":["At least","\u2265"],"<=":["At most","\u2264"],"<>":["Is not","\u2260"]," ":["Space","\u2423"],"":["Nothing","AB"],", ":["Comma",","]," - ":["Hyphen","\u2013"],"0":["No decimal","0"],"1":["1 decimal","0.0"],"2":["2 decimals","0.00"],LEFT:["Start",["M4 5v14","M8 12h12","M12 8l-4 4 4 4"]],RIGHT:["End",["M20 5v14","M4 12h12","M12 8l4 4-4 4"]]};function $(a){return typeof a==="string"?function(){return c("span",{cls:"pn-gl",translate:"no",text:a});}:a;}
var a={card:"",vals:[],wait:-1,from:false,own:false,list:false,key:null,menu:null,q:"",prev:null,job:null,every:false,row:0,know:null},d=b.id,g=b.key+".",i=null,r=PORTAL.formula.cards.filter(function(a){return!a.room||b.room;});var P=b.on==="table"?{cells:"Click or drag in the table\u2026",cell:"Click a cell in the table\u2026",own:"This cell holds a formula typed by hand. Change it in the card Formula, or pick what the cell should show instead."}:{cells:"Click or drag in the sheet\u2026",cell:"Click a cell in the sheet\u2026",own:"This cell holds a formula typed by hand. Change it in the bar over the sheet, or pick what the cell should show instead."};var k=PORTAL.cutFcardHeadingsValuesPart.cardHeadings({place:b,hand:a,card:f,say:e,big:l,header:function(a){return PORTAL.sources.header(a);},formula:function(){var a=PORTAL.formula;return{refs:a.refs,others:a.others,colAZ:a.colAZ,heading:a.heading,addr:a.addr,nameOf:a.nameOf,fixed:a.fixed,letter:a.letter,column:a.column,lit:a.lit,farListed:a.farListed};},cells:function(){var a=PORTAL.cells;return{tables:a.tables,listed:a.listed,tnum:a.rules.tnum};}});var E=k.whole,D=k.has,x=k.at,aJ=k.name,aI=k.headName,z=k.head,aU=k.figures,aV=k.like,aE=k.box,aH=k.give,ap=k.lines;var B=PORTAL.cutFcardFirstRowsTried.cardFirstRows({place:b,hand:a,headings:k,card:f,typing:h,text:j,form:w,box:p,say:e,big:l,formula:function(){var a=PORTAL.formula;return{home:a.home,farAt:a.farAt,shift:a.shift,write:a.write,fixed:a.fixed,refs:a.refs,wide:a.wide,shown:a.shown,day:a.day,addr:a.addr,rise:a.rise};},cells:function(){var a=PORTAL.cells;return{trial:a.trial,raw:a.raw,letters:a.letters,cell:a.cell,shows:a.shows,cols:a.cols,tnum:a.rules.tnum,runs:a.runs,takes:a.takes,found:a.found};},later:function(a){setTimeout(a,0);},again:function(){b.paint(S(j()));}});var q=B.prev,aL=B.runs,ao=B.found,aM=B.title,aD=B.bare;function c(e,c,d){var b=document.createElement(e),a;for(a in c||{}){if(c[a]==null)continue;if(a==="text")b.textContent=c[a];else if(a==="cls")b.className=c[a];else b.setAttribute(a,c[a]);}
(d||[]).forEach(function(a){if(a)b.appendChild(a);});return b;}
function f(){return PORTAL.formula.cards.filter(function(b){return b.k===a.card;})[0]||null;}
function j(){return a.card?PORTAL.formula.write({k:a.card,vals:a.vals}):"";}
function I(){var a=b.follows?b.cur():null;return a?a.r+","+a.c+","+a.text:null;}
function T(){if(b.follows&&I()!==a.key)C();}
function C(){var d=b.cur();if(!d)return;t();a.every=false;if(a.wait>=0){a.wait=-1;b.ask(null);}
var e=d.text,c=PORTAL.formula.parts(e);if(c&&!r.some(function(a){return a.k===c.k;}))c=null;a.row=Z();a.card=c?c.k:"";a.vals=c?c.vals:[];a.from=a.said=!!c;a.own=!c&&/^=./.test(e);a.key=I();}
function Z(){var a=b.room&&x();return a?a.r:0;}
function ax(){var e=b.cur(),d=f(),g=PORTAL.formula,c;if(!e||!d||a.from||/^=./.test(e.text)){C();return;}
c=Z();a.vals=a.vals.map(function(b,e){return typeof b==="string"&&b&&d.parts[e].k!=="pick"?g.shift("="+b,c-a.row,0).slice(1):b;});a.row=c;}
function p(h){var e=PORTAL.formula,d=b.sheet&&b.sheet(),f=PORTAL.cells,g=e.box(h,d?f.rows(d):0,d?f.cols(d):0),c=g&&e.isAll(h)?x():null,a=c&&e.heading(h,c.T,c.r);return a&&a.all?{r0:c.T[a.tab].a,r1:c.T[a.tab].b,c0:a.c,c1:a.c}:g;}
function S(d){var a=b.sheet&&b.sheet(),c=PORTAL.cells;return PORTAL.formula.refs(d,a?c.rows(a):0,a?c.cols(a):0);}
function m(){a.key=I();var c=j();b.paint(c?S(c):null);}
function K(b,a){return PORTAL.formula.home(a.text)===b;}
function w(d){var a=b.sheet&&b.sheet(),c=PORTAL.cells;return f().nf||(a?PORTAL.formula.form(d,function(d,b){return d<c.rows(a)&&b<c.cols(a)?c.cell(a,d,b).nf:null;}):null);}
function ag(){var c=h(),d=c?c.shut:j(),e=b.cur();if(!d||!e||K(d,e))return;b.put(d,c?null:w(d));if(c)C();a.from=true;a.key=I();}
function ah(){if(a.from)ag();m();}
function U(c){var g=PORTAL.formula,d=f(),e=d&&d.parts[c];if(!e||(a.wait===c&&(a.menu||!D(d,c)))){t();a.wait=-1;b.ask(null);m();return;}
a.wait=c;if(E(d)){b.ask(e.k==="pick"?null:function(b){var a=aE(e,b);if(a!==null)N(c,a);});m();aq(c);return;}
b.ask(function(d){a.vals[c]=e.k==="cells"?g.nameOf(d):g.addr(d.r0,d.c0);t();a.wait=-1;b.ask(null);J();});m();if(D(d,c))aq(c);}
function J(){var c=f().parts,b=0;while(b<c.length&&!(ae(c[b])&&!a.vals[b]&&PORTAL.formula.asked(c[b],a.vals)))b++;if(b<c.length)U(b);else ah();}
function ae(a){return a.k!=="pick"&&a.k!=="num";}
function H(b){a.row=Z();a.card=b;a.from=a.said=false;a.own=false;a.vals=f().parts.map(function(a){return a.on?null:a.k==="else"?PORTAL.formula.lit(e(a.list[0])):a.k==="pick"?a.list[0][0]:a.k==="num"?3:"";});J();}
function R(){var c=h(),d=c?(c.short?"":PORTAL.formula.home(c.shut)):j();if(!d)return null;var a=b.would(d,c||!b.room?null:w(d));return a?{t:String(a.t),why:a.e?PORTAL.formula.why(a.e):"",e:a.e||"",box:a.box||null,rows:a.rows||null}:null;}
function u(){var a=b.cur(),c=a&&b.act&&b.sheet&&b.sheet();return c?PORTAL.cells.answer(c,a.r,a.c):null;}
function V(){var a=u();return!!a&&!!a.by;}
function L(a){return PORTAL.formula.addr(a[0],a[1]);}
function W(a){if(!a)return"";if(a.by)return"This cell belongs to the answer of "+L(a.by)+". Change the formula there.";if(a.old)return PORTAL.formula.why({e:"#VALUE!",q:["before"]});return a.box?"It fills "+L([a.box.r0,a.box.c0])+" to "+L([a.box.r1,a.box.c1])+".":"";}
function ai(){return V()||!n()||O();}
function aj(b,a){if(!a||!ai())return null;if(b==="go")return a.by||a.go?["Go to "+L(a.by||a.go),""]:null;if(b==="room")return a.room?["Add them",""]:null;if(b==="anew")return a.old?["Work it out anew",""]:null;return a.free&&a.free.n?["Empty what is in the way",a.free.n===1?"1 cell is emptied":a.free.n+" cells are emptied"]:null;}
function aA(e){var c=u(),a=b.cur(),d=c&&(c.by||c.go);if(!c||!a)return;if(e==="go"){if(d)b.go(d[0],d[1]);return;}
b.act(e==="free"?{k:"clear",box:c.free.box,what:"words"}:e==="room"?{k:"room"}:{k:"anew",box:{r0:a.r,r1:a.r,c0:a.c,c1:a.c}});}
var Q=["go","free","room","anew"];function aB(a){a.push({ctl:"custom",wide:true,key:g+"fills",when:function(){var a=u();return!!a&&!a.by&&!!W(a)&&ai();},make:function(e,b){var a=c("p",{cls:"ds-f-fl",id:d+"-fills",role:"status"});b(function(){var b=W(u());if(a._t!==b){a._t=b;a.textContent=b;}});return a;}});}
function ak(a){a.push({ctl:"custom",wide:true,key:g+"ways",when:function(){var a=u();return Q.some(function(b){return!!aj(b,a);});},make:function(f,e){var a=Q.map(function(b){var a=c("button",{type:"button",cls:"tb",id:d+"-way-"+b});a.addEventListener("click",function(){aA(b);});return a;}),b=c("div",{cls:"ds-f-go3 ds-f-ways"},a);e(function(){var b=u();Q.forEach(function(f,e){var c=aj(f,b),d=a[e];d.hidden=!c;if(c&&d._t!==c[0]){d._t=c[0];d.textContent=c[0];}d.title=c?c[1]:"";});});return b;}});}
function az(k,j){var d=a.vals[j],e=PORTAL.formula;if(a.wait===j)return k.k==="cells"?P.cells:P.cell;if(!d)return"Choose\u2026";var c=(e.isAll(d)?{}:e.refs("="+d)[0]||{}).box,g=[],i=0;if(!c||b.shows(c.r1,c.c1)==null)return e.shown(d);for(var h=c.r0;h<=c.r1;h++)for(var f=c.c0;f<=c.c1;f++){i++;if(g.length<3)g.push(b.shows(h,f));}
return d+" \u00b7 "+g.join(", ")+(i>3?"\u2026":"");}
function e(a){return b.say?b.say(a):a;}
function l(a){return a.toLocaleString("en-US");}
function Y(a){return c("span",{translate:"no",text:a});}
function N(d,c){var g=f();if(g.parts[d].k==="num"){c=Math.floor(+c);if(!(c>=1&&c<=999))return;}a.vals[d]=c;t();a.wait=-1;b.ask(null);g.parts.forEach(function(b,c){if(!b.on)return;if(!PORTAL.formula.asked(b,a.vals))a.vals[c]=null;else if(a.vals[c]==null)a.vals[c]=b.k==="pick"?b.list[0][0]:"";});aH(d);J();var e=a.wait<0&&M(d);if(e)e.focus({preventScroll:true});}
var at=200;function M(a){return document.querySelector("#"+d+"-say [data-i='"+a+"']");}
function t(){var b=a.menu;a.menu=null;if(b)b.shut();}
function aN(b){var a=c("span");if(b.mine){a.appendChild(c("span",{text:"this row\u2019s"}));a.appendChild(document.createTextNode(" "));}a.appendChild(c("span",{text:b.t,translate:b.own?"no":null}));return a;}
function aq(i){var o=f(),b=o.parts[i],m=ap(i),r=b.k!=="pick",h=PORTAL.formula,g=c("div",{cls:"ds-f-ls"}),p=b.k==="num"?"Or type how many":/^(col|run|cells)$/.test(b.k)?"Find, or click a cell":b.k==="else"?"Or words of your own":"Find, type or click a cell";var j=r?c("input",{type:"search",id:d+"-find-in",placeholder:e(p),"aria-label":e(b.name),autocomplete:"off",spellcheck:"false"}):null;function k(){var e=j?j.value.trim():"",f=y(e),l=0,o=false,n=h.box(h.term(e));g.textContent="";m.forEach(function(b){if(b.every){if(!f)g.appendChild(PORTAL.menu.row({id:d+"-every",t:"Every data source",key:true,stay:true,ic:["M6 9l6 6 6-6"],fn:function(){a.every=true;m=ap(i);k();}}));return;}
if(b.off&&!f)return;if(b.head){if(!f)g.appendChild(PORTAL.menu.row({head:b.head,own:b.own}));return;}
if(f&&y(b.t+" "+(b.src||"")).indexOf(f)<0)return;if(b.loop){g.appendChild(PORTAL.menu.row({t:Y(b.t),s:"It reads this data source",dim:true,title:"It reads this data source already, so this one cannot read it back.",stay:true,fn:function(){}}));l++;return;}if(++l>at){o=true;return;}
g.appendChild(PORTAL.menu.row({t:aN(b),s:b.src?(f?b.src:""):b.s,key:true,role:"menuitemradio",on:a.vals[i]===b.v,at:{"data-v":b.v},fn:function(){N(i,b.v);}}));});if(e&&(n||h.isFar(h.term(e))||!/^(col|run)$/.test(b.k))&&!(b.k==="num"&&!/^\d+$/.test(e))&&!(b.k==="cells"&&!n))g.appendChild(PORTAL.menu.row({id:d+"-use",t:c("span",{},[c("span",{text:"Use"}),document.createTextNode(" "),c("b",{translate:"no",text:e})]),fn:function(){N(i,b.k==="col"?h.fixed(h.term(e)):b.k==="else"?h.lit(e):b.k==="num"?+e:h.term(e));}}));else if(!l)g.appendChild(c("div",{cls:"muted ds-f-none",text:f?"No match.":"Type a figure, a date or words."}));if(o)g.appendChild(c("div",{cls:"muted ds-f-none",text:"Showing the first 200. Type to narrow."}));}
k();if(j)j.addEventListener("input",k);var n=M(i),q=window.matchMedia&&window.matchMedia("(pointer:coarse)").matches,l;if(!n)return;l=PORTAL.menu.open({by:n,at:function(){return M(i);},box:PORTAL.menu.box({cls:"ds-f-mn",id:d+"-mn",label:b.name},j?[j,g]:[g]),focus:j&&!q?"field":"",back:function(){return M(i);},shut:function(){if(a.menu===l)a.menu=null;}});a.menu=l;}
function aF(d,g,m){var e=f().parts[g],k=a.vals[g],h=x(),b=z(h,g),j=b&&h.T[b.tab];if(D(f(),g))d.className+=" ds-f-dn";if(!k&&e.k!=="pick"&&a.wait!==g)d.className+=" ds-f-ask";if(!k&&e.k!=="pick"){d.appendChild(c("span",{text:e.k==="val"?"a value\u2026":"a heading\u2026"}));return true;}
var l=PORTAL.formula.words(e,k,m,b,b&&aI(j,b.c));if(!l)return false;var i=c("span");l.forEach(function(a,b){if(b)i.appendChild(document.createTextNode(" "));i.appendChild(a[1]?Y(a[0]):c("span",{text:a[0]}));});d.appendChild(i);if(b&&(b.mine||e.k!=="cell")&&b.part&&!(b.part[0]===j.a+1&&PORTAL.cells.letters(h.s,b.c,b.part[1],j.b)===0)){d.appendChild(document.createTextNode(" "));d.appendChild(c("small",{text:"rows "+b.part[0]+" to "+b.part[1]}));}
return true;}
function aG(){var a=q(),c=a&&a.A.own,j=h(),d,e,f,i,g;if(!c||a.whole)return;d=aL(a.A);e=d?d.many(a.r0,c.b):c.b-c.a+1;f=d?c.b-c.a+1-e:0;g=d?0:(PORTAL.cells.values(a.A.s).hr||[]).filter(function(a){return a>=c.a&&a<=c.b;}).length;i=aD(a.A);b.fill({r0:a.r0,r1:c.b,c0:a.A.c,c1:a.A.c},a.text,j?null:w(a.text),i?{r:c.r,t:aM(a.A)}:null);C();if(PORTAL.said)PORTAL.said.say((e===1?"1 row filled":l(e)+" rows filled")+(f?". Left out by the filter: "+l(f)+".":g?". Hidden among them: "+l(g)+".":""));m();}
function y(a){return String(a||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();}
function an(d){var b=y(a.q).split(/\s+/),c=y(d);return b.every(function(a){return c.indexOf(a)>=0;});}
function ar(){return{ctl:"custom",wide:true,key:g+"find",when:function(){return s();},make:function(k,j){var f=PORTAL.formula,h=c("input",{type:"search",cls:"pn-in ds-f-q",id:d+"-q",placeholder:e(b.room?"Say it in your words: total, how many, find":"What do you want? Or a function\u2019s name"),"aria-label":e("Find what the cell should show"),autocomplete:"off",spellcheck:"false"}),g=c("div",{cls:"ds-f-hits",id:d+"-hits"}),i="";h.addEventListener("input",function(){a.q=h.value;m();});h.addEventListener("keydown",function(a){if(!b.room||a.key!=="Escape"||h.value)a.stopPropagation();var c=g.querySelector("button");if(a.key==="Enter"&&c){a.preventDefault();c.click();}});j(function(){if(h.value!==a.q&&document.activeElement!==h)h.value=a.q;if(i===a.q)return;i=a.q;g.textContent="";if(!a.q.trim())return;var p=function(a){return[a.name,e(a.name),a.say,e(a.say),a.find,f.about(a.k),a.k,b.room?f.how.asks(a.k):""].join(" ");},o=function(a){return a+" "+f.about(a)+" "+e(f.about(a))+" "+f.how.asks(a);},l=b.room?f.how.find(a.q,function(a){return a.k?p(a):o(a.n);},f.how.groups.reduce(function(b,a){return b.concat(a[2].map(function(a){return r.filter(function(b){return b.k===a;})[0];}));},[]).concat(f.all.map(function(a){return{n:a};}))):null;(l?l.filter(function(a){return a.k;}):r.filter(function(a){return an(p(a));})).forEach(function(b){var a=c("button",{type:"button",cls:"pn-word","data-k":b.k},[c("span",{text:b.name})]);a.addEventListener("click",function(){H(b.k);});g.appendChild(a);});var n=l?l.filter(function(a){return a.n;}).map(function(a){return a.n;}):f.all.filter(function(a){return an(o(a));}),j=n.filter(function(b){return f.after.indexOf(b)>=0&&y(b)!==y(a.q);}),m=n.filter(function(a){return j.indexOf(a)<0;});if(!g.firstChild&&!m.length){m=j;j=[];}m.forEach(function(a){g.appendChild(al(a));});if(j.length){var k=am("and "+j.length+" more",null,d+"-rare",j);g.appendChild(k.t);g.appendChild(k.b);k.t.addEventListener("click",function(){k.open(k.b.hidden);});}
if(!g.firstChild)g.appendChild(c("small",{cls:"ds-cnote",text:b.room?"Nothing by that word yet. Try \u201ctotal\u201d, \u201chow many\u201d or \u201cfind\u201d.":"Nothing by that name. Try \u201cadd up\u201d, \u201clook up\u201d or \u201cshare\u201d."}));});return c("div",{cls:"ds-f-find"},[h,g]);}};}
function al(a){var d=c("button",{type:"button",cls:"ds-f-fn","data-fn":a},[c("b",{translate:"no",text:a}),c("span",{text:PORTAL.formula.about(a)}),c("code",{translate:"no",text:PORTAL.formula.example(a)})]);d.addEventListener("click",function(){b.type("="+a+"(");});return d;}
function aK(e,a){e.push({ctl:"custom",wide:true,key:g+"eg",when:function(){var b=a()&&q();return!!b&&(!!b.rows.length||!!(b.whole||b.cell||b.over||b.away));},make:function(k,j){var f=c("div",{cls:"td-eg",id:d+"-eg"}),g=c("p",{cls:"ds-f-found",id:d+"-found",role:"status"}),e=c("small",{cls:"ds-cnote ds-f-warn",id:d+"-warn"}),i=null;j(function(){var d=a()?q():null,j=d&&!h()?ao():"";g.textContent=j;g.hidden=!j;if(d===i)return;i=d;f.textContent="";e.textContent="";if(!d)return;if(d.rows.length)f.appendChild(c("small",{cls:"ds-cnote",text:d.rows.length===1?"The first row":"The first rows"}));d.rows.forEach(function(a){var b=a.e?PORTAL.formula.why(a.e):"";f.appendChild(c("div",{cls:"td-x","data-r":String(a.r)},[c("span",{cls:"td-pair"},[c("small",{translate:"no",text:String(a.r+1)}),c("span",{cls:"td-was",translate:"no",text:a.name}),c("span",{cls:"td-to","aria-hidden":"true",text:"\u2192"}),a.t===""?c("em",{cls:"td-new",text:"an empty cell"}):c("b",{cls:"td-new",translate:"no",text:a.t})]),b?c("small",{text:b}):null]));});e.textContent=(d.away&&PORTAL.formula.whyAway(d.away))||d.whole||d.cell||(d.over&&!(b.room&&(d.same||O()))?(b.room?"What stands in this column now is replaced when you fill it.":"What stands in this column now is replaced by The whole column."):"");e.hidden=!e.textContent;});return c("div",{cls:"td-will"},[g,f,e]);}});e.push({ctl:"custom",wide:true,key:g+"put",when:a,make:function(k,i){var a=c("button",{type:"button",cls:"tb",id:d+"-put"},[c("span")].concat(b.room?[document.createTextNode(" "),c("span",{translate:"no"})]:[])),e=c("button",{type:"button",cls:"tb pz-go",id:d+"-col"},[c("span",{text:b.room?"Fill the whole column":"The whole column"})]);var g=b.room?c("button",{type:"button",cls:"tb ds-f-again",id:d+"-else-other"},[c("span",{text:"Start again"})]):null;if(g)g.addEventListener("click",v);a.addEventListener("click",function(){ag();m();});e.addEventListener("click",aG);i(function(){var i=h(),g=i?(i.short?"":i.shut):j(),l=b.cur(),k=i?null:f(),d=!!b.fill&&(i?!!g&&PORTAL.formula.shift(g,1,0)!==g:!!k&&(E(k)||k.k==="if")&&!(b.room&&(!k.parts.length||k.parts[0].k==="cells"))),c=d||b.room?q():null,m=!!c&&!c.same&&!!c.A.own,r=b.room?(m?"Only in":"Put it in"):d?"This cell":"Put it in the cell";if(b.room)a.lastChild.textContent=l?PORTAL.formula.addr(l.r,l.c):"";if(a.firstChild.textContent!==r)a.firstChild.textContent=r;var o=PORTAL.formula,n=m&&c.A.own,s=!!n&&!c.whole&&[n.a,n.b].every(function(a){return o.home(PORTAL.cells.raw(c.A.s,a,c.A.c))===o.shift(c.text,a-n.a,0);});if(c&&c.fills)d=false;a.disabled=!g||!l||K(g,l)||!!(c&&(c.cell||c.away));e.hidden=!d;a.hidden=d&&!!b.column&&b.column();e.disabled=!c||!c.A.own||!!c.whole||!!c.away||(!!b.room&&s);var p=d&&!!c&&!c.whole&&!c.over&&c.rows.length>0;if(b.room){e.classList.toggle("pz-go",m&&!c.whole&&!c.over);a.classList.toggle("pz-go",!!g&&!a.disabled&&(!m||!!(c.whole||c.over)));e.style.order=m?"-1":"";return;}e.classList.toggle("pz-go",p);a.classList.toggle("pz-go",d&&!!c&&!p&&!c.cell);});return c("div",{cls:"ds-f-go"+(b.room?" ds-f-go3":"")},[a,e,g]);}});}
function s(){return!a.card&&!h();}
function n(){return!s();}
function v(){t();if(b.drop)b.drop();if(a.wait>=0){a.wait=-1;b.ask(null);}a.card="";a.q="";a.vals=[];a.from=false;a.own=false;m();}
function af(){var a=h(),b=a?null:f();return a?(a.I?a.I.n:"Formula"):b?b.name:"";}
function O(){var a=h(),d=a?a.shut:j(),c=b.cur();return!!d&&!!c&&K(PORTAL.formula.home(d),c);}
function h(){if(!b.room)return null;var d=b.typed(),f=b.cur(),g=PORTAL.formula,e="",c,h,i;if(d&&/^=./.test(d.text)&&f&&d.text!==f.text)e=d.text;else if(!a.card&&a.own&&f)e=f.text;if(!e)return null;c=g.how.inside(e,d?d.caret:null);h=c?c.open:0;i=c?c.quote:"";if(c&&(g.all.indexOf(c.n)<0||(!d&&!c.whole)))c=null;return{text:e,typed:!!d,I:c,shut:(h&&!i?e.replace(/[,;\s]+$/,""):e)+i+new Array(h+1).join(")"),short:!!c&&c.args.filter(function(a){return a.t;}).length<g.how.parts(c.n).filter(function(a){return!a.opt;}).length};}
function aC(h,a){var f=PORTAL.formula,d=f.how.parts(a.I.n),g=Math.max(d.length,a.I.args.length);h.appendChild(c("b",{cls:"ds-f-v",translate:"no",text:a.I.n}));for(var e=0;e<g;e++)(function(i){var j=f.how.part(a.I.n,i,g)||d[d.length-1],e=a.I.args[i];if(!j)return;var k=c("button",{type:"button",cls:"ds-f-chip"+(e&&e.t?"":" ds-f-ask")+(a.typed&&a.I.i===i?" on":""),"data-i":String(i),title:j.takes},[e&&e.t?Y(e.t):c("span",{text:j.name})]);k.addEventListener("click",function(){var d=a.text,c=a.I.args,f=c.length?c[c.length-1].b:d.length,h=i-c.length,g=new Array(Math.max(0,h+(c.length?1:0))+1).join(",");if(e)b.type(d,e.a+(/^\s*/.exec(d.slice(e.a,e.b))[0].length),e.b);else b.type(d.slice(0,f)+g+d.slice(f),f+g.length,f+g.length);});h.appendChild(document.createTextNode(" "));h.appendChild(k);})(e);}
function X(f){var d=b.sheet(),c=b.cur(),e=f+"|"+c.r+","+c.c;if(!a.know||a.know.s!==d)a.know={s:d,m:{}};return a.know.m[e]||(a.know.m[e]=PORTAL.cells.trial(d,f,c.r,c.c));}
function A(b){var a=X(b).v;return typeof a==="number"?a:null;}
function o(){var c=f(),b=c&&c.more?c.more-4:-1;return b<0?null:{i:b,v:a.vals.slice(b,b+8)};}
function G(a){return PORTAL.formula.write({k:"countif",vals:a});}
function ac(){var a=o(),c=PORTAL.formula,d=a&&G(a.v),b=d&&p(a.v[0]);if(!b)return null;return{b:b,t:d,one:function(d){return G(a.v.map(function(e,f){var a=f%4?null:p(e);return a?c.fixed(c.addr(a.r0+d-b.r0,a.c0)+":"+c.addr(a.r0+d-b.r0,a.c0)):e;}));}};}
function aS(a,b){return!!A(a.one(b));}
function aP(){var i=PORTAL.formula,m=f(),c=a.vals,g=x(),h=q(),n=g.own,d=ac(),u=b.cur(),r=!!h&&!h.same&&h.rows.length>0,s=r?h.rows[0].r:n&&!(h&&!h.same&&h.whole)?n.a:g.r;var k=!!j(),v=function(a){var d=m.parts[a],b,f;if(!i.asked(d,c)||(d.k==="else"&&c[a]===null))return null;if(c[a]==null||c[a]==="")return[{ask:1,t:"\u2026"}];if(d.k==="pick")return[{t:e(d.list.filter(function(b){return b[0]===c[a];})[0][1]),b:1}];if(c[a]==='""')return[{t:e("an empty cell"),b:1}];if(d.k==="num")return[{v:String(c[a])}];b=z(g,a);f=b&&g.T[b.tab];if(b&&(b.mine||d.k!=="cell"))return[{v:aJ(f,b.c)+(f.far?" \u00b7 "+f.name:"")}];b=i.isFar(c[a])&&i.farPast(c[a]);return[{v:b?b.head:i.shown(c[a]).replace(/\$/g,"")}];},w=function(a,h){var d=z(g,a),e=p(c[a]),f;if(h==null||c[a]==null||c[a]==="")return null;if(d&&g.T[d.tab].far)return null;f=d&&(d.mine||m.parts[a].k!=="cell")?b.shows(h,d.c):e?b.shows(e.r0,e.c0):i.shown(c[a]);return f==null?null:String(f)||"\u2026";},t=function(b){var a=r?(h.rows[b]||{}).t:b?null:(R()||{}).t;return a==null?null:[{v:a===""?"\u2026":String(a),ans:1}];};return{say:e,of:function(x){var q=/^([a-z]+)(\d)([+,]?)$/.exec(x),D=q?+q[2]:0,f=[],j,y,C,a;if(/^\d$/.test(x))return v(+x);if(x==="at")return i.addr(u.r,u.c);if(x==="=")return k?t(0):null;if(x==="=b")return k?t(1):null;if(x==="when"){var E=o(),B;for(B=E.i;B<E.i+8;B++){a=v(B);if(!a)continue;if(f.length)f.push({t:" "+(B===E.i+4?e("and where")+" ":m.parts[B].join&&B%4!==E.i%4?e(m.parts[B].join)+" ":"")});f=f.concat(a);if(a[0].ask)break;}return f;}
if(x==="yes"){y=k&&o()&&A(G(o().v));return typeof y==="number"?l(y):null;}
if(x==="all"){y=k&&o()&&o().v[0];a=y&&i.farAt(y);return!y?null:d?l(d.b.r1-d.b.r0+1):a&&a.vals?l(a.vals.length):null;}
if(x==="w"){if(!d)return null;for(j=d.b.r0;j<=d.b.r1&&j<d.b.r0+4;j++)f.push({v:b.shows(j,d.b.c0)+(o().i&&p(c[0])?" "+b.shows(p(c[0]).r0+j-d.b.r0,p(c[0]).c0):""),no:aS(d,j)?0:1});return d.b.r1>=j?f.concat({t:"\u2026"}):f;}
if(x==="src"){a=z(g,1);return[{t:a&&g.T[a.tab].far?g.T[a.tab].name:e("this list")}];}
if(x==="test"){a=k&&X(i.shift("=IF("+c[0]+c[1]+c[2]+",1,0)",s-g.r,0)).v;return typeof a==="number"?[{t:e(a?"yes":"no")}]:null;}
if(!q)return null;if(q[1]==="op")return[{t:m.parts[D].list.filter(function(a){return a[0]===c[D];})[0][2]}];if(q[1]==="a"||q[1]==="b")return w(D,j=q[1]!=="b"?s:r&&h.rows[1]?h.rows[1].r:s+1,n&&j>n.b?null:j);if(q[1]==="n"||q[1]==="s"){if(!c[D])return null;a=X("="+(q[1]==="n"?"COUNT(":"SUM(")+c[D]+")");return typeof a.v==="number"?(q[1]==="n"?l(a.v):a.t):null;}
if(q[1]==="l"){C=c[D]&&p(c[D]);if(!C||!k)return null;for(j=C.r0;j<=C.r1&&j<C.r0+50&&f.length<4;j++)if(PORTAL.cells.rules.tnum(String(b.shows(j,C.c0))))f.push({v:String(b.shows(j,C.c0))});y=f.length>3;f=f.slice(0,3);if(q[3]==="+")f=f.reduce(function(b,a,c){return b.concat(c?[{t:" + "},a]:a);},[]);return y?f.concat({t:q[3]==="+"?" + \u2026":"\u2026"}):f;}
return null;}};}
function aQ(p){var r=PORTAL.formula,t=r.how,i=f(),u=b.cur(),n,y,d,g,B,w,s,v,m,k=function(a,b){return e(t.kind(a)).replace("{n}",l(b||0)).replace("{at}",r.addr(u.r,u.c));},c=[];if(h()){if(p&&p.e)c.push(e(t.mend(p.e)));return c;}if(!i)return c;if(!j())return a.menu?c:[k("ask")];n=q();m=x();a.off=false;if(o()&&A(G(o().v))===0){a.off=true;c.push(k("norow"));}
({math:[0,2],share:[0],grow:[0],rank:[0],round:[0],sum:[0],avg:[0],min:[0],max:[0],sumif:[0],avgif:[0],maxif:[0],minif:[0],run:[0]}[i.k]||[]).forEach(function(b){if(c.length)return;d=z(m,b);v=i.parts[b].k==="mine"||i.parts[b].k==="val"||i.parts[b].k==="cell";g=v?(d&&!m.T[d.tab].far?r.column(m.T[d.tab],d.c,"col"):""):i.parts[b].k==="run"?(d?r.column(m.T[d.tab],d.c,"col"):""):a.vals[b];if(!g)return;w=A("=COUNT("+g+")");s=A("=COUNTIF("+g+",\"?*\")")-(/^\$?[A-Z]+:/.test(g)?A("=COUNTIF("+g.replace(/^\$?([A-Z]+):.*$/,"$11")+",\"?*\")"):0);if(w===null||!(s>0))return;if(!w){a.off=true;c.push(k("nofig"));return;}c.push(k((v?"row":"word")+(s===1?"1":"s"),s));});if(!c.length&&p&&p.e)c.push(e(t.mend(p.e)));if(/, not for /.test(n?ao():""))c.push(k("lost"));if(n&&(n.same||!n.A.own)&&!a.from&&u.text.trim())c.push(k("here"));return c;}
function ab(c){var a=/^-?\d+\.\d{3,}$/.test(c)?+c:NaN,b=Math.abs(a);return!isFinite(a)||!b?c:b>=1?String(+a.toFixed(2)):b>=0.0001?String(+a.toPrecision(4)):c;}
function aR(f){f.push({ctl:"custom",wide:true,key:g+"prev",when:function(){return n();},make:function(i,h){var b=c("b",{id:d+"-res",translate:"no"}),e=c("span",{id:d+"-of"}),f=c("small",{id:d+"-why"}),g=c("div",{cls:"ds-f-ans",id:d+"-prev",role:"status"},[b,e,f]);h(function(){if(s())return;var c=R(),d=q(),h=!!d&&!d.same&&!!d.A.own,g=h&&!d.A.rows;if(g&&d.rows.length)c={t:d.rows[0].t,why:d.rows[0].e?PORTAL.formula.why(d.rows[0].e):"",e:d.rows[0].e};b.textContent=c?(c.t===""?"\u2013":ab(c.t)):"\u2026";b.title=c&&ab(c.t)!==c.t?c.t:"";a.off=false;a.kinds=aQ(c);a.box=c&&c.box?c.box:null;a.rows=a.box&&c.rows;e.textContent=a.box?"the first of "+(a.box[0]===1?"1 row":a.box[0]+" rows")+" and "+(a.box[1]===1?"1 column":a.box[1]+" columns"):!h?"the answer":O()?"for this row":g?"for the first row; every row is shown in the sheet":"for this row; every row is shown in the sheet";e.hidden=!c;f.textContent=c&&!a.off?c.why:"";});return g;}});f.push({ctl:"custom",wide:true,key:g+"kind",when:function(){return n()||/^#[A-Z0-9/]+[!?]?$/.test(((b.cur()||{}).text)||"");},make:function(h,g){var f=c("div",{cls:"ds-f-kind",id:d+"-kind",role:"status",translate:"no"});g(function(){var g=PORTAL.formula,d=((b.cur()||{}).text)||"",h=n()?a.kinds||[]:g.why(d)?[d+": "+e(g.why(d))+" "+e(g.how.mend(d))]:[],i=h.join("|");if(f._k===i)return;f._k=i;f.textContent="";h.forEach(function(a){f.appendChild(c("p",{text:a}));});f.hidden=!h.length;});return f;}});ak(f);f.push({ctl:"custom",wide:true,key:g+"code",when:function(){return n();},make:function(f,e){var a=c("code",{translate:"no",id:d+"-code"}),b=c("p",{cls:"ds-f-code"},[c("span",{text:"Written as"}),document.createTextNode(" "),a]);e(function(){var d=h(),c=d?d.shut:j();a.textContent=c?PORTAL.formula.spoken(c):"";b.hidden=!c;});return b;}});}
function aa(b,a){return b.map(function(b){return b.ans?c("b",{cls:"ds-h-ans",text:b.v}):b.v!=null?c("b",{cls:b.no?"ds-h-no":null,text:b.v}):b.b?c("b",{text:b.t}):b.ask?c("i",{cls:"ds-h-ask",text:b.t}):a?c("span",{text:b.t}):document.createTextNode(b.t);});}
function aT(){var a=c("button",{type:"button",cls:"ds-h-t",id:d+"-how-t","aria-controls":d+"-how-b"},[c("span",{text:"How it works"}),ad(["M6 9l6 6 6-6"])]),e=c("div",{cls:"ds-h-b",id:d+"-how-b"});i=c("section",{cls:"ds-h",id:d+"-how","aria-labelledby":d+"-how-t"},[a,e]);i._b=e;i._t=a;a.addEventListener("click",function(){b.fold(!b.fold());as();});i.hidden=true;return i;}
function ad(c){var b="http://www.w3.org/2000/svg",a=document.createElementNS(b,"svg");a.setAttribute("viewBox","0 0 24 24");a.setAttribute("aria-hidden","true");c.forEach(function(d){var c=document.createElementNS(b,"path");c.setAttribute("d",d);a.appendChild(c);});return a;}
function as(){var l=PORTAL.formula,k=l.how,g=h(),n=b.fold(),f,j=[],m;i.hidden=s()||(!!g&&!g.I&&!k.used(g.text).length);i._t.setAttribute("aria-expanded",String(!n));i._b.hidden=n;if(i.hidden||n)return;if(g&&g.I)f={what:e(l.about(g.I.n)),steps:k.parts(g.I.n).map(function(a){return[{t:e(a.name)+". ",b:1},{t:e(a.takes)+(a.opt?" "+e("You may leave this out."):a.many?" "+e("You may give several."):"")}];}),pic:[],eg:l.example(g.I.n),tip:g.I.n&&k.parts(g.I.n).length?e("Press a part to fill it in: its cells can be pressed in the sheet."):""};else if(g)f={what:e("This formula uses:"),steps:[],pic:[],tip:"",uses:k.used(g.text)};else f=k.read(a.card,aP());m=JSON.stringify(f)+e("How it works");if(i._k===m)return;i._k=m;i._b.textContent="";j.push(c("p",{cls:"ds-h-what",translate:"no",text:f.what}));if(f.steps.length)j.push(c("ol",{cls:"ds-h-steps",translate:"no"},f.steps.map(function(a){return c("li",{},[c("span",{},aa(a))]);})));if(f.uses)j.push(c("ul",{cls:"ds-h-uses",translate:"no"},f.uses.map(function(a){return c("li",{},[c("b",{text:a}),c("span",{text:e(l.about(a))})]);})));if(f.pic.length)j.push(c("div",{},[c("small",{cls:"ds-h-l",text:"With your own numbers"}),c("p",{cls:"ds-h-pic",id:d+"-how-pic",translate:"no"},aa(f.pic,true))]));if(f.eg)j.push(c("div",{},[c("small",{cls:"ds-h-l",text:"An example"}),c("p",{cls:"ds-h-pic",translate:"no"},[c("code",{text:f.eg})])]));if(f.tip)j.push(c("p",{cls:"ds-h-tip"},[c("b",{text:"Good to know:"}),document.createTextNode(" "),c("span",{translate:"no",text:f.tip})]));j.forEach(function(a){i._b.appendChild(a);});}
function am(name,e,b,f){var d=c("button",{type:"button",cls:"ds-h-t",id:b+"-t","aria-expanded":"false","aria-controls":b},[c("span",{},[c("span",{text:name})].concat(e?c("small",{translate:"no",text:" "+e}):[])),ad(["M6 9l6 6 6-6"])]),a=c("div",{cls:"ds-f-in",id:b,role:"group","aria-labelledby":b+"-t"},f.map(al));a.hidden=true;return{t:d,b:a,open:function(b){a.hidden=!b;d.setAttribute("aria-expanded",String(b));}};}
function aO(){var d=h(),i=d?null:f(),n=PORTAL.formula,e=(d||i)&&x(),b,g,m,k,l=[],c;if(!e)return null;b=q();m=e.own;c=e.at;k=d?(d.short?"":n.home(d.shut)):j();if(d)l=n.refs(d.text).map(function(a){return a.box;});else a.vals.forEach(function(b,d){var a=b&&i.parts[d].k!=="pick"&&typeof b==="string"?z(e,d):null,c=b&&i.parts[d].k!=="pick"&&p(b);if(a&&!e.T[a.tab].far&&(a.mine||a.run))l.push({r0:e.T[a.tab].a,r1:e.T[a.tab].b,c0:a.c,c1:a.c});else if(c)l.push(c);});g=d?null:ac();var r=!b||b.same||!m,o=!k||!b||(r?b.cell:b.whole)||b.away||O();return{use:l,fills:!o&&a.box?{r0:c.r,r1:c.r+a.box[0]-1,c0:c.c,c1:c.c+a.box[1]-1,rows:a.rows}:null,skip:g?{r0:g.b.r0,r1:g.b.r1,text:g.one}:null,give:o?null:r?{c:c.c,r0:c.r,r1:c.r,at:c.r,text:k,nf:i?w(k):null}:{c:c.c,r0:b.r0,r1:m.b,at:b.r0,text:b.text,nf:i?w(b.text):null}};}
function ay(){var j=PORTAL.formula,e=[],o=[],x=function(a){return d+"-"+a.toLowerCase().replace(/^by /,"");},k=function(a,b,c){a.need=b;a.open=c;return a;},l=function(b){return k(function(){return a.card===b;},[[x(j.cards.filter(function(a){return a.k===b;})[0].g),[b]]]);},w=b.room?"What do you want to work out?":"What should this cell show?";r.forEach(function(a){if(o.indexOf(a.g)<0)o.push(a.g);});e.push({ctl:"custom",wide:true,key:g+"say",make:function(k,g){var e=c("p",{cls:"ds-f-say",id:d+"-say"});g(function(){T();e.textContent="";var l=h(),g=l?null:f();e.classList.toggle("ds-f-home",!l&&!g);if(i)as();if(V()){e.classList.add("ds-f-home");e.appendChild(c("span",{text:W(u())}));return;}if(l&&l.I){aC(e,l);return;}
if(!g){e.appendChild(c("span",{text:a.own?(/^=subtotal\(/i.test((b.cur()||{}).text)?"This is a total of the rows that show: it follows the filter. Pick what the cell should show instead, or change it where it stands.":b.room?"This cell holds a formula written by hand. Change it in the bar over the sheet, or start again with what you want to work out.":P.own):w}));return;}
(b.room?j.short:j.told)({k:a.card,vals:a.vals}).forEach(function(d,i){if(i)e.appendChild(document.createTextNode(" "));if(d.i==null){e.appendChild(c("span",{text:d.t}));return;}
var h=g.parts[d.i],f=ae(h)||D(g,d.i)?c("button",{type:"button",cls:"ds-f-chip"+(a.wait===d.i?" on":""),"data-i":String(d.i),title:h.name}):c("b",{cls:"ds-f-v"});if(b.sheet&&(D(g,d.i)||j.isAll(a.vals[d.i]))&&aF(f,d.i,d)){}else if(d.t)f.appendChild(c("span",{text:d.t}));else{f.setAttribute("translate","no");f.textContent=d.v;}
if(f.tagName==="BUTTON")f.addEventListener("click",function(){U(d.i);});e.appendChild(f);});if(!E(g)||!g.more)return;var n=g.more,k=a.vals[n]!=null;if(!k&&!PORTAL.formula.full({k:a.card,vals:a.vals}))return;var m=c("button",{type:"button",cls:"ds-f-chip ds-f-more",id:d+(k?"-less":"-more"),title:k?"Take the second condition off":"One more condition","aria-label":k?"Take the second condition off":"One more condition"},[c("span",{text:k?"\u00d7":"and where\u2026"})]);m.addEventListener("click",function(){N(n,k?null:"");});e.appendChild(document.createTextNode(" "));e.appendChild(m);});return e;}});aB(e);if(b.room)e.push(ar());if(b.sum)e.push({ctl:"tiles",id:d+"-sum",label:"In one press",kind:"acts",cols:2,when:k(function(){return s();},null,v),find:"total add up",opts:[["sum","Sum",["M17 6V5H6l6 7-6 7h11v-1"]],["more","Another total",["M6 9l6 6 6-6"]]],act:function(e,a,c){if(a==="sum"){b.sum(a);return;}PORTAL.menu.open({by:c,id:d+"-sums",label:"Another total",rows:[["avg","Average"],["count","Count"],["max","Largest"],["min","Smallest"]].map(function(a){return{id:d+"-sum-"+a[0],t:a[1],fn:function(){b.sum(a[0]);}};})});}});if(!b.room)e.push(ar());if(b.room)j.how.groups.forEach(function(b){e.push({pick:true,ctl:"tiles",kind:"acts",id:d+"-"+b[0],label:b[1],opts:b[2].map(function(b){var a=r.filter(function(a){return a.k===b;})[0],c=_[b]||[a.name,F];return[b,c[0],$(c[1]),a.name];}),act:function(b,a){H(a);},when:k(function(){return s()&&!a.q.trim();},null,v)});});else if(b.form)o.forEach(function(b){e.push({pick:true,ctl:"tiles",kind:"acts",id:d+"-"+b.toLowerCase().replace(/^by /,""),label:b,opts:r.filter(function(a){return a.g===b;}).map(function(a){var b=_[a.k]||[a.name,F];return[a.k,b[0],$(b[1]),a.name];}),act:function(b,a){H(a);},when:k(function(){return!a.card&&!a.q.trim();},null,v)});});else o.forEach(function(b){e.push({pick:true,ctl:"words",key:g+"g."+b,id:d+"-"+b.toLowerCase().replace(/^by /,""),label:b,cols:2,opts:r.filter(function(a){return a.g===b;}).map(function(a){return[a.k,a.name];}),act:function(b,a){H(a);},when:function(){return!a.card&&!a.q.trim();}});});r.forEach(function(c){if(E(c))return;c.parts.forEach(function(f,i){var h=d+"-"+c.k+"-"+i;if(f.k==="pick"&&b.form)e.push({ctl:"tiles",kind:"one",key:g+"p."+i,id:h,label:f.name,opts:f.list.map(function(a,c){var b=au[a[0]]||[a[2],F];return[String(c),b[0],$(b[1]),a[1]];}),when:l(c.k)});else if(f.k==="pick")e.push({ctl:"seg",key:g+"p."+i,dkey:h,id:h,label:f.name,say:false,opts:f.list.map(function(a,b){return[String(b),a[2],null,a[1]];}),when:l(c.k)});else if(f.k==="num")e.push({ctl:"num",key:g+"n."+i,dkey:h,id:h,label:f.name,say:false,min:1,max:99,step:1,dec:0,when:l(c.k)});else{e.push({ctl:"button",key:h,id:h,label:f.name,words:function(){return az(f,i);},pressed:function(){return a.wait===i;},act:function(){U(i);},when:l(c.k)});e.push({ctl:"text",key:g+"t."+i,dkey:h+"-t",id:h+"-t",label:"\u2026 or type it",say:false,max:120,place:f.k==="cells"?"B2:B9":f.k==="cell"?"B2":"A figure, words or a cell",when:k(function(){return a.card===c.k&&a.wait===i;},l(c.k).need)});}});});if(b.room)aR(e);else e.push({ctl:"custom",wide:true,key:g+"prev",when:function(){var a;return n()&&(!E(f())||!(a=q())||(!a.cell&&(a.same||(a.A.rows&&a.A.at.r>a.A.own.a+2))));},make:function(h,g){var b=c("b",{id:d+"-res",translate:"no"}),e=c("small",{id:d+"-why"}),f=c("p",{cls:"ds-f-prev",id:d+"-prev"},[c("span",{text:"Result"}),b,e]);g(function(){var c=a.card?R():null;b.textContent=c?c.t:"\u2026";e.textContent=c?c.why:"";});return f;}});if(!b.room)ak(e);aK(e,n);var t=v,p=function(){a.list=!a.list;m();var b=a.list&&document.getElementById(d+"-list");if(b)b.scrollIntoView({block:"nearest"});};if(b.room)e.push({ctl:"tiles",kind:"acts",id:d+"-fns",label:"Every function",opts:[["all","The list",["M5 7h.01","M5 12h.01","M5 17h.01","M9 7h11","M9 12h11","M9 17h11"]]],on:function(){return a.list;},act:p,when:s});else if(b.form)e.push({ctl:"tiles",kind:"acts",id:d+"-else",label:"Something else",half:true,opts:[["other","Choose another",["M4 12a8 8 0 1 0 2.4-5.7","M4 4v4h4"]]],act:t,when:n},{ctl:"tiles",kind:"acts",id:d+"-fns",label:"Every function",half:true,opts:[["all","The list",["M5 7h.01","M5 12h.01","M5 17h.01","M9 7h11","M9 12h11","M9 17h11"]]],on:function(){return a.list;},act:p});else e.push({ctl:"button",key:g+"other",id:d+"-other",label:"Something else",words:"Choose another",act:t,when:n},{ctl:"button",key:g+"all",id:d+"-all",label:"Every function",words:function(){return a.list?"Hide the list":"Show the list";},act:p});e.push({ctl:"custom",wide:true,key:g+"list",when:function(){return a.list&&(!b.room||s());},make:function(f,e){var b=c("div",{cls:"ds-f-list",id:d+"-list",role:"group","aria-label":"Every function"});e(function(){if(!a.list||b.firstChild)return;var c=j.how.kinds.map(function(e){var a=am(e[1],e[2].length,d+"-in-"+e[0],e[2]);b.appendChild(a.t);b.appendChild(a.b);a.t.addEventListener("click",function(){var d=a.b.hidden;c.forEach(function(a){a.open(false);});a.open(d);if(d)b.scrollTop+=a.t.getBoundingClientRect().top-b.getBoundingClientRect().top;});return a;});});return b;}});if(b.act)e.forEach(function(b){if(b.key===g+"say"||b.key===g+"ways")return;var a=b.when,c=function(){return!V()&&(!a||a.apply(b,arguments));};if(a){c.need=a.need;c.open=a.open;}b.when=c;});return{id:b.sec,title:b.title,form:b.form,icon:b.form?F:null,open:true,summary:af,rows:e};}
function aw(g){var e=+g.slice(2),b=a.vals[e],d=f(),c=d&&d.parts[e];return g.charAt(0)==="n"?(typeof b==="number"?b:null):g.charAt(0)==="t"?PORTAL.formula.shown(b||""):c&&c.list?String(c.list.map(function(a){return a[0];}).indexOf(b)):"";}
function av(g,e,i){var c=+g.slice(2),h=f(),d=h&&h.parts[c];if(!d)return;if(a.wait===c){t();a.wait=-1;b.ask(null);}
a.vals[c]=g.charAt(0)==="n"?(e==null?"":e):g.charAt(0)==="t"?PORTAL.formula.term(e):d.list&&d.list[+e]?d.list[+e][0]:a.vals[c];if(i&&i.live)return;if(g.charAt(0)==="t")J();else ah();}
return{low:b.room?aT():null,aim:aO,moved:ax,again:function(){var c=b.cur(),d=j();if(a.from&&d&&c&&!K(d,c))a.from=false;},home:v,name:af,sec:ay,load:C,sync:T,show:m,get:aw,set:av,refs:function(){T();var a=h(),b=a?a.text:j();return b?S(b):null;},waits:function(){return a.wait>=0;},rest:function(){t();a.wait=-1;},shut:function(){t();a.prev=a.job=a.know=null;a.every=false;a.q="";a.card="";a.vals=[];a.wait=-1;a.list=false;a.key=null;}};};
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
var FCARD_WORDS = [
["Made with a formula", "Fait avec une formule", "Hecho con una f\xF3rmula"],
["Made with a formula:", "Fait avec une formule :", "Hecho con una f\xF3rmula:"],
["Kind, by a formula", "Type, par une formule", "Tipo, por una f\xF3rmula"],
["Open the panel for formulas", "Ouvrir le panneau des formules", "Abrir el panel de f\xF3rmulas"],
["Close the panel for formulas", "Fermer le panneau des formules", "Cerrar el panel de f\xF3rmulas"],
["The largest figure of the rows that pass every test", "Le plus grand chiffre des lignes qui passent chaque test", "La cifra mayor de las filas que cumplen cada condici\xF3n"],
["The smallest figure of the rows that pass every test", "Le plus petit chiffre des lignes qui passent chaque test", "La cifra menor de las filas que cumplen cada condici\xF3n"],
["Multiplies columns row by row and adds it all up", "Multiplie des colonnes ligne \xE0 ligne et additionne le tout", "Multiplica columnas fila a fila y lo suma todo"],
["A sum (9), an average (1) or a count (2) of the rows that show", "Une somme (9), une moyenne (1) ou un compte (2) des lignes affich\xE9es", "Una suma (9), un promedio (1) o un recuento (2) de las filas visibles"],
["The second, third or further largest figure", "Le deuxi\xE8me, troisi\xE8me ou \xE9ni\xE8me plus grand chiffre", "La segunda, tercera o siguiente cifra mayor"],
["The second, third or further smallest figure", "Le deuxi\xE8me, troisi\xE8me ou \xE9ni\xE8me plus petit chiffre", "La segunda, tercera o siguiente cifra menor"],
["The figure under which a share of them lies, worked out between two where it falls between", "Le chiffre sous lequel se trouve une part d\u2019entre eux, calcul\xE9 entre deux s\u2019il tombe entre eux", "La cifra bajo la que queda una parte de ellas, calculada entre dos si cae entre ambas"],
["The figure under which one, two or three quarters lie", "Le chiffre sous lequel se trouvent un, deux ou trois quarts", "La cifra bajo la que quedan uno, dos o tres cuartos"],
["The figure met most often", "Le chiffre le plus fr\xE9quent", "La cifra m\xE1s frecuente"],
["How far figures spread round their average, of a sample", "L\u2019\xE9cart des chiffres autour de leur moyenne, pour un \xE9chantillon", "Cu\xE1nto se apartan las cifras de su promedio, de una muestra"],
["How far figures spread round their average, of all there are", "L\u2019\xE9cart des chiffres autour de leur moyenne, pour la totalit\xE9", "Cu\xE1nto se apartan las cifras de su promedio, del total"],
["The same as STDEV: of a sample", "Comme STDEV : pour un \xE9chantillon", "Igual que STDEV: de una muestra"],
["The same as STDEVP: of all there are", "Comme STDEVP : pour la totalit\xE9", "Igual que STDEVP: del total"],
["The spread of figures squared, of a sample", "La variance des chiffres, pour un \xE9chantillon", "La varianza de las cifras, de una muestra"],
["The spread of figures squared, of all there are", "La variance des chiffres, pour la totalit\xE9", "La varianza de las cifras, del total"],
["The same as VAR: of a sample", "Comme VAR : pour un \xE9chantillon", "Igual que VAR: de una muestra"],
["The same as VARP: of all there are", "Comme VARP : pour la totalit\xE9", "Igual que VARP: del total"],
["The average of growth rates: figures multiplied, then their root", "La moyenne de taux de croissance : les chiffres multipli\xE9s, puis leur racine", "El promedio de tasas de crecimiento: las cifras multiplicadas y luego su ra\xEDz"],
["Another answer where nothing was found", "Une autre r\xE9ponse si rien n\u2019est trouv\xE9", "Otra respuesta donde no se encontr\xF3 nada"],
["The answer that goes with a value, from a list of pairs", "La r\xE9ponse qui va avec une valeur, dans une liste de paires", "La respuesta que corresponde a un valor, de una lista de pares"],
["The first, second or further answer, by a number", "La premi\xE8re, deuxi\xE8me ou \xE9ni\xE8me r\xE9ponse, selon un num\xE9ro", "La primera, segunda o siguiente respuesta, seg\xFAn un n\xFAmero"],
["Yes when an odd number of tests hold", "Oui quand un nombre impair de tests est vrai", "S\xED cuando se cumple un n\xFAmero impar de condiciones"],
["Whether a cell holds an error", "Si une cellule contient une erreur", "Si una celda contiene un error"],
["Whether a formula found nothing", "Si une formule n\u2019a rien trouv\xE9", "Si una f\xF3rmula no encontr\xF3 nada"],
["Whether a whole number is even", "Si un nombre entier est pair", "Si un n\xFAmero entero es par"],
["Whether a whole number is odd", "Si un nombre entier est impair", "Si un n\xFAmero entero es impar"],
["Says that there is no value", "Dit qu\u2019il n\u2019y a pas de valeur", "Dice que no hay valor"],
["Finds a value in a table\u2019s first row and gives one under it", "Cherche une valeur dans la premi\xE8re ligne d\u2019un tableau et donne celle d\u2019en dessous", "Busca un valor en la primera fila de una tabla y da el de debajo"],
["Finds the nearest value no larger, in a line in order", "Trouve la valeur la plus proche sans la d\xE9passer, dans une ligne tri\xE9e", "Encuentra el valor m\xE1s cercano sin pasarlo, en una l\xEDnea ordenada"],
["The number of a row", "Le num\xE9ro d\u2019une ligne", "El n\xFAmero de una fila"],
["The number of a column", "Le num\xE9ro d\u2019une colonne", "El n\xFAmero de una columna"],
["How many rows a range has", "Combien de lignes compte une plage", "Cu\xE1ntas filas tiene un rango"],
["How many columns a range has", "Combien de colonnes compte une plage", "Cu\xE1ntas columnas tiene un rango"],
["Up to the next multiple; below zero it goes toward zero, unless the multiple is below zero too", "Au multiple sup\xE9rieur ; sous z\xE9ro, vers z\xE9ro, sauf si le multiple est aussi n\xE9gatif", "Al m\xFAltiplo superior; bajo cero va hacia cero, salvo que el m\xFAltiplo tambi\xE9n sea negativo"],
["Down to the multiple below; below zero it goes away from zero, unless the multiple is below zero too", "Au multiple inf\xE9rieur ; sous z\xE9ro, en s\u2019\xE9loignant de z\xE9ro, sauf si le multiple est aussi n\xE9gatif", "Al m\xFAltiplo inferior; bajo cero se aleja de cero, salvo que el m\xFAltiplo tambi\xE9n sea negativo"],
["To the nearest multiple, a half going up", "Au multiple le plus proche, la moiti\xE9 vers le haut", "Al m\xFAltiplo m\xE1s cercano, la mitad hacia arriba"],
["A figure cut off after its point, never rounded", "Un chiffre coup\xE9 apr\xE8s la virgule, sans arrondi", "Una cifra cortada tras la coma, sin redondear"],
["1 above zero, -1 below, 0 for zero", "1 au-dessus de z\xE9ro, -1 en dessous, 0 pour z\xE9ro", "1 sobre cero, -1 bajo cero, 0 para cero"],
["The next even number, away from zero", "Le nombre pair suivant, en s\u2019\xE9loignant de z\xE9ro", "El siguiente n\xFAmero par, alej\xE1ndose de cero"],
["The next odd number, away from zero", "Le nombre impair suivant, en s\u2019\xE9loignant de z\xE9ro", "El siguiente n\xFAmero impar, alej\xE1ndose de cero"],
["The number e raised to a power", "Le nombre e \xE9lev\xE9 \xE0 une puissance", "El n\xFAmero e elevado a una potencia"],
["The natural logarithm", "Le logarithme naturel", "El logaritmo natural"],
["The logarithm to a base, 10 when none is given", "Le logarithme dans une base, 10 si elle n\u2019est pas donn\xE9e", "El logaritmo en una base, 10 si no se indica"],
["The logarithm to base 10", "Le logarithme en base 10", "El logaritmo en base 10"],
["The number pi", "Le nombre pi", "El n\xFAmero pi"],
["Where words stand inside others, capitals or not; * and ? stand for any letters", "O\xF9 se trouvent des mots dans d\u2019autres, majuscules ou non ; * et ? valent n\u2019importe quelles lettres", "D\xF3nde est\xE1n unas palabras dentro de otras, con may\xFAsculas o no; * y ? valen por cualquier letra"],
["Letters at a place exchanged for others", "Des lettres \xE0 une place remplac\xE9es par d\u2019autres", "Letras de un lugar cambiadas por otras"],
["Whether words are the very same, capitals too", "Si des mots sont exactement les m\xEAmes, majuscules comprises", "Si unas palabras son exactamente iguales, tambi\xE9n las may\xFAsculas"],
["Words repeated so many times", "Des mots r\xE9p\xE9t\xE9s tant de fois", "Palabras repetidas tantas veces"],
["The letter of a code from 1 to 255", "La lettre d\u2019un code de 1 \xE0 255", "La letra de un c\xF3digo de 1 a 255"],
["The code of the first letter", "Le code de la premi\xE8re lettre", "El c\xF3digo de la primera letra"],
["Words without signs that cannot be seen", "Des mots sans signes invisibles", "Palabras sin signos invisibles"],
["The words before a sign", "Les mots avant un signe", "Las palabras antes de un signo"],
["The words after a sign", "Les mots apr\xE8s un signe", "Las palabras despu\xE9s de un signo"],
["Words read as a figure, with the decimal sign you say", "Des mots lus comme un chiffre, avec le signe d\xE9cimal que vous indiquez", "Palabras le\xEDdas como cifra, con el signo decimal que indique"],
["Today\u2019s date and the time now", "La date du jour et l\u2019heure", "La fecha de hoy y la hora"],
["A time from hours, minutes and seconds: a part of a day, 0.5 at noon, until the cell is written as a time", "Une heure \xE0 partir d\u2019heures, minutes et secondes : une part du jour, 0,5 \xE0 midi, tant que la cellule n\u2019est pas au format heure", "Una hora a partir de horas, minutos y segundos: una parte del d\xEDa, 0,5 al mediod\xEDa, hasta que la celda se escriba como hora"],
["The hour of a time", "L\u2019heure d\u2019un horaire", "La hora de un horario"],
["The minutes of a time", "Les minutes d\u2019un horaire", "Los minutos de un horario"],
["The seconds of a time", "Les secondes d\u2019un horaire", "Los segundos de un horario"],
["The week of the year; weeks begin on Sunday, with 2 on Monday", "La semaine de l\u2019ann\xE9e ; elle commence le dimanche, avec 2 le lundi", "La semana del a\xF1o; empieza el domingo, con 2 el lunes"],
["The week of the year as Europe counts it: from Monday, week 1 holds the first Thursday", "La semaine de l\u2019ann\xE9e \xE0 l\u2019europ\xE9enne : d\xE8s le lundi, la semaine 1 contient le premier jeudi", "La semana del a\xF1o como se cuenta en Europa: desde el lunes, la semana 1 contiene el primer jueves"],
["The date so many working days on, holidays left out", "La date apr\xE8s tant de jours ouvr\xE9s, jours f\xE9ri\xE9s exclus", "La fecha tras tantos d\xEDas laborables, sin los festivos"],
["How many working days from one date to another, both counted", "Combien de jours ouvr\xE9s d\u2019une date \xE0 une autre, les deux comprises", "Cu\xE1ntos d\xEDas laborables de una fecha a otra, ambas incluidas"],
["What a loan costs each period; money you pay is below zero", "Ce qu\u2019un pr\xEAt co\xFBte \xE0 chaque p\xE9riode ; l\u2019argent vers\xE9 est n\xE9gatif", "Lo que cuesta un pr\xE9stamo cada periodo; el dinero que paga es negativo"],
["What payments to come are worth today", "Ce que valent aujourd\u2019hui des versements \xE0 venir", "Lo que valen hoy unos pagos futuros"],
["What savings grow to", "Ce que devient une \xE9pargne", "En cu\xE1nto se convierte un ahorro"],
["How many payments until a loan is paid", "Combien de versements pour rembourser un pr\xEAt", "Cu\xE1ntos pagos hasta saldar un pr\xE9stamo"],
["The interest rate of a loan, for one period", "Le taux d\u2019int\xE9r\xEAt d\u2019un pr\xEAt, par p\xE9riode", "El tipo de inter\xE9s de un pr\xE9stamo, por periodo"],
["What a row of amounts is worth today, the first one a period from now", "Ce que valent aujourd\u2019hui des montants, le premier dans une p\xE9riode", "Lo que valen hoy unos importes, el primero dentro de un periodo"],
["The return for each period of an investment, from what is paid and what comes back", "Le rendement par p\xE9riode d\u2019un investissement, de ce qui est vers\xE9 et de ce qui revient", "El rendimiento por periodo de una inversi\xF3n, de lo que se paga y lo que vuelve"],
["Largest where\u2026", "Plus grand si\u2026", "Mayor si\u2026"],
["Smallest where\u2026", "Plus petit si\u2026", "Menor si\u2026"],
["What to look through", "O\xF9 chercher", "D\xF3nde mirar"],
["Shows the largest", "Affiche le plus grand", "Muestra el mayor"],
["Shows the smallest", "Affiche le plus petit", "Muestra el menor"],
["Working days between", "Jours ouvr\xE9s entre", "D\xEDas laborables entre"],
["Counts the working days from", "Compte les jours ouvr\xE9s du", "Cuenta los d\xEDas laborables desde"],
["The last date", "La derni\xE8re date", "La \xFAltima fecha"],
["(both counted)", "(les deux comprises)", "(ambas incluidas)"],
["Largest of", "Plus grand de", "Mayor de"],
["Smallest of", "Plus petit de", "Menor de"],
["Working days", "Jours ouvr\xE9s", "D\xEDas laborables"],
["Another total", "Un autre total", "Otro total"],
["Something stands where the total would go: nothing was written over.", "Quelque chose occupe la place du total : rien n\u2019a \xE9t\xE9 remplac\xE9.", "Hay algo donde ir\xEDa el total: no se ha reemplazado nada."],
["Its total stands there already.", "Son total est d\xE9j\xE0 l\xE0.", "Su total ya est\xE1 ah\xED."],
["This cell holds something: choose the figures, or the empty cell under or beside them.", "Cette cellule contient quelque chose : choisissez les chiffres, ou la cellule vide en dessous ou \xE0 c\xF4t\xE9.", "Esta celda contiene algo: elija las cifras, o la celda vac\xEDa debajo o al lado."],
["No figures there: choose figures, or the empty cell under or beside them.", "Aucun chiffre ici : choisissez des chiffres, ou la cellule vide en dessous ou \xE0 c\xF4t\xE9.", "No hay cifras ah\xED: elija cifras, o la celda vac\xEDa debajo o al lado."],
["This is a total of the rows that show: it follows the filter. Pick what the cell should show instead, or change it where it stands.", "C\u2019est un total des lignes affich\xE9es : il suit le filtre. Choisissez ce que la cellule doit afficher \xE0 la place, ou modifiez-le l\xE0 o\xF9 il est.", "Es un total de las filas visibles: sigue al filtro. Elija qu\xE9 debe mostrar la celda en su lugar, o c\xE1mbielo donde est\xE1."],
["A sum of the figures over the cell, beside it, or chosen", "La somme des chiffres au-dessus de la cellule, \xE0 c\xF4t\xE9, ou choisis", "La suma de las cifras sobre la celda, al lado o elegidas"],
["Where a value stands in a line, from its first cell or from its last", "La place d\u2019une valeur dans une ligne, depuis la premi\xE8re cellule ou la derni\xE8re", "D\xF3nde est\xE1 un valor en una l\xEDnea, desde la primera celda o desde la \xFAltima"],
["The cells so many rows down and columns across from a cell; below zero goes up or to the left", "Les cellules \xE0 tant de lignes plus bas et de colonnes plus loin ; sous z\xE9ro, vers le haut ou la gauche", "Las celdas a tantas filas hacia abajo y columnas hacia la derecha; bajo cero, hacia arriba o la izquierda"],
["The cell whose address is written in words, here or on another tab of this data source", "La cellule dont l\u2019adresse est \xE9crite en mots, ici ou sur un autre onglet de cette source de donn\xE9es", "La celda cuya direcci\xF3n est\xE1 escrita en palabras, aqu\xED o en otra pesta\xF1a de esta fuente de datos"],
["The address of a cell in words, from its row and column numbers", "L\u2019adresse d\u2019une cellule en mots, d\u2019apr\xE8s ses num\xE9ros de ligne et de colonne", "La direcci\xF3n de una celda en palabras, por sus n\xFAmeros de fila y columna"],
["How many separate blocks of cells are named", "Combien de blocs de cellules s\xE9par\xE9s sont nomm\xE9s", "Cu\xE1ntos bloques de celdas separados se nombran"],
["The formula of a cell, in words", "La formule d\u2019une cellule, en mots", "La f\xF3rmula de una celda, en palabras"],
["Words that open a web page or an email when pressed", "Des mots qui ouvrent une page web ou un e-mail quand on appuie dessus", "Palabras que abren una p\xE1gina web o un correo al pulsarlas"],
["Press with Ctrl to open", "Ouvrir avec Ctrl et un clic :", "Abrir con Ctrl y un clic:"],
["The average where words count as 0 and yes as 1; a whole column's heading counts as 0 too", "La moyenne o\xF9 les mots comptent pour 0 et oui pour 1; le titre d\u2019une colonne enti\xE8re compte aussi pour 0", "El promedio donde las palabras cuentan como 0 y s\xED como 1; el encabezado de una columna entera cuenta tambi\xE9n como 0"],
["The largest figure where words count as 0 and yes as 1; a whole column's heading counts as 0 too", "Le plus grand chiffre o\xF9 les mots comptent pour 0 et oui pour 1; le titre d\u2019une colonne enti\xE8re compte aussi pour 0", "La cifra mayor donde las palabras cuentan como 0 y s\xED como 1; el encabezado de una columna entera cuenta tambi\xE9n como 0"],
["The smallest figure where words count as 0 and yes as 1; a whole column's heading counts as 0 too", "Le plus petit chiffre o\xF9 les mots comptent pour 0 et oui pour 1; le titre d\u2019une colonne enti\xE8re compte aussi pour 0", "La cifra menor donde las palabras cuentan como 0 y s\xED como 1; el encabezado de una columna entera cuenta tambi\xE9n como 0"],
["How far figures spread round their average, words as 0 and yes as 1, of a sample; a whole column's heading counts as 0 too", "L\u2019\xE9cart autour de la moyenne, les mots pour 0 et oui pour 1, d\u2019un \xE9chantillon; le titre d\u2019une colonne enti\xE8re compte aussi pour 0", "Cu\xE1nto se apartan del promedio, las palabras como 0 y s\xED como 1, de una muestra; el encabezado de una columna entera cuenta tambi\xE9n como 0"],
["The spread of figures squared, words as 0 and yes as 1, of a sample; a whole column's heading counts as 0 too", "La variance, les mots pour 0 et oui pour 1, d\u2019un \xE9chantillon; le titre d\u2019une colonne enti\xE8re compte aussi pour 0", "La varianza, las palabras como 0 y s\xED como 1, de una muestra; el encabezado de una columna entera cuenta tambi\xE9n como 0"],
["The same as MODE, under its later name", "Comme MODE, sous son nom plus r\xE9cent", "Igual que MODE, con su nombre m\xE1s reciente"],
["The same as RANK, under its later name", "Comme RANK, sous son nom plus r\xE9cent", "Igual que RANK, con su nombre m\xE1s reciente"],
["The place of a figure among others; equal ones share the middle of their places", "La place d\u2019un chiffre parmi d\u2019autres ; les \xE9gaux partagent le milieu de leurs places", "El puesto de una cifra entre otras; las iguales comparten el medio de sus puestos"],
["The same as PERCENTILE, under its later name", "Comme PERCENTILE, sous son nom plus r\xE9cent", "Igual que PERCENTILE, con su nombre m\xE1s reciente"],
["The figure under which a share of them lies, the smallest and the largest never reached", "Le chiffre sous lequel se trouve une part d\u2019entre eux, sans jamais atteindre le plus petit ni le plus grand", "La cifra bajo la que queda una parte, sin llegar nunca a la menor ni a la mayor"],
["The same as QUARTILE, under its later name", "Comme QUARTILE, sous son nom plus r\xE9cent", "Igual que QUARTILE, con su nombre m\xE1s reciente"],
["The figure under which one, two or three quarters lie, the ends never reached", "Le chiffre sous lequel se trouvent un, deux ou trois quarts, sans atteindre les extr\xEAmes", "La cifra bajo la que quedan uno, dos o tres cuartos, sin llegar a los extremos"],
["Which share of the figures lies under one, from 0 to 1", "Quelle part des chiffres se trouve sous l\u2019un d\u2019eux, de 0 \xE0 1", "Qu\xE9 parte de las cifras queda bajo una, de 0 a 1"],
["The same as PERCENTRANK, under its later name", "Comme PERCENTRANK, sous son nom plus r\xE9cent", "Igual que PERCENTRANK, con su nombre m\xE1s reciente"],
["Which share of the figures lies under one, never quite 0 nor 1", "Quelle part des chiffres se trouve sous l\u2019un d\u2019eux, jamais tout \xE0 fait 0 ni 1", "Qu\xE9 parte de las cifras queda bajo una, nunca 0 ni 1 del todo"],
["How closely two columns move together: 1 fully, 0 not at all, -1 the other way", "\xC0 quel point deux colonnes vont ensemble : 1 tout \xE0 fait, 0 pas du tout, -1 en sens inverse", "Cu\xE1nto se mueven juntas dos columnas: 1 del todo, 0 nada, -1 al rev\xE9s"],
["The same as CORREL, under its older name", "Comme CORREL, sous son ancien nom", "Igual que CORREL, con su nombre anterior"],
["How much of one column the other explains, from 0 to 1", "Quelle part d\u2019une colonne l\u2019autre explique, de 0 \xE0 1", "Qu\xE9 parte de una columna explica la otra, de 0 a 1"],
["How much one column rises when the other rises by 1", "De combien une colonne monte quand l\u2019autre monte de 1", "Cu\xE1nto sube una columna cuando la otra sube 1"],
["What one column would be where the other is 0, on the line nearest to both", "Ce que vaudrait une colonne quand l\u2019autre est \xE0 0, sur la droite la plus proche", "Lo que valdr\xEDa una columna cuando la otra es 0, en la recta m\xE1s cercana"],
["How far the figures lie from the line nearest to them", "\xC0 quelle distance les chiffres se trouvent de la droite la plus proche", "A qu\xE9 distancia quedan las cifras de la recta m\xE1s cercana"],
["What to expect at a new figure, by the straight line through what is known", "Ce qu\u2019il faut attendre pour un nouveau chiffre, selon la droite de ce qui est connu", "Qu\xE9 esperar para una cifra nueva, seg\xFAn la recta de lo conocido"],
["The same as FORECAST, under its later name", "Comme FORECAST, sous son nom plus r\xE9cent", "Igual que FORECAST, con su nombre m\xE1s reciente"],
["How two columns vary together, of all there are", "Comment deux colonnes varient ensemble, pour la totalit\xE9", "C\xF3mo var\xEDan juntas dos columnas, del total"],
["How two columns vary together, of a sample", "Comment deux colonnes varient ensemble, pour un \xE9chantillon", "C\xF3mo var\xEDan juntas dos columnas, de una muestra"],
["The same as COVARIANCE.P, under its older name", "Comme COVARIANCE.P, sous son ancien nom", "Igual que COVARIANCE.P, con su nombre anterior"],
["The average without the largest and the smallest figures", "La moyenne sans les chiffres les plus grands et les plus petits", "El promedio sin las cifras mayores ni las menores"],
["The average of speeds and prices per unit: the count over the sum of 1 over each", "La moyenne des vitesses et des prix unitaires : le nombre divis\xE9 par la somme des inverses", "El promedio de velocidades y precios por unidad: el n\xFAmero entre la suma de los inversos"],
["How far figures lie from their average, on average", "\xC0 quelle distance de leur moyenne se trouvent les chiffres, en moyenne", "A qu\xE9 distancia de su promedio quedan las cifras, en promedio"],
["The distances from the average squared and added up", "Les \xE9carts \xE0 la moyenne au carr\xE9, additionn\xE9s", "Las distancias al promedio al cuadrado, sumadas"],
["Whether figures reach further above their average (over 0) or below it (under 0)", "Si les chiffres s\u2019\xE9tirent plus au-dessus de la moyenne (plus de 0) ou en dessous (moins de 0)", "Si las cifras se alargan m\xE1s por encima del promedio (m\xE1s de 0) o por debajo (menos de 0)"],
["Whether figures have more far ones than the bell curve (over 0) or fewer (under 0)", "Si les chiffres comptent plus de valeurs \xE9loign\xE9es que la courbe en cloche (plus de 0) ou moins (moins de 0)", "Si las cifras tienen m\xE1s valores lejanos que la campana (m\xE1s de 0) o menos (menos de 0)"],
["How many spreads a figure lies from the average", "\xC0 combien d\u2019\xE9carts de la moyenne se trouve un chiffre", "A cu\xE1ntas desviaciones del promedio est\xE1 una cifra"],
["The chance of a figure or less, on the bell curve", "La probabilit\xE9 d\u2019un chiffre ou moins, sur la courbe en cloche", "La probabilidad de una cifra o menos, en la campana"],
["The same as NORM.DIST, under its older name", "Comme NORM.DIST, sous son ancien nom", "Igual que NORM.DIST, con su nombre anterior"],
["The figure that so large a share stays under, on the bell curve", "Le chiffre sous lequel reste une telle part, sur la courbe en cloche", "La cifra bajo la que queda esa parte, en la campana"],
["The same as NORM.INV, under its older name", "Comme NORM.INV, sous son ancien nom", "Igual que NORM.INV, con su nombre anterior"],
["The bell curve round 0 with a spread of 1: the chance of a figure or less", "La courbe en cloche autour de 0 avec un \xE9cart de 1 : la probabilit\xE9 d\u2019un chiffre ou moins", "La campana en torno a 0 con desviaci\xF3n 1: la probabilidad de una cifra o menos"],
["The same as NORM.S.DIST with TRUE, under its older name", "Comme NORM.S.DIST avec TRUE, sous son ancien nom", "Igual que NORM.S.DIST con TRUE, con su nombre anterior"],
["The bell curve round 0 with a spread of 1: the figure that so large a share stays under", "La courbe en cloche autour de 0 avec un \xE9cart de 1 : le chiffre sous lequel reste une telle part", "La campana en torno a 0 con desviaci\xF3n 1: la cifra bajo la que queda esa parte"],
["The same as NORM.S.INV, under its older name", "Comme NORM.S.INV, sous son ancien nom", "Igual que NORM.S.INV, con su nombre anterior"],
["How far the true average may lie from a sample\u2019s, on either side", "\xC0 quelle distance de celle d\u2019un \xE9chantillon peut se trouver la vraie moyenne, de chaque c\xF4t\xE9", "A qu\xE9 distancia del de una muestra puede estar el promedio real, a cada lado"],
["The same as CONFIDENCE.NORM, under its older name", "Comme CONFIDENCE.NORM, sous son ancien nom", "Igual que CONFIDENCE.NORM, con su nombre anterior"],
["The chance of so many hits in a number of tries", "La probabilit\xE9 de tant de r\xE9ussites en un nombre d\u2019essais", "La probabilidad de tantos aciertos en un n\xFAmero de intentos"],
["The same as BINOM.DIST, under its older name", "Comme BINOM.DIST, sous son ancien nom", "Igual que BINOM.DIST, con su nombre anterior"],
["The chance of so many events in a time that usually sees a given number", "La probabilit\xE9 de tant d\u2019\xE9v\xE9nements dans un temps qui en voit d\u2019habitude un nombre donn\xE9", "La probabilidad de tantos sucesos en un tiempo que suele ver un n\xFAmero dado"],
["The same as POISSON.DIST, under its older name", "Comme POISSON.DIST, sous son ancien nom", "Igual que POISSON.DIST, con su nombre anterior"],
["Words read as a date", "Des mots lus comme une date", "Palabras le\xEDdas como fecha"],
["Words read as a time: a part of a day, 0.5 at noon", "Des mots lus comme une heure : une part du jour, 0,5 \xE0 midi", "Palabras le\xEDdas como hora: una parte del d\xEDa, 0,5 al mediod\xEDa"],
["The days between two dates in a year of twelve months of thirty days", "Les jours entre deux dates dans une ann\xE9e de douze mois de trente jours", "Los d\xEDas entre dos fechas en un a\xF1o de doce meses de treinta d\xEDas"],
["The years between two dates, with the part of one left over", "Les ann\xE9es entre deux dates, avec la part d\u2019ann\xE9e qui reste", "Los a\xF1os entre dos fechas, con la parte que sobra"],
["How many working days from one date to another, with the free days of the week you say", "Combien de jours ouvr\xE9s d\u2019une date \xE0 une autre, avec les jours de repos que vous indiquez", "Cu\xE1ntos d\xEDas laborables de una fecha a otra, con los d\xEDas libres que indique"],
["The date so many working days on, with the free days of the week you say", "La date apr\xE8s tant de jours ouvr\xE9s, avec les jours de repos que vous indiquez", "La fecha tras tantos d\xEDas laborables, con los d\xEDas libres que indique"],
["The interest in one payment of a loan", "La part d\u2019int\xE9r\xEAts dans un versement d\u2019un pr\xEAt", "El inter\xE9s dentro de un pago de un pr\xE9stamo"],
["The part of one payment that pays a loan back", "La part d\u2019un versement qui rembourse le pr\xEAt", "La parte de un pago que devuelve el pr\xE9stamo"],
["The interest of several payments together", "Les int\xE9r\xEAts de plusieurs versements ensemble", "El inter\xE9s de varios pagos juntos"],
["What several payments pay back of a loan together", "Ce que plusieurs versements remboursent ensemble d\u2019un pr\xEAt", "Lo que varios pagos devuelven juntos de un pr\xE9stamo"],
["What a thing loses in worth each year, the same every year", "Ce qu\u2019un bien perd de valeur chaque ann\xE9e, toujours autant", "Lo que un bien pierde de valor cada a\xF1o, siempre igual"],
["What a thing loses in worth in a year, more in the first years", "Ce qu\u2019un bien perd de valeur dans une ann\xE9e, plus au d\xE9but", "Lo que un bien pierde de valor en un a\xF1o, m\xE1s al principio"],
["What a thing loses in worth in a year, a fixed share of what is left", "Ce qu\u2019un bien perd de valeur dans une ann\xE9e, une part fixe de ce qui reste", "Lo que un bien pierde de valor en un a\xF1o, una parte fija de lo que queda"],
["What a thing loses in worth in a year, at twice the even pace", "Ce qu\u2019un bien perd de valeur dans une ann\xE9e, au double du rythme r\xE9gulier", "Lo que un bien pierde de valor en un a\xF1o, al doble del ritmo constante"],
["What a thing loses in worth between two moments, at twice the even pace until that is less", "Ce qu\u2019un bien perd de valeur entre deux moments, au double du rythme r\xE9gulier tant que c\u2019est plus", "Lo que un bien pierde de valor entre dos momentos, al doble del ritmo constante mientras sea m\xE1s"],
["What a yearly rate really comes to when interest is added several times a year", "Ce que donne vraiment un taux annuel quand l\u2019int\xE9r\xEAt s\u2019ajoute plusieurs fois par an", "A cu\xE1nto equivale en realidad un tipo anual cuando el inter\xE9s se suma varias veces al a\xF1o"],
["The yearly rate named, from what it really comes to", "Le taux annuel affich\xE9, d\u2019apr\xE8s ce qu\u2019il donne vraiment", "El tipo anual indicado, seg\xFAn lo que da en realidad"],
["What amounts on given dates are worth on the first of them", "Ce que valent des montants \xE0 des dates donn\xE9es, au premier jour", "Lo que valen unos importes en fechas dadas, en el primer d\xEDa"],
["The yearly return of amounts paid and received on given dates", "Le rendement annuel de montants vers\xE9s et re\xE7us \xE0 des dates donn\xE9es", "El rendimiento anual de importes pagados y recibidos en fechas dadas"],
["The return for each period, with one rate for what is borrowed and one for what is put back to work", "Le rendement par p\xE9riode, avec un taux pour l\u2019emprunt et un pour ce qui est replac\xE9", "El rendimiento por periodo, con un tipo para lo prestado y otro para lo reinvertido"],
["The growth for each period that leads from one amount to another", "La croissance par p\xE9riode qui m\xE8ne d\u2019un montant \xE0 un autre", "El crecimiento por periodo que lleva de un importe a otro"],
["How many periods until an amount has grown to another", "Combien de p\xE9riodes pour qu\u2019un montant en devienne un autre", "Cu\xE1ntos periodos hasta que un importe se convierte en otro"],
["What an amount grows to at a rate that changes", "Ce que devient un montant avec un taux qui change", "En cu\xE1nto se convierte un importe con un tipo que cambia"],
["A price in parts, such as 1.02 for 1 and 2/16, as a plain figure", "Un prix en fractions, comme 1.02 pour 1 et 2/16, en chiffre ordinaire", "Un precio en fracciones, como 1.02 por 1 y 2/16, como cifra corriente"],
["A plain figure as a price in parts, such as 1.02 for 1 and 2/16", "Un chiffre ordinaire en prix en fractions, comme 1.02 pour 1 et 2/16", "Una cifra corriente como precio en fracciones, como 1.02 por 1 y 2/16"],
["A figure by chance from 0 to 1; a new one each time a cell of the sheet changes", "Un chiffre au hasard de 0 \xE0 1 ; un nouveau \xE0 chaque changement d\u2019une cellule de la feuille", "Una cifra al azar de 0 a 1; una nueva cada vez que cambia una celda de la hoja"],
["A whole number by chance between two; a new one each time a cell of the sheet changes", "Un nombre entier au hasard entre deux autres ; un nouveau \xE0 chaque changement d\u2019une cellule de la feuille", "Un n\xFAmero entero al azar entre dos; uno nuevo cada vez que cambia una celda de la hoja"],
["Figures squared and added up", "Des chiffres au carr\xE9, additionn\xE9s", "Cifras al cuadrado, sumadas"],
["The differences of two columns, squared and added up", "Les diff\xE9rences de deux colonnes, au carr\xE9 et additionn\xE9es", "Las diferencias de dos columnas, al cuadrado y sumadas"],
["The squares of one column less those of another, added up", "Les carr\xE9s d\u2019une colonne moins ceux d\u2019une autre, additionn\xE9s", "Los cuadrados de una columna menos los de otra, sumados"],
["The squares of two columns, added up", "Les carr\xE9s de deux colonnes, additionn\xE9s", "Los cuadrados de dos columnas, sumados"],
["A row of powers of one figure, each with its own factor, added up", "Une suite de puissances d\u2019un chiffre, chacune avec son facteur, additionn\xE9es", "Una serie de potencias de una cifra, cada una con su factor, sumadas"],
["How many whole times one figure goes into another", "Combien de fois enti\xE8res un chiffre va dans un autre", "Cu\xE1ntas veces enteras cabe una cifra en otra"],
["The largest whole number that divides them all", "Le plus grand nombre entier qui les divise tous", "El mayor n\xFAmero entero que los divide a todos"],
["The smallest whole number they all divide", "Le plus petit nombre entier que tous divisent", "El menor n\xFAmero entero que todos dividen"],
["1 times 2 times 3 and so on up to a number", "1 fois 2 fois 3 et ainsi de suite jusqu\u2019\xE0 un nombre", "1 por 2 por 3 y as\xED hasta un n\xFAmero"],
["In how many ways a few can be chosen from many", "De combien de fa\xE7ons on peut en choisir quelques-uns parmi beaucoup", "De cu\xE1ntas maneras se pueden elegir unos pocos entre muchos"],
["In how many ways a few can be chosen when one may come again", "De combien de fa\xE7ons on peut choisir quand le m\xEAme peut revenir", "De cu\xE1ntas maneras se puede elegir cuando uno puede repetirse"],
["In how many orders a few can be chosen from many", "Dans combien d\u2019ordres on peut en choisir quelques-uns parmi beaucoup", "En cu\xE1ntos \xF3rdenes se pueden elegir unos pocos entre muchos"],
["A sum, an average or a rank that passes errors and hidden rows by", "Une somme, une moyenne ou un rang qui ignore les erreurs et les lignes masqu\xE9es", "Una suma, un promedio o un puesto que pasa por alto errores y filas ocultas"],
["Up to the next multiple; below zero toward zero", "Au multiple sup\xE9rieur ; sous z\xE9ro, vers z\xE9ro", "Al m\xFAltiplo superior; bajo cero, hacia cero"],
["Down to the multiple below; below zero away from zero", "Au multiple inf\xE9rieur ; sous z\xE9ro, en s\u2019\xE9loignant de z\xE9ro", "Al m\xFAltiplo inferior; bajo cero, alej\xE1ndose de cero"],
["A number in Roman numerals", "Un nombre en chiffres romains", "Un n\xFAmero en cifras romanas"],
["Roman numerals as a number", "Des chiffres romains en nombre", "Cifras romanas como n\xFAmero"],
["A number written with other digits, such as 2 or 16 of them", "Un nombre \xE9crit avec d\u2019autres chiffres, comme 2 ou 16", "Un n\xFAmero escrito con otras cifras, como 2 o 16"],
["A number written with other digits read as a plain one", "Un nombre \xE9crit avec d\u2019autres chiffres, lu comme un nombre ordinaire", "Un n\xFAmero escrito con otras cifras le\xEDdo como uno corriente"],
["A figure in another unit: miles to kilometres, pounds to kilograms", "Un chiffre dans une autre unit\xE9 : miles en kilom\xE8tres, livres en kilogrammes", "Una cifra en otra unidad: millas a kil\xF3metros, libras a kilogramos"],
["The sine of an angle", "Le sinus d\u2019un angle", "El seno de un \xE1ngulo"],
["The cosine of an angle", "Le cosinus d\u2019un angle", "El coseno de un \xE1ngulo"],
["The tangent of an angle", "La tangente d\u2019un angle", "La tangente de un \xE1ngulo"],
["The angle whose sine this is", "L\u2019angle dont c\u2019est le sinus", "El \xE1ngulo que tiene ese seno"],
["The angle whose cosine this is", "L\u2019angle dont c\u2019est le cosinus", "El \xE1ngulo que tiene ese coseno"],
["The angle whose tangent this is", "L\u2019angle dont c\u2019est la tangente", "El \xE1ngulo que tiene esa tangente"],
["The angle from the start to a point so far across and so far up", "L\u2019angle du d\xE9part vers un point \xE0 telle distance de c\xF4t\xE9 et en hauteur", "El \xE1ngulo desde el origen a un punto a tanta distancia de lado y de alto"],
["The hyperbolic sine", "Le sinus hyperbolique", "El seno hiperb\xF3lico"],
["The hyperbolic cosine", "Le cosinus hyperbolique", "El coseno hiperb\xF3lico"],
["The hyperbolic tangent", "La tangente hyperbolique", "La tangente hiperb\xF3lica"],
["Degrees as radians, which SIN, COS and TAN take", "Des degr\xE9s en radians, que prennent SIN, COS et TAN", "Grados en radianes, que toman SIN, COS y TAN"],
["Radians as degrees", "Des radians en degr\xE9s", "Radianes en grados"],
["The square root of a figure times pi", "La racine carr\xE9e d\u2019un chiffre multipli\xE9 par pi", "La ra\xEDz cuadrada de una cifra por pi"],
["Nothing was found: here * and ? stand for themselves. With 2 as its third part they stand for any letters.", "Rien n\u2019a \xE9t\xE9 trouv\xE9 : ici, * et ? valent pour eux-m\xEAmes. Avec 2 en troisi\xE8me partie, ils valent pour n\u2019importe quelles lettres.", "No se encontr\xF3 nada: aqu\xED * y ? valen por s\xED mismos. Con 2 como tercera parte valen por cualquier letra."],
["The pattern looks ahead, behind or back at what it found. That could run without an end, so it is not worked out.", "Le mod\xE8le regarde devant, derri\xE8re ou ce qu\u2019il a d\xE9j\xE0 trouv\xE9. Cela pourrait durer sans fin : il n\u2019est pas calcul\xE9.", "El patr\xF3n mira hacia delante, hacia atr\xE1s o a lo ya encontrado. Podr\xEDa no terminar nunca, as\xED que no se calcula."],
["The pattern cannot be read.", "Le mod\xE8le est illisible.", "El patr\xF3n no se puede leer."],
["The pattern is too long.", "Le mod\xE8le est trop long.", "El patr\xF3n es demasiado largo."],
["Words joined, one after the other", "Des mots r\xE9unis, l\u2019un apr\xE8s l\u2019autre", "Palabras unidas, una tras otra"],
["A figure rounded and written as words", "Un chiffre arrondi et \xE9crit en mots", "Una cifra redondeada y escrita como palabras"],
["A figure written as dollars, in words", "Un chiffre \xE9crit en dollars, en mots", "Una cifra escrita en d\xF3lares, como palabras"],
["The words of a cell; nothing where it holds a figure", "Les mots d\u2019une cellule ; rien si elle contient un chiffre", "Las palabras de una celda; nada si contiene una cifra"],
["The figure of a cell; 0 where it holds words, 1 for yes", "Le chiffre d\u2019une cellule ; 0 si elle contient des mots, 1 pour oui", "La cifra de una celda; 0 si contiene palabras, 1 para s\xED"],
["The letter or sign of any number, such as 9733 for a star", "La lettre ou le signe de n\u2019importe quel num\xE9ro, comme 9733 pour une \xE9toile", "La letra o el signo de cualquier n\xFAmero, como 9733 para una estrella"],
["The number of the first letter or sign, of any script", "Le num\xE9ro de la premi\xE8re lettre ou du premier signe, de toute \xE9criture", "El n\xFAmero de la primera letra o signo, de cualquier escritura"],
["What a cell shows, as words, an error too", "Ce que montre une cellule, en mots, une erreur aussi", "Lo que muestra una celda, como palabras, tambi\xE9n un error"],
["What several cells show, in one line of words", "Ce que montrent plusieurs cellules, en une ligne de mots", "Lo que muestran varias celdas, en una l\xEDnea de palabras"],
["Whether words hold a pattern, such as three digits", "Si des mots contiennent un mod\xE8le, comme trois chiffres", "Si unas palabras contienen un patr\xF3n, como tres cifras"],
["The part of words that fits a pattern", "La partie des mots qui suit un mod\xE8le", "La parte de las palabras que cumple un patr\xF3n"],
["Words with what fits a pattern exchanged for others", "Des mots o\xF9 ce qui suit un mod\xE8le est remplac\xE9 par d\u2019autres", "Palabras donde lo que cumple un patr\xF3n se cambia por otras"],
["Words made fit for a web address", "Des mots rendus utilisables dans une adresse web", "Palabras preparadas para una direcci\xF3n web"],
["Says yes", "Dit oui", "Dice s\xED"],
["Says no", "Dit non", "Dice no"],
["Whether a cell holds an error other than not found", "Si une cellule contient une erreur autre que \xAB introuvable \xBB", "Si una celda contiene un error que no sea \xABno encontrado\xBB"],
["Whether a cell holds yes or no", "Si une cellule contient oui ou non", "Si una celda contiene s\xED o no"],
["Whether a cell holds anything but words", "Si une cellule contient autre chose que des mots", "Si una celda contiene algo que no sean palabras"],
["Whether a cell holds a formula", "Si une cellule contient une formule", "Si una celda contiene una f\xF3rmula"],
["Whether this names a cell", "Si ceci d\xE9signe une cellule", "Si esto nombra una celda"],
["What a cell holds, as a number: 1 a figure, 2 words, 4 yes or no, 16 an error", "Ce que contient une cellule, en nombre : 1 un chiffre, 2 des mots, 4 oui ou non, 16 une erreur", "Qu\xE9 contiene una celda, como n\xFAmero: 1 una cifra, 2 palabras, 4 s\xED o no, 16 un error"],
["Which error it is, as a number: 2 divided by zero, 7 not found", "De quelle erreur il s\u2019agit, en nombre : 2 division par z\xE9ro, 7 introuvable", "Qu\xE9 error es, como n\xFAmero: 2 divisi\xF3n entre cero, 7 no encontrado"],
["The number of a tab among the tabs of this data source", "Le num\xE9ro d\u2019un onglet parmi ceux de cette source de donn\xE9es", "El n\xFAmero de una pesta\xF1a entre las de esta fuente de datos"],
["How many tabs this data source has", "Combien d\u2019onglets compte cette source de donn\xE9es", "Cu\xE1ntas pesta\xF1as tiene esta fuente de datos"],
["Something about a cell: its address, its row, its column, what it holds", "Une information sur une cellule : son adresse, sa ligne, sa colonne, son contenu", "Algo sobre una celda: su direcci\xF3n, su fila, su columna, lo que contiene"],
["Adds up a column for the rows that fit a small table of conditions", "Additionne une colonne pour les lignes qui suivent un petit tableau de conditions", "Suma una columna de las filas que cumplen una peque\xF1a tabla de condiciones"],
["Counts the figures of the rows that fit a small table of conditions", "Compte les chiffres des lignes qui suivent un petit tableau de conditions", "Cuenta las cifras de las filas que cumplen una peque\xF1a tabla de condiciones"],
["Counts the filled cells of the rows that fit a small table of conditions", "Compte les cellules remplies des lignes qui suivent un petit tableau de conditions", "Cuenta las celdas llenas de las filas que cumplen una peque\xF1a tabla de condiciones"],
["The average of a column for the rows that fit a small table of conditions", "La moyenne d\u2019une colonne pour les lignes qui suivent un petit tableau de conditions", "El promedio de una columna de las filas que cumplen una peque\xF1a tabla de condiciones"],
["The largest figure of the rows that fit a small table of conditions", "Le plus grand chiffre des lignes qui suivent un petit tableau de conditions", "La cifra mayor de las filas que cumplen una peque\xF1a tabla de condiciones"],
["The smallest figure of the rows that fit a small table of conditions", "Le plus petit chiffre des lignes qui suivent un petit tableau de conditions", "La cifra menor de las filas que cumplen una peque\xF1a tabla de condiciones"],
["The one value of the row that fits a small table of conditions", "La valeur de la seule ligne qui suit un petit tableau de conditions", "El valor de la \xFAnica fila que cumple una peque\xF1a tabla de condiciones"],
["It is being worked out\u2026", "Le calcul est en cours\u2026", "Se est\xE1 calculando\u2026"],
["Some formulas could not be read, so nothing is worked out with them. Open the app again.", "Certaines formules n\u2019ont pas pu \xEAtre lues, donc rien n\u2019est calcul\xE9 avec elles. Rouvrez l\u2019application.", "Algunas f\xF3rmulas no se pudieron leer, as\xED que no se calcula nada con ellas. Abra la aplicaci\xF3n de nuevo."],
["It names more than 2,000,000 cells, too many to go through one by one. Name fewer rows or columns.", "Elle nomme plus de 2 000 000 de cellules, trop pour les parcourir une \xE0 une. Nommez moins de lignes ou de colonnes.", "Nombra m\xE1s de 2 000 000 de celdas, demasiadas para recorrerlas una a una. Nombre menos filas o columnas."],
["The answer is over 1,000,000,000,000,000, more than a cell here can hold to its last digit. Divide it by a thousand or a million inside the formula.", "Le r\xE9sultat d\xE9passe 1 000 000 000 000 000, plus qu\u2019une cellule ne peut tenir ici jusqu\u2019au dernier chiffre. Divisez-le par mille ou un million dans la formule.", "El resultado pasa de 1 000 000 000 000 000, m\xE1s de lo que una celda puede guardar aqu\xED hasta la \xFAltima cifra. Div\xEDdalo por mil o un mill\xF3n dentro de la f\xF3rmula."],
["its answer is over 1,000,000,000,000,000, more than a cell here can hold to its last digit.", "son r\xE9sultat d\xE9passe 1 000 000 000 000 000, plus qu\u2019une cellule ne peut tenir ici jusqu\u2019au dernier chiffre.", "su resultado pasa de 1 000 000 000 000 000, m\xE1s de lo que una celda puede guardar aqu\xED hasta la \xFAltima cifra."],
["The app could not work this formula out: the fault is the app's own. The rest of the sheet stands. Try the formula written another way.", "L\u2019application n\u2019a pas pu calculer cette formule : la faute vient d\u2019elle. Le reste de la feuille tient. Essayez d\u2019\xE9crire la formule autrement.", "La aplicaci\xF3n no pudo calcular esta f\xF3rmula: el fallo es suyo. El resto de la hoja sigue en pie. Pruebe a escribir la f\xF3rmula de otra manera."]
];
var FILLS_WORDS = [
["The rows of a list that pass a test", "Les lignes d\u2019une liste qui passent un test", "Las filas de una lista que cumplen una condici\xF3n"],
["A list put in order", "Une liste mise en ordre", "Una lista puesta en orden"],
["A list put in order by other columns", "Une liste mise en ordre selon d\u2019autres colonnes", "Una lista ordenada por otras columnas"],
["Each value of a list once", "Chaque valeur d\u2019une liste une seule fois", "Cada valor de una lista una sola vez"],
["Numbers in a row: 1, 2, 3 and on", "Des nombres qui se suivent : 1, 2, 3, etc.", "N\xFAmeros seguidos: 1, 2, 3 y as\xED"],
["A list turned: its rows as columns", "Une liste tourn\xE9e : ses lignes en colonnes", "Una lista girada: sus filas como columnas"],
["The first or the last rows of a list", "Les premi\xE8res ou les derni\xE8res lignes d\u2019une liste", "Las primeras o las \xFAltimas filas de una lista"],
["A list without its first or last rows", "Une liste sans ses premi\xE8res ou derni\xE8res lignes", "Una lista sin sus primeras o \xFAltimas filas"],
["Some columns of a list, in the order you say", "Certaines colonnes d\u2019une liste, dans l\u2019ordre voulu", "Algunas columnas de una lista, en el orden que diga"],
["Some rows of a list, in the order you say", "Certaines lignes d\u2019une liste, dans l\u2019ordre voulu", "Algunas filas de una lista, en el orden que diga"],
["Lists put one under the other", "Des listes mises l\u2019une sous l\u2019autre", "Listas puestas una debajo de otra"],
["Lists put side by side", "Des listes mises c\xF4te \xE0 c\xF4te", "Listas puestas una al lado de otra"],
["All cells of a range in one column", "Toutes les cellules d\u2019une plage en une colonne", "Todas las celdas de un rango en una columna"],
["All cells of a range in one row", "Toutes les cellules d\u2019une plage en une ligne", "Todas las celdas de un rango en una fila"],
["A long line folded into rows of so many", "Une longue suite repli\xE9e en lignes de tant", "Una serie larga plegada en filas de tantas"],
["A long line folded into columns of so many", "Une longue suite repli\xE9e en colonnes de tant", "Una serie larga plegada en columnas de tantas"],
["A list made larger, its new cells filled", "Une liste agrandie, ses nouvelles cellules remplies", "Una lista ampliada, con sus celdas nuevas llenas"],
["Words cut at a sign, each piece in its own cell", "Un texte coup\xE9 \xE0 un signe, chaque morceau dans sa cellule", "Un texto cortado en un signo, cada trozo en su celda"],
["Figures by chance, as many cells as you say", "Des chiffres au hasard, autant de cellules que voulu", "Cifras al azar, tantas celdas como diga"],
["How many figures fall in each range", "Combien de chiffres tombent dans chaque tranche", "Cu\xE1ntas cifras caen en cada tramo"],
["Every figure that is met most often", "Tous les chiffres les plus fr\xE9quents", "Todas las cifras m\xE1s frecuentes"],
["Two tables of figures multiplied as matrices", "Deux tableaux de chiffres multipli\xE9s comme des matrices", "Dos tablas de cifras multiplicadas como matrices"],
["What to expect, by the straight line through what is known", "Ce qu\u2019on peut attendre, selon la droite de ce qui est connu", "Lo que cabe esperar, seg\xFAn la recta de lo conocido"],
["What to expect, by the curve of steady growth", "Ce qu\u2019on peut attendre, selon la courbe d\u2019une croissance r\xE9guli\xE8re", "Lo que cabe esperar, seg\xFAn la curva de un crecimiento constante"],
["The slope and the start of the straight line through figures", "La pente et le d\xE9part de la droite qui suit les chiffres", "La pendiente y el inicio de la recta que sigue las cifras"],
["A formula with names of its own for its parts", "Une formule avec ses propres noms pour ses parties", "Una f\xF3rmula con nombres propios para sus partes"],
["A function of your own, made in the formula", "Une fonction \xE0 vous, faite dans la formule", "Una funci\xF3n propia, hecha en la f\xF3rmula"],
["One answer for each cell, by a function of your own", "Une r\xE9ponse par cellule, par une fonction \xE0 vous", "Una respuesta por celda, con una funci\xF3n propia"],
["All cells brought down to one answer, step by step", "Toutes les cellules ramen\xE9es \xE0 une r\xE9ponse, pas \xE0 pas", "Todas las celdas reducidas a una respuesta, paso a paso"],
["A running answer: one after each cell", "Une r\xE9ponse au fil des cellules : une apr\xE8s chacune", "Una respuesta acumulada: una tras cada celda"],
["One answer for each row of a list", "Une r\xE9ponse par ligne d\u2019une liste", "Una respuesta por fila de una lista"],
["One answer for each column of a list", "Une r\xE9ponse par colonne d\u2019une liste", "Una respuesta por columna de una lista"],
["A table worked out from the numbers of its rows and columns", "Un tableau calcul\xE9 d\u2019apr\xE8s les num\xE9ros de ses lignes et colonnes", "Una tabla calculada con los n\xFAmeros de sus filas y columnas"],
["Whether a part of your own function was left out", "Si une partie de votre fonction a \xE9t\xE9 omise", "Si se omiti\xF3 una parte de su funci\xF3n"],
["A list grouped and added up, with its totals", "Une liste regroup\xE9e et additionn\xE9e, avec ses totaux", "Una lista agrupada y sumada, con sus totales"],
["A list grouped down and across, with its totals", "Une liste regroup\xE9e en lignes et en colonnes, avec ses totaux", "Una lista agrupada en filas y columnas, con sus totales"],
["Which share some figures are of all", "Quelle part certains chiffres font du tout", "Qu\xE9 parte son unas cifras del total"],
["Something is in the way of its answer.", "Quelque chose g\xEAne sa r\xE9ponse.", "Algo estorba a su respuesta."],
["Its answer holds nothing.", "Sa r\xE9ponse est vide.", "Su respuesta est\xE1 vac\xEDa."],
['No row passes the test. Give a third part for what to show then, such as "None".', 'Aucune ligne ne passe le test. Donnez une troisi\xE8me partie pour ce cas, comme "Aucune".', 'Ninguna fila cumple la condici\xF3n. A\xF1ada una tercera parte para ese caso, como "Ninguna".'],
["The cells after @ have none in this formula\u2019s own row or column.", "Les cellules apr\xE8s @ n\u2019en ont aucune dans la ligne ou la colonne de cette formule.", "Las celdas tras @ no tienen ninguna en la fila o la columna de esta f\xF3rmula."],
["This formula stands as it was written. Open its cell and press Enter, and it works out all its cells.", "Cette formule reste comme elle a \xE9t\xE9 \xE9crite. Ouvrez sa cellule et appuyez sur Entr\xE9e, et elle calcule toutes ses cellules.", "Esta f\xF3rmula sigue como se escribi\xF3. Abra su celda y pulse Intro, y calcular\xE1 todas sus celdas."],
["This formula counts the columns as the source keeps them, not as they show now.", "Cette formule compte les colonnes comme la source les garde, non comme elles s\u2019affichent.", "Esta f\xF3rmula cuenta las columnas como la fuente las guarda, no como se muestran ahora."],
["The copies answer as the formula they come from does, the way it was written. \u201CWork it out anew\u201D in the panel for formulas changes them.", "Les copies r\xE9pondent comme la formule d\u2019origine, telle qu\u2019elle a \xE9t\xE9 \xE9crite. \xAB La recalculer \xBB, dans le panneau des formules, les change.", "Las copias responden como la f\xF3rmula de la que vienen, tal como se escribi\xF3. \xABCalcularla de nuevo\xBB, en el panel de f\xF3rmulas, las cambia."],
["What is to be worked out is missing: it is the last part, after the names.", "Il manque ce qu\u2019il faut calculer : c\u2019est la derni\xE8re partie, apr\xE8s les noms.", "Falta lo que hay que calcular: es la \xFAltima parte, despu\xE9s de los nombres."],
["This is a function, not a value. Give it its parts in brackets: LAMBDA(x,x*2)(5).", "C\u2019est une fonction, pas une valeur. Donnez-lui ses parties entre parenth\xE8ses : LAMBDA(x,x*2)(5).", "Es una funci\xF3n, no un valor. Dele sus partes entre par\xE9ntesis: LAMBDA(x,x*2)(5)."],
["Its last part has to be a function: LAMBDA(x,x*2), or a name such as SUM.", "Sa derni\xE8re partie doit \xEAtre une fonction : LAMBDA(x,x*2), ou un nom comme SUM.", "Su \xFAltima parte debe ser una funci\xF3n: LAMBDA(x,x*2), o un nombre como SUM."],
["Its function answers several cells where one belongs.", "Sa fonction r\xE9pond par plusieurs cellules l\xE0 o\xF9 il en faut une.", "Su funci\xF3n responde con varias celdas donde corresponde una."],
["The function calls itself more than 250 times: give it an end.", "La fonction s\u2019appelle elle-m\xEAme plus de 250 fois : donnez-lui une fin.", "La funci\xF3n se llama a s\xED misma m\xE1s de 250 veces: p\xF3ngale un final."],
["The lists have to be as long as each other.", "Les listes doivent \xEAtre de m\xEAme longueur.", "Las listas deben tener la misma longitud."],
["Put the functions side by side: HSTACK(SUM,COUNT).", "Mettez les fonctions c\xF4te \xE0 c\xF4te : HSTACK(SUM,COUNT).", "Ponga las funciones una al lado de otra: HSTACK(SUM,COUNT)."],
["Empty what is in the way", "Vider ce qui g\xEAne", "Vaciar lo que estorba"],
["Add them", "Les ajouter", "A\xF1adirlas"],
["Work it out anew", "La recalculer", "Calcularla de nuevo"],
["1 cell is emptied", "1 cellule est vid\xE9e", "Se vac\xEDa 1 celda"],
["is in the way", "g\xEAne", "estorba"],
["row is missing", "ligne manque", "fila falta"],
["rows are missing", "lignes manquent", "filas faltan"],
["column is missing", "colonne manque", "columna falta"],
["columns are missing", "colonnes manquent", "columnas faltan"],
["Change the formula there.", "Changez la formule l\xE0-bas.", "Cambie la f\xF3rmula all\xED."],
["This formula fills several cells; a column needs one answer for each row.", "Cette formule remplit plusieurs cellules ; une colonne demande une r\xE9ponse par ligne.", "Esta f\xF3rmula llena varias celdas; una columna necesita una respuesta por fila."]
];
var FILLS_FRAMES = [
[/^(\d+) cells are emptied$/, ["$1 cellules sont vid\xE9es", "Se vac\xEDan $1 celdas"]],
[/^The answer of ([A-Z]+\d+)$/, ["La r\xE9ponse de $1", "La respuesta de $1"]],
[/^the first of 1 row and (\d+) columns$/, ["la premi\xE8re d\u2019une ligne et $1 colonnes", "la primera de 1 fila y $1 columnas"]],
[/^the first of (\d+) rows and 1 column$/, ["la premi\xE8re de $1 lignes et 1 colonne", "la primera de $1 filas y 1 columna"]],
[/^the first of (\d+) rows and (\d+) columns$/, ["la premi\xE8re de $1 lignes et $2 colonnes", "la primera de $1 filas y $2 columnas"]],
[/^There is something in the way: ([A-Z]+\d+) holds “(.*)”\.$/, ["Quelque chose g\xEAne : $1 contient \xAB $2 \xBB.", "Algo estorba: $1 contiene \xAB$2\xBB."], "own"],
[/^There is something in the way: ([A-Z]+\d+) holds only a space\.$/, ["Quelque chose g\xEAne : $1 ne contient qu\u2019une espace.", "Algo estorba: $1 solo contiene un espacio."]],
[/^There is something in the way: ([A-Z]+\d+) is a merged cell\.$/, ["Quelque chose g\xEAne : $1 est une cellule fusionn\xE9e.", "Algo estorba: $1 es una celda combinada."]],
[/^There is something in the way: ([A-Z]+\d+) belongs to the answer of ([A-Z]+\d+)\.$/, ["Quelque chose g\xEAne : $1 appartient \xE0 la r\xE9ponse de $2.", "Algo estorba: $1 pertenece a la respuesta de $2."]],
[/^The Total row is in the way: the answer needs 1 row more\.$/, ["La ligne Total g\xEAne : la r\xE9ponse a besoin d\u2019une ligne de plus.", "La fila Total estorba: la respuesta necesita 1 fila m\xE1s."]],
[/^The Total row is in the way: the answer needs (\d+) rows more\.$/, ["La ligne Total g\xEAne : la r\xE9ponse a besoin de $1 lignes de plus.", "La fila Total estorba: la respuesta necesita $1 filas m\xE1s."]],
[/^It needs 1 row more than the table has\.$/, ["Il lui faut 1 ligne de plus que n\u2019en a le tableau.", "Necesita 1 fila m\xE1s de las que tiene la tabla."]],
[/^It needs (\d+) rows more than the table has\.$/, ["Il lui faut $1 lignes de plus que n\u2019en a le tableau.", "Necesita $1 filas m\xE1s de las que tiene la tabla."]],
[/^It needs 1 column more than the table has\.$/, ["Il lui faut 1 colonne de plus que n\u2019en a le tableau.", "Necesita 1 columna m\xE1s de las que tiene la tabla."]],
[/^It needs (\d+) columns more than the table has\.$/, ["Il lui faut $1 colonnes de plus que n\u2019en a le tableau.", "Necesita $1 columnas m\xE1s de las que tiene la tabla."]],
[/^It needs 1 row and 1 column more than the table has\.$/, ["Il lui faut 1 ligne et 1 colonne de plus que n\u2019en a le tableau.", "Necesita 1 fila y 1 columna m\xE1s de las que tiene la tabla."]],
[/^It needs 1 row and (\d+) columns more than the table has\.$/, ["Il lui faut 1 ligne et $1 colonnes de plus que n\u2019en a le tableau.", "Necesita 1 fila y $1 columnas m\xE1s de las que tiene la tabla."]],
[/^It needs (\d+) rows and 1 column more than the table has\.$/, ["Il lui faut $1 lignes et 1 colonne de plus que n\u2019en a le tableau.", "Necesita $1 filas y 1 columna m\xE1s de las que tiene la tabla."]],
[/^It needs (\d+) rows and (\d+) columns more than the table has\.$/, ["Il lui faut $1 lignes et $2 colonnes de plus que n\u2019en a le tableau.", "Necesita $1 filas y $2 columnas m\xE1s de las que tiene la tabla."]],
[/^([A-Z]+\d+) holds no formula that fills cells\.$/, ["$1 ne contient aucune formule qui remplit des cellules.", "$1 no contiene ninguna f\xF3rmula que llene celdas."]],
[/^The test has (\d+) rows?, the list (\d+) rows?: both have to be as long\.$/, ["Le test a $1 ligne(s), la liste $2 : les deux doivent \xEAtre aussi longs.", "La condici\xF3n tiene $1 fila(s) y la lista $2: ambas deben ser igual de largas."]],
[/^“(.*)” is no name here: a name is a word, never the address of a cell\.$/, ["\xAB $1 \xBB n\u2019est pas un nom ici : un nom est un mot, jamais l\u2019adresse d\u2019une cellule.", "\xAB$1\xBB no es un nombre aqu\xED: un nombre es una palabra, nunca la direcci\xF3n de una celda."], "own"],
[/^This function takes 1 part, and (\d+) (?:was|were) given\.$/, ["Cette fonction prend 1 partie, et elle en a re\xE7u $1.", "Esta funci\xF3n toma 1 parte y recibi\xF3 $1."]],
[/^This function takes (\d+) parts, and (\d+) (?:was|were) given\.$/, ["Cette fonction prend $1 parties, et elle en a re\xE7u $2.", "Esta funci\xF3n toma $1 partes y recibi\xF3 $2."]],
[/^Totals in between need more than one column to group by: here there is (\d+)\.$/, ["Des totaux entre les groupes demandent plus d\u2019une colonne de regroupement : ici il y en a $1.", "Los totales entre grupos necesitan m\xE1s de una columna para agrupar: aqu\xED hay $1."]],
[/^It can be put in order by columns 1 to (\d+), below zero the other way round\.$/, ["On peut la trier selon les colonnes 1 \xE0 $1, sous z\xE9ro dans l\u2019autre sens.", "Puede ordenarse por las columnas 1 a $1, bajo cero al rev\xE9s."]],
[/^The file says (.+) here; the app\u2019s own formula says the figure that shows\.$/, ["Le fichier dit $1 ici ; la formule de l\u2019application donne le chiffre affich\xE9.", "El archivo dice $1 aqu\xED; la f\xF3rmula de la aplicaci\xF3n da la cifra que se muestra."], 1],
[/^This cell belongs to the answer of ([A-Z]+\d+)\.$/, ["Cette cellule appartient \xE0 la r\xE9ponse de $1.", "Esta celda pertenece a la respuesta de $1."]],
[/^The answer of ([A-Z]+\d+) lies over these rows, beside words typed there: give it columns of its own first\.$/, ["La r\xE9ponse de $1 couvre ces lignes, \xE0 c\xF4t\xE9 de mots saisis : donnez-lui d\u2019abord ses propres colonnes.", "La respuesta de $1 ocupa estas filas, junto a palabras escritas: dele primero columnas propias."]],
[/^The answer of ([A-Z]+\d+) lies over these columns: move them all together\.$/, ["La r\xE9ponse de $1 couvre ces colonnes : d\xE9placez-les toutes ensemble.", "La respuesta de $1 ocupa estas columnas: mu\xE9valas todas juntas."]],
[/^The answer of ([A-Z]+\d+) lies over these columns: put the new one before or after them\.$/, ["La r\xE9ponse de $1 couvre ces colonnes : placez la nouvelle avant ou apr\xE8s elles.", "La respuesta de $1 ocupa estas columnas: ponga la nueva antes o despu\xE9s de ellas."]],
[/^This column is the answer of ([A-Z]+\d+) and stands in its own order: use SORT in the formula\.$/, ["Cette colonne est la r\xE9ponse de $1 et a son propre ordre : employez SORT dans la formule.", "Esta columna es la respuesta de $1 y tiene su propio orden: use SORT en la f\xF3rmula."]],
[/^It fills ([A-Z]+\d+) to ([A-Z]+\d+)\.$/, ["Elle remplit de $1 \xE0 $2.", "Llena de $1 a $2."]],
[/^Go to ([A-Z]+\d+)$/, ["Aller \xE0 $1", "Ir a $1"]]
];
var names = { cutFwordsFrenchSpanish: { FCARD_WORDS, FILLS_WORDS, FILLS_FRAMES } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/fwords-french-spanish.ts", "carried": ["cutFwordsFrenchSpanish"], "dropped": [], "where": [] });
})();
PORTAL.shell.lang.more(PORTAL.cutFwordsFrenchSpanish.FCARD_WORDS);PORTAL.shell.lang.more(PORTAL.cutFwordsFrenchSpanish.FILLS_WORDS,PORTAL.cutFwordsFrenchSpanish.FILLS_FRAMES);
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
function howFormulasWork(ask) {
var SAID = [];
function own(o, k) {
return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null;
}
var SPOKEN = ask.said, GROUPS = SPOKEN.HOW_GROUPS, KINDS = SPOKEN.HOW_KINDS, CARDS = SPOKEN.HOW_CARDS, TAKES = SPOKEN.HOW_TAKES, PARTS = SPOKEN.HOW_PARTS, MEND = SPOKEN.HOW_MEND, KIND = SPOKEN.HOW_KIND, FASKS = SPOKEN.HOW_ASKS, MORE = SPOKEN.HOW_MORE;
function cut(p, of) {
var out = [], l = String(p).split(/\{([^{}]+)\}/), i, x;
for (i = 0; i < l.length; i++) {
if (!(i % 2)) {
if (l[i]) out.push({ t: l[i] });
continue;
}
x = of(l[i]);
if (x == null) return x;
out = out.concat(typeof x === "string" ? { v: x } : x);
}
return out;
}
function told(p, q) {
var out = [];
q.say(p[0]).split("|").forEach(function(s) {
var x = cut(s, q.of);
if (x) out = out.concat(out.length ? { t: " " } : [], x);
});
return out;
}
function read(k, q) {
var c = own(CARDS, k);
if (!c) return null;
var pic = [], l = c.pic.split(/ (?=[^ ])/), i, x;
for (i = 0; i < l.length; i++) {
x = cut(l[i], q.of);
if (!x) {
pic = [];
break;
}
pic = pic.concat(x);
}
return { what: q.say(c.what[0]), steps: c.steps.map(function(s) {
return told(s, q);
}).filter(function(s) {
return s.length;
}), pic, tip: q.say(c.tip[0]) };
}
function shape(n2) {
var t = own(PARTS, n2), l = [];
if (!t) return l;
t.replace(/\(([^)]+)\)(\*?)|([a-z]+)([?*]?)/g, function(m, g, gs, w, s) {
l.push({ k: g ? g.split(" ") : [w], opt: s === "?", many: gs === "*" || s === "*" });
return m;
});
return l;
}
function parts(n2) {
var out = [];
shape(n2).forEach(function(g) {
g.k.forEach(function(k) {
var may = /\?$/.test(k), x;
k = k.replace("?", "");
x = own(TAKES, k);
out.push({ k, name: x ? x[0][0] : "", takes: x ? x[1][0] : "", opt: g.opt || may, many: g.many });
});
});
return out;
}
function part(n2, i, all) {
var P = parts(n2), a = 0, b, m;
while (a < P.length && !P[a].many) a++;
b = a;
while (b < P.length && P[b].many) b++;
if (i < a || a === P.length) return P[i] || null;
m = b - a;
if (b < P.length && all != null && i === all - 1 && (i - a) % m === 0 && i - a >= m) return P[b];
return P[a + (i - a) % m];
}
function inside(text, at2) {
text = String(text || "");
if (!/^=/.test(text)) return null;
var st = [], done = [], i, c, q = "", m, x, caret = at2 == null ? -1 : at2, hit = null;
for (i = 1; i < text.length; i++) {
c = text.charAt(i);
if (q) {
if (c === q) q = "";
continue;
}
if (c === '"' || c === "'") {
q = c;
continue;
}
if (c === "(") {
m = /([A-Za-z][A-Za-z0-9.]*)$/.exec(text.slice(0, i));
st.push({ n: m ? m[1].toUpperCase() : "", a: m ? i - m[1].length : i, s: i + 1, args: [], c: i + 1 });
} else if ((c === "," || c === ";") && st.length) {
x = st[st.length - 1];
x.args.push({ a: x.c, b: i });
x.c = i + 1;
} else if (c === ")" && st.length) {
x = st.pop();
x.args.push({ a: x.c, b: i });
x.e = i;
done.push(x);
}
}
var open = st.length;
st.slice().reverse().forEach(function(y) {
y.args.push({ a: y.c, b: text.length });
y.e = text.length;
y.un = 1;
done.push(y);
});
done.forEach(function(y) {
if (y.n && caret >= y.s && caret <= y.e && (!hit || y.s > hit.s)) hit = y;
});
if (!hit) hit = done.filter(function(y) {
return y.n && y.a === 1;
})[0] || null;
if (!hit) return null;
if (hit.args.length === 1 && !text.slice(hit.args[0].a, hit.args[0].b).trim() && !parts(hit.n).length) hit.args = [];
x = -1;
hit.args.forEach(function(y, j) {
if (caret >= y.a && caret <= y.b) x = j;
});
return { n: hit.n, a: hit.a, args: hit.args.map(function(y) {
return { a: y.a, b: y.b, t: text.slice(y.a, y.b).trim() };
}), i: x, whole: hit.a === 1 && (hit.un || hit.e === text.trim().length - 1) ? true : false, open, quote: q };
}
function used(text) {
var l = [], t = String(text || "").replace(/"[^"]*"|'[^']*'/g, " "), m, re = /([A-Za-z][A-Za-z0-9.]*)\(/g;
while (m = re.exec(t)) {
m = m[1].toUpperCase();
if (ask.all().indexOf(m) >= 0 && l.indexOf(m) < 0) l.push(m);
}
return l;
}
function fold(t) {
return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u2019/g, "'").toLowerCase().trim();
}
function find(q, words, list) {
var w = fold(q).split(/[\s,.;:!?]+/).filter(Boolean), l = [];
if (!w.length) return l;
list.forEach(function(x, i) {
var s = " " + fold(words(x)).replace(/[^a-z0-9.']+/g, " ") + " ", n2 = 0, big = 0, name = fold(x.n || x.k) === w.join(" ");
w.forEach(function(y) {
if (s.indexOf(" " + y) >= 0 || s.indexOf("'" + y) >= 0) {
n2++;
if (y.length > 2) big++;
}
});
l.push({ x, i, n: n2, big, name });
});
var all = l.filter(function(y) {
return y.n === w.length;
}), some = all.length ? all : l.filter(function(y) {
return y.big;
}), top = some.reduce(function(m, y) {
return Math.max(m, y.big);
}, 0);
return (all.length ? all : some.filter(function(y) {
return y.big === top;
})).sort(function(a, b) {
return b.name - a.name || a.i - b.i;
}).map(function(y) {
return y.x;
});
}
var triple = function(x) {
return Array.isArray(x) && x.length === 3 && x.every(function(t) {
return typeof t === "string";
});
};
(function walk(o) {
if (triple(o)) {
SAID.push(o);
return;
}
if (o && typeof o === "object") Object.keys(o).forEach(function(k) {
walk(o[k]);
});
})([GROUPS.map(function(g) {
return g[1];
}), KINDS.map(function(g) {
return g[1];
}), CARDS, TAKES, MEND, KIND, MORE]);
return {
groups: GROUPS.map(function(g) {
return [g[0], g[1][0], g[2]];
}),
kinds: KINDS.map(function(g) {
return [g[0], g[1][0], g[2]];
}),
read,
parts,
part,
inside,
used,
find,
asks: function(k) {
var c = own(CARDS, k);
return c ? c.ask : own(FASKS, k) || "";
},
mend: function(e) {
var m = own(MEND, e && e.form ? "form" : e && e.q ? "q" + e.q[0] : "") || own(MEND, String(e && e.e || e));
return m ? m[0] : "";
},
kind: function(k) {
return KIND[k][0];
},
list: { cards: CARDS, takes: TAKES, parts: PARTS, mend: MEND, kind: KIND, more: MORE, said: SAID }
};
}
var HOW_GROUPS = [
["count", ["Add and count", "Additionner et compter", "Sumar y contar"], ["sum", "sumif", "count", "countif", "avg", "avgif", "max", "maxif", "min", "minif"]],
["rows", ["For every row", "Pour chaque ligne", "Para cada fila"], ["math", "share", "grow", "run", "rank", "round"]],
["finds", ["Find something", "Trouver quelque chose", "Encontrar algo"], ["find", "look"]],
["choices", ["Choices", "Choix", "Opciones"], ["if"]],
["words", ["Words", "Mots", "Palabras"], ["join", "part"]],
["dates", ["Dates", "Dates", "Fechas"], ["today", "days", "work", "month"]]
];
var NAMES_OF = [
["count", ["Add and count", "Additionner et compter", "Sumar y contar"], "SUM SUMIFS SUMIF COUNT COUNTA COUNTIF COUNTIFS AVERAGE AVERAGEIF AVERAGEIFS MIN MAX MINIFS MAXIFS SUBTOTAL COUNTBLANK SUMPRODUCT PRODUCT AGGREGATE AVERAGEA MAXA MINA DSUM DCOUNT DCOUNTA DAVERAGE DMAX DMIN DGET SUMSQ SUMXMY2 SUMX2MY2 SUMX2PY2 PERCENTOF"],
["finds", ["Find something", "Trouver quelque chose", "Encontrar algo"], "XLOOKUP VLOOKUP INDEX MATCH HLOOKUP LOOKUP CHOOSE XMATCH OFFSET INDIRECT HYPERLINK ROW COLUMN ROWS COLUMNS ADDRESS AREAS FORMULATEXT"],
["lists", ["Lists, and functions of your own", "Listes, et fonctions \xE0 vous", "Listas, y funciones propias"], "FILTER SORT UNIQUE SORTBY GROUPBY PIVOTBY SEQUENCE TRANSPOSE TAKE DROP CHOOSECOLS CHOOSEROWS VSTACK HSTACK TOCOL TOROW WRAPROWS WRAPCOLS EXPAND RANDARRAY LET LAMBDA MAP BYROW BYCOL SCAN REDUCE MAKEARRAY ISOMITTED"],
["choices", ["Choices", "Choix", "Opciones"], "IF IFS IFERROR AND OR NOT IFNA SWITCH XOR TRUE FALSE"],
["words", ["Words", "Mots", "Palabras"], "TEXT CONCAT TEXTJOIN LEFT RIGHT MID LEN TRIM UPPER LOWER PROPER SUBSTITUTE FIND SEARCH REPLACE VALUE TEXTBEFORE TEXTAFTER TEXTSPLIT CONCATENATE EXACT REPT CLEAN NUMBERVALUE FIXED DOLLAR CHAR CODE REGEXTEST REGEXEXTRACT REGEXREPLACE UNICHAR UNICODE VALUETOTEXT ARRAYTOTEXT ENCODEURL"],
["dates", ["Dates", "Dates", "Fechas"], "TODAY DATE YEAR MONTH DAY DAYS DATEDIF EDATE EOMONTH WEEKDAY NETWORKDAYS WORKDAY NOW WEEKNUM ISOWEEKNUM TIME HOUR MINUTE SECOND DATEVALUE TIMEVALUE NETWORKDAYS.INTL WORKDAY.INTL YEARFRAC DAYS360"],
["figures", ["Round and work out", "Arrondir et calculer", "Redondear y calcular"], "ROUND ROUNDUP ROUNDDOWN INT ABS MOD POWER SQRT TRUNC MROUND CEILING FLOOR CEILING.MATH FLOOR.MATH SIGN EVEN ODD QUOTIENT RAND RANDBETWEEN CONVERT EXP LN LOG10 LOG PI GCD LCM FACT COMBIN COMBINA PERMUT ROMAN ARABIC BASE DECIMAL SERIESSUM SIN COS TAN ASIN ACOS ATAN ATAN2 SINH COSH TANH RADIANS DEGREES SQRTPI MMULT"],
["spread", ["Rank, spread and trend", "Rang, dispersion et tendance", "Puesto, dispersi\xF3n y tendencia"], "MEDIAN LARGE SMALL RANK MODE PERCENTILE QUARTILE STDEV STDEV.S STDEV.P STDEVP VAR VAR.S VAR.P VARP RANK.EQ RANK.AVG FREQUENCY MODE.SNGL MODE.MULT PERCENTILE.INC PERCENTILE.EXC QUARTILE.INC QUARTILE.EXC PERCENTRANK PERCENTRANK.INC PERCENTRANK.EXC GEOMEAN HARMEAN TRIMMEAN AVEDEV DEVSQ STDEVA VARA SKEW KURT FORECAST FORECAST.LINEAR TREND GROWTH LINEST SLOPE INTERCEPT CORREL PEARSON RSQ STEYX COVARIANCE.P COVARIANCE.S COVAR STANDARDIZE NORM.DIST NORM.INV NORM.S.DIST NORM.S.INV CONFIDENCE.NORM BINOM.DIST POISSON.DIST NORMDIST NORMINV NORMSDIST NORMSINV CONFIDENCE BINOMDIST POISSON"],
["money", ["Loans and savings", "Pr\xEAts et \xE9pargne", "Pr\xE9stamos y ahorro"], "PMT PV FV NPER RATE NPV IRR IPMT PPMT CUMIPMT CUMPRINC XNPV XIRR MIRR RRI PDURATION FVSCHEDULE EFFECT NOMINAL SLN DB DDB SYD VDB DOLLARDE DOLLARFR"],
["cell", ["What a cell holds", "Ce que contient une cellule", "Lo que contiene una celda"], "ISBLANK ISNUMBER ISTEXT ISERROR ISNA ISERR ISNONTEXT ISLOGICAL ISEVEN ISODD ISFORMULA ISREF TYPE ERROR.TYPE N T NA CELL SHEET SHEETS"]
];
var HOW_KINDS =   NAMES_OF.map((g) => [g[0], g[1], g[2].split(" ")]);
var COL = ["Choose the column: {0}.", "Choisissez la colonne : {0}.", "Elija la columna: {0}."];
var ROWS = ["Choose which rows count: {when}.|That is {yes} of {all} rows, lit in the sheet.", "Choisissez les lignes qui comptent : {when}.|Soit {yes} lignes sur {all}, \xE9clair\xE9es dans la feuille.", "Elija qu\xE9 filas cuentan: {when}.|Son {yes} de {all} filas, iluminadas en la hoja."];
var LOOKS = ["The app looks at its {n0} figures.", "L\u2019application regarde ses {n0} chiffres.", "La aplicaci\xF3n mira sus {n0} cifras."];
var HOW_CARDS = {
sum: {
what: ["It adds every number in a column, like adding up a till receipt.", "Elle additionne tous les nombres d\u2019une colonne, comme un ticket de caisse.", "Suma todos los n\xFAmeros de una columna, como un recibo de compra."],
steps: [["Choose the column with the numbers: {0}.", "Choisissez la colonne des nombres : {0}.", "Elija la columna con los n\xFAmeros: {0}."], ["The app adds its {n0} figures.", "L\u2019application additionne ses {n0} chiffres.", "La aplicaci\xF3n suma sus {n0} cifras."], ["The total goes into {at}.", "Le total va dans {at}.", "El total va a {at}."]],
pic: "{l0+} = {=}",
tip: ["A cell with words in it is left out, so nothing breaks.", "Une cellule qui contient des mots est laiss\xE9e de c\xF4t\xE9 : rien ne se casse.", "Una celda con palabras se deja fuera, as\xED que nada se rompe."],
ask: "total sum plus altogether everything together somme tout ensemble suma todo junto"
},
avg: {
what: ["It tells you the typical value: everything added up, then shared equally.", "Elle donne la valeur typique : tout est additionn\xE9, puis partag\xE9 \xE0 parts \xE9gales.", "Le dice el valor t\xEDpico: todo se suma y luego se reparte por igual."],
steps: [COL, ["The app adds it all up: {s0}.", "L\u2019application additionne tout : {s0}.", "La aplicaci\xF3n lo suma todo: {s0}."], ["It divides by {n0}, the number of figures.", "Elle divise par {n0}, le nombre de chiffres.", "Divide entre {n0}, el n\xFAmero de cifras."]],
pic: "{s0} \xF7 {n0} = {=}",
tip: ["An empty cell does not count as zero: it is left out.", "Une cellule vide ne compte pas comme z\xE9ro : elle est laiss\xE9e de c\xF4t\xE9.", "Una celda vac\xEDa no cuenta como cero: se deja fuera."],
ask: "average mean typical middle usual moyenne promedio moyen habituel media t\xEDpico"
},
count: {
what: ["It answers \u201Chow many figures are there?\u201D.", "Elle r\xE9pond \xE0 \xAB combien de chiffres y a-t-il ? \xBB.", "Responde a \xAB\xBFcu\xE1ntas cifras hay?\xBB."],
steps: [COL, ["The app counts the cells that hold a figure.", "L\u2019application compte les cellules qui contiennent un chiffre.", "La aplicaci\xF3n cuenta las celdas que tienen una cifra."], ["The count goes into {at}.", "Le compte va dans {at}.", "El recuento va a {at}."]],
pic: "{l0,} = {=}",
tip: ["Words are not counted. To count rows by what they say, use Count where\u2026", "Les mots ne sont pas compt\xE9s. Pour compter des lignes selon leur contenu, prenez Compter si\u2026", "Las palabras no se cuentan. Para contar filas por lo que dicen, use Contar si\u2026"],
ask: "how many number of combien nombre cu\xE1ntos cu\xE1ntas n\xFAmero"
},
min: {
what: ["It finds the smallest number for you.", "Elle trouve pour vous le plus petit nombre.", "Encuentra por usted el n\xFAmero m\xE1s peque\xF1o."],
steps: [COL, LOOKS, ["The smallest goes into {at}.", "Le plus petit va dans {at}.", "El menor va a {at}."]],
pic: "{l0,} \u2192 {=}",
tip: ["Useful for the lowest price or the shortest time.", "Utile pour le prix le plus bas ou le temps le plus court.", "\xDAtil para el precio m\xE1s bajo o el tiempo m\xE1s corto."],
ask: "lowest least minimum cheapest bas moins cher minimum bajo menos barato m\xEDnimo"
},
max: {
what: ["It finds the largest number for you.", "Elle trouve pour vous le plus grand nombre.", "Encuentra por usted el n\xFAmero m\xE1s grande."],
steps: [COL, LOOKS, ["The largest goes into {at}.", "Le plus grand va dans {at}.", "El mayor va a {at}."]],
pic: "{l0,} \u2192 {=}",
tip: ["Useful for the best month or the highest price.", "Utile pour le meilleur mois ou le prix le plus haut.", "\xDAtil para el mejor mes o el precio m\xE1s alto."],
ask: "biggest highest most maximum best top haut meilleur maximum alto mejor m\xE1s grande m\xE1ximo"
},
sumif: {
what: ["It adds only the rows you care about and skips the rest.", "Elle additionne seulement les lignes qui vous int\xE9ressent et saute les autres.", "Suma solo las filas que le interesan y salta las dem\xE1s."],
steps: [["Choose what to add up: {0}.", "Choisissez ce qu\u2019il faut additionner : {0}.", "Elija qu\xE9 sumar: {0}."], ROWS, ["Only those are added up.", "Seules celles-ci sont additionn\xE9es.", "Solo esas se suman."]],
pic: "{w} = {=}",
tip: ["Capitals do not matter: north and North are the same.", "Les majuscules ne comptent pas : nord et Nord sont pareils.", "Las may\xFAsculas no importan: norte y Norte son lo mismo."],
ask: "only total for filter some rows seulement pour filtre solo para filtro"
},
countif: {
what: ["It answers \u201Chow many rows are like this?\u201D.", "Elle r\xE9pond \xE0 \xAB combien de lignes sont ainsi ? \xBB.", "Responde a \xAB\xBFcu\xE1ntas filas son as\xED?\xBB."],
steps: [["Say which rows to count: {when}.", "Dites quelles lignes compter : {when}.", "Diga qu\xE9 filas contar: {when}."], ["The app looks at every row.|{yes} of {all} match, lit in the sheet.", "L\u2019application regarde chaque ligne.|{yes} sur {all} correspondent, \xE9clair\xE9es dans la feuille.", "La aplicaci\xF3n mira cada fila.|{yes} de {all} coinciden, iluminadas en la hoja."], ["That number goes into {at}.", "Ce nombre va dans {at}.", "Ese n\xFAmero va a {at}."]],
pic: "{w} = {=}",
tip: ["It counts rows, not the numbers in them.", "Elle compte les lignes, pas les nombres qu\u2019elles contiennent.", "Cuenta filas, no los n\xFAmeros que hay en ellas."],
ask: "how many number of only combien nombre cu\xE1ntos cu\xE1ntas n\xFAmero"
},
avgif: {
what: ["It gives the typical value of the rows you care about.", "Elle donne la valeur typique des lignes qui vous int\xE9ressent.", "Da el valor t\xEDpico de las filas que le interesan."],
steps: [["Choose what to average: {0}.", "Choisissez ce dont il faut la moyenne : {0}.", "Elija de qu\xE9 sacar el promedio: {0}."], ROWS, ["Only those are added up, then shared equally.", "Seules celles-ci sont additionn\xE9es, puis partag\xE9es \xE0 parts \xE9gales.", "Solo esas se suman y luego se reparten por igual."]],
pic: "{w} = {=}",
tip: ["When no row matches there is nothing to share, and the app says so.", "Quand aucune ligne ne correspond, il n\u2019y a rien \xE0 partager, et l\u2019application le dit.", "Si ninguna fila coincide no hay nada que repartir, y la aplicaci\xF3n lo dice."],
ask: "mean typical only moyen seulement media solo"
},
maxif: {
what: ["It finds the largest number among the rows you care about.", "Elle trouve le plus grand nombre parmi les lignes qui vous int\xE9ressent.", "Encuentra el n\xFAmero m\xE1s grande entre las filas que le interesan."],
steps: [["Choose what to look through: {0}.", "Choisissez o\xF9 regarder : {0}.", "Elija d\xF3nde mirar: {0}."], ROWS, ["The largest of those is the answer.", "Le plus grand de ceux-ci est la r\xE9ponse.", "El mayor de esos es la respuesta."]],
pic: "{w} \u2192 {=}",
tip: ["When no row matches, the answer is 0.", "Quand aucune ligne ne correspond, la r\xE9ponse est 0.", "Si ninguna fila coincide, la respuesta es 0."],
ask: "biggest highest most best only haut meilleur alto mejor"
},
minif: {
what: ["It finds the smallest number among the rows you care about.", "Elle trouve le plus petit nombre parmi les lignes qui vous int\xE9ressent.", "Encuentra el n\xFAmero m\xE1s peque\xF1o entre las filas que le interesan."],
steps: [["Choose what to look through: {0}.", "Choisissez o\xF9 regarder : {0}.", "Elija d\xF3nde mirar: {0}."], ROWS, ["The smallest of those is the answer.", "Le plus petit de ceux-ci est la r\xE9ponse.", "El menor de esos es la respuesta."]],
pic: "{w} \u2192 {=}",
tip: ["When no row matches, the answer is 0.", "Quand aucune ligne ne correspond, la r\xE9ponse est 0.", "Si ninguna fila coincide, la respuesta es 0."],
ask: "lowest least cheapest only bas moins cher bajo barato"
},
math: {
what: ["It works out two figures, one row at a time. A quantity times a price gives the amount.", "Elle calcule avec deux chiffres, une ligne \xE0 la fois. La quantit\xE9 fois le prix donne le montant.", "Calcula con dos cifras, una fila cada vez. La cantidad por el precio da el importe."],
steps: [["Choose the first figure: {0}.", "Choisissez le premier chiffre : {0}.", "Elija la primera cifra: {0}."], ["Say what to do with the second: {1} {2}.", "Dites quoi faire avec le second : {1} {2}.", "Diga qu\xE9 hacer con la segunda: {1} {2}."], ["Every row gets its own answer, shown in the sheet before you keep it.", "Chaque ligne re\xE7oit sa r\xE9ponse, montr\xE9e dans la feuille avant de la garder.", "Cada fila recibe su respuesta, que se ve en la hoja antes de guardarla."]],
pic: "{a0} {op1} {a2} = {=}",
tip: ["A figure you type works too: times 1.2, for example.", "Un chiffre que vous saisissez marche aussi : fois 1,2, par exemple.", "Tambi\xE9n vale una cifra que escriba: por 1,2, por ejemplo."],
ask: "multiply times product amount revenue price plus add minus subtract difference divide multiplier fois produit montant prix plus ajouter moins soustraire diff\xE9rence diviser multiplicar por producto importe precio m\xE1s sumar menos restar diferencia dividir"
},
share: {
what: ["It shows how big each row is next to the whole, like a slice of a cake.", "Elle montre la taille de chaque ligne par rapport au tout, comme une part de g\xE2teau.", "Muestra cu\xE1nto es cada fila frente al total, como una porci\xF3n de un pastel."],
steps: [["Choose the figure of each row: {0}.", "Choisissez le chiffre de chaque ligne : {0}.", "Elija la cifra de cada fila: {0}."], ["The app adds the whole column up: {1}.|That makes {s1}.", "L\u2019application additionne toute la colonne : {1}.|Cela fait {s1}.", "La aplicaci\xF3n suma toda la columna: {1}.|Eso da {s1}."], ["Each row is divided by that total.", "Chaque ligne est divis\xE9e par ce total.", "Cada fila se divide entre ese total."]],
pic: "{a0} \xF7 {s1} = {=}",
tip: ["All the shares together make 100%.", "Toutes les parts ensemble font 100 %.", "Todas las partes juntas suman el 100 %."],
ask: "percent percentage part of slice pourcentage part pour cent porcentaje parte por ciento"
},
grow: {
what: ["It tells you how much a figure went up or down since the row above.", "Elle dit de combien un chiffre a mont\xE9 ou baiss\xE9 depuis la ligne du dessus.", "Le dice cu\xE1nto subi\xF3 o baj\xF3 una cifra desde la fila de arriba."],
steps: [["Choose the figure: {0}.", "Choisissez le chiffre : {0}.", "Elija la cifra: {0}."], ["The app looks at the row just above.", "L\u2019application regarde la ligne juste au-dessus.", "La aplicaci\xF3n mira la fila de justo arriba."], ["The change is shown as a per cent: above zero it grew, below zero it fell.", "L\u2019\xE9volution est montr\xE9e en pour cent : au-dessus de z\xE9ro il a mont\xE9, en dessous il a baiss\xE9.", "El cambio se muestra en porcentaje: sobre cero subi\xF3, bajo cero baj\xF3."]],
pic: "{a0} \u2192 {b0} = {=b}",
tip: ["The first row has nothing above it, so its cell stays empty. Put the rows in order first, by month for example.", "La premi\xE8re ligne n\u2019a rien au-dessus : sa cellule reste vide. Mettez d\u2019abord les lignes en ordre, par mois par exemple.", "La primera fila no tiene nada arriba, as\xED que su celda queda vac\xEDa. Ordene antes las filas, por mes por ejemplo."],
ask: "change went up down increase decrease difference hausse baisse \xE9volution subida bajada cambio"
},
run: {
what: ["It keeps a total as it goes, like the balance of an account.", "Elle tient un total au fur et \xE0 mesure, comme le solde d\u2019un compte.", "Lleva un total a medida que avanza, como el saldo de una cuenta."],
steps: [["Choose what to add up: {0}.", "Choisissez ce qu\u2019il faut additionner : {0}.", "Elija qu\xE9 sumar: {0}."], ["The first row shows its own figure; each row after adds its own.", "La premi\xE8re ligne montre son chiffre ; chaque ligne suivante ajoute le sien.", "La primera fila muestra su cifra; cada fila siguiente a\xF1ade la suya."], ["The last row shows the whole total.", "La derni\xE8re ligne montre le total entier.", "La \xFAltima fila muestra el total entero."]],
pic: "{a0} + {b0} = {=b}",
tip: ["The order of the rows matters: sort them first, by date for example.", "L\u2019ordre des lignes compte : triez-les d\u2019abord, par date par exemple.", "El orden de las filas importa: ord\xE9nelas antes, por fecha por ejemplo."],
ask: "so far balance as it goes solde jusqu\u2019ici saldo hasta ahora"
},
rank: {
what: ["It gives each row its place, like the end of a race.", "Elle donne \xE0 chaque ligne sa place, comme \xE0 l\u2019arriv\xE9e d\u2019une course.", "Da a cada fila su puesto, como al final de una carrera."],
steps: [["Choose the figure: {0}.", "Choisissez le chiffre : {0}.", "Elija la cifra: {0}."], ["It is compared with every figure in {1}.", "Il est compar\xE9 \xE0 chaque chiffre de {1}.", "Se compara con cada cifra de {1}."], ["The places are given {2}.", "Les places sont donn\xE9es {2}.", "Los puestos se dan {2}."]],
pic: "{a0} \u2192 {=}",
tip: ["Two rows with the same figure share the same place.", "Deux lignes au m\xEAme chiffre partagent la m\xEAme place.", "Dos filas con la misma cifra comparten el puesto."],
ask: "best first winner top meilleur premier mejor primero"
},
round: {
what: ["It makes a number shorter, so it is easier to read.", "Elle raccourcit un nombre, pour qu\u2019il se lise mieux.", "Acorta un n\xFAmero para que se lea mejor."],
steps: [["Choose the figure: {0}.", "Choisissez le chiffre : {0}.", "Elija la cifra: {0}."], ["Say how short: {1}.", "Dites jusqu\u2019o\xF9 : {1}.", "Diga hasta d\xF3nde: {1}."], ["Every row gets its own rounded figure.", "Chaque ligne re\xE7oit son chiffre arrondi.", "Cada fila recibe su cifra redondeada."]],
pic: "{a0} \u2192 {=}",
tip: ["The new cell holds the rounded figure. To change only how a figure looks, use the card Number.", "La nouvelle cellule contient le chiffre arrondi. Pour changer seulement son apparence, prenez la carte Nombre.", "La celda nueva tiene la cifra redondeada. Para cambiar solo su aspecto, use la tarjeta N\xFAmero."],
ask: "decimals shorter arrondi d\xE9cimales redondear decimales"
},
find: {
what: ["It is like a phone book: you know the name, it finds the number.", "C\u2019est comme un annuaire : vous connaissez le nom, elle trouve le num\xE9ro.", "Es como una gu\xEDa telef\xF3nica: usted sabe el nombre, ella encuentra el n\xFAmero."],
steps: [["Say what you know: {2}.", "Dites ce que vous connaissez : {2}.", "Diga lo que sabe: {2}."], ["The app finds the same in {1}.", "L\u2019application trouve le m\xEAme dans {1}.", "La aplicaci\xF3n encuentra lo mismo en {1}."], ["It brings back {0}, which stands beside it.|Where nothing is found, the cell shows {3}.", "Elle rapporte {0}, qui se trouve \xE0 c\xF4t\xE9.|Si rien n\u2019est trouv\xE9, la cellule affiche {3}.", "Trae {0}, que est\xE1 al lado.|Donde no se encuentra nada, la celda muestra {3}."]],
pic: "{a2} \u2192 {src} \u2192 {=}",
tip: ["Both lists must write it the same way. The app tells you how many rows were not found.", "Les deux listes doivent l\u2019\xE9crire de la m\xEAme fa\xE7on. L\u2019application dit combien de lignes n\u2019ont pas \xE9t\xE9 trouv\xE9es.", "Las dos listas deben escribirlo igual. La aplicaci\xF3n le dice cu\xE1ntas filas no se encontraron."],
ask: "find bring get other list match trouver rapporter autre liste encontrar otra"
},
look: {
what: ["It shows what another cell holds, and follows it.", "Elle montre ce que contient une autre cellule, et la suit.", "Muestra lo que tiene otra celda y la sigue."],
steps: [["Choose the cell: {0}.", "Choisissez la cellule : {0}.", "Elija la celda: {0}."], ["The app shows the same here.", "L\u2019application montre la m\xEAme chose ici.", "La aplicaci\xF3n muestra lo mismo aqu\xED."], ["When that cell changes, this one changes too.", "Quand cette cellule change, celle-ci change aussi.", "Cuando esa celda cambia, esta tambi\xE9n."]],
pic: "{a0} \u2192 {=}",
tip: ["There is still only one figure to keep right: the first.", "Il n\u2019y a toujours qu\u2019un seul chiffre \xE0 tenir juste : le premier.", "Sigue habiendo una sola cifra que mantener correcta: la primera."],
ask: "copy same link copier m\xEAme lien copiar mismo enlace"
},
if: {
what: ["It makes a choice for you: one answer when something is true, another when it is not.", "Elle choisit pour vous : une r\xE9ponse quand c\u2019est vrai, une autre quand \xE7a ne l\u2019est pas.", "Elige por usted: una respuesta cuando algo es cierto y otra cuando no lo es."],
steps: [["Say what to check: {0} {1} {2}.", "Dites quoi v\xE9rifier : {0} {1} {2}.", "Diga qu\xE9 comprobar: {0} {1} {2}."], ["Say what to show when it is true: {3}.", "Dites quoi afficher quand c\u2019est vrai : {3}.", "Diga qu\xE9 mostrar cuando es cierto: {3}."], ["Say what to show when it is not: {4}.", "Dites quoi afficher quand \xE7a ne l\u2019est pas : {4}.", "Diga qu\xE9 mostrar cuando no lo es: {4}."]],
pic: "{a0} {op1} {a2} \u2192 {test} \u2192 {=}",
tip: ["Exactly the same is not \u201Cmore than\u201D. For that, choose \u201Cis at least\u201D.", "Exactement pareil n\u2019est pas \xAB plus que \xBB. Pour cela, choisissez \xAB est au moins \xBB.", "Exactamente igual no es \xABm\xE1s que\xBB. Para eso, elija \xABes al menos\xBB."],
ask: "when otherwise condition yes no label si sinon quand condition oui non cuando si no condici\xF3n s\xED"
},
join: {
what: ["It puts two pieces of text into one cell.", "Elle met deux morceaux de texte dans une cellule.", "Pone dos trozos de texto en una celda."],
steps: [["Choose the first words: {0}.", "Choisissez les premiers mots : {0}.", "Elija las primeras palabras: {0}."], ["Choose the second words: {2}.", "Choisissez les seconds mots : {2}.", "Elija las segundas palabras: {2}."], ["They are written together, {1}.", "Ils sont \xE9crits ensemble, {1}.", "Se escriben juntas, {1}."]],
pic: "{a0} + {a2} = {=}",
tip: ["The two columns stay as they are.", "Les deux colonnes restent comme elles sont.", "Las dos columnas quedan como est\xE1n."],
ask: "combine merge together first last name text assembler r\xE9unir ensemble pr\xE9nom nom unir combinar nombre apellido"
},
part: {
what: ["It takes a few letters out of longer words, such as the first three of a code.", "Elle prend quelques lettres dans des mots plus longs, comme les trois premi\xE8res d\u2019un code.", "Toma unas letras de palabras m\xE1s largas, como las tres primeras de un c\xF3digo."],
steps: [["Choose the words: {2}.", "Choisissez les mots : {2}.", "Elija las palabras: {2}."], ["Say which letters: {0} {1}.", "Dites quelles lettres : {0} {1}.", "Diga qu\xE9 letras: {0} {1}."], ["Only those stand in the new cell.", "Seules celles-ci sont dans la nouvelle cellule.", "Solo esas quedan en la celda nueva."]],
pic: "{a2} \u2192 {=}",
tip: ["A space counts as a letter too.", "Une espace compte aussi comme une lettre.", "Un espacio tambi\xE9n cuenta como letra."],
ask: "letters first last cut code extract lettres couper extraire letras cortar extraer"
},
today: {
what: ["It always shows the date of the day you look at it.", "Elle montre toujours la date du jour o\xF9 vous la regardez.", "Muestra siempre la fecha del d\xEDa en que la mira."],
steps: [["There is nothing to choose.", "Il n\u2019y a rien \xE0 choisir.", "No hay nada que elegir."], ["The date goes into {at}.", "La date va dans {at}.", "La fecha va a {at}."], ["Tomorrow it shows tomorrow\u2019s date by itself.", "Demain, elle montre d\u2019elle-m\xEAme la date de demain.", "Ma\xF1ana muestra por s\xED sola la fecha de ma\xF1ana."]],
pic: "{=}",
tip: ["For a date that must stay, type the date itself.", "Pour une date qui doit rester, saisissez la date elle-m\xEAme.", "Para una fecha que deba quedarse, escriba la fecha."],
ask: "now date day aujourd\u2019hui date jour hoy fecha d\xEDa"
},
days: {
what: ["It counts the days between two dates.", "Elle compte les jours entre deux dates.", "Cuenta los d\xEDas entre dos fechas."],
steps: [["Choose the first date: {0}.", "Choisissez la premi\xE8re date : {0}.", "Elija la primera fecha: {0}."], ["Choose the second date: {1}.", "Choisissez la seconde date : {1}.", "Elija la segunda fecha: {1}."], ["The app counts from one to the other.", "L\u2019application compte de l\u2019une \xE0 l\u2019autre.", "La aplicaci\xF3n cuenta de una a otra."]],
pic: "{a0} \u2192 {a1} = {=}",
tip: ["If the second date comes first, the answer is below zero.", "Si la seconde date vient avant, la r\xE9ponse est sous z\xE9ro.", "Si la segunda fecha es anterior, la respuesta queda bajo cero."],
ask: "how long how many days age duration combien de jours dur\xE9e cu\xE1ntos d\xEDas duraci\xF3n edad"
},
work: {
what: ["It counts the days people work, leaving Saturdays and Sundays out.", "Elle compte les jours travaill\xE9s, sans les samedis ni les dimanches.", "Cuenta los d\xEDas que se trabaja, sin s\xE1bados ni domingos."],
steps: [["Choose the first date: {0}.", "Choisissez la premi\xE8re date : {0}.", "Elija la primera fecha: {0}."], ["Choose the last date: {1}.", "Choisissez la derni\xE8re date : {1}.", "Elija la \xFAltima fecha: {1}."], ["The app counts Monday to Friday, both dates included.", "L\u2019application compte du lundi au vendredi, les deux dates comprises.", "La aplicaci\xF3n cuenta de lunes a viernes, con ambas fechas incluidas."]],
pic: "{a0} \u2192 {a1} = {=}",
tip: ["It does not know public holidays. The function NETWORKDAYS takes a list of them.", "Elle ne conna\xEEt pas les jours f\xE9ri\xE9s. La fonction NETWORKDAYS en prend la liste.", "No conoce los festivos. La funci\xF3n NETWORKDAYS toma una lista de ellos."],
ask: "weekdays office days jours de travail d\xEDas de trabajo"
},
month: {
what: ["It takes the month out of a date, as a number.", "Elle prend le mois d\u2019une date, sous forme de nombre.", "Saca el mes de una fecha, como n\xFAmero."],
steps: [["Choose the date: {0}.", "Choisissez la date : {0}.", "Elija la fecha: {0}."], ["The app reads its month.", "L\u2019application lit son mois.", "La aplicaci\xF3n lee su mes."], ["January is 1, December is 12.", "Janvier est 1, d\xE9cembre est 12.", "Enero es 1, diciembre es 12."]],
pic: "{a0} \u2192 {=}",
tip: ["Use it to add up or count by month.", "Utile pour additionner ou compter par mois.", "\xDAselo para sumar o contar por mes."],
ask: "which month quel mois qu\xE9 mes"
}
};
var RUN = ["A column or a run of cells, such as B2:B9.", "Une colonne ou une suite de cellules, comme B2:B9.", "Una columna o una serie de celdas, como B2:B9."];
var SHOWS = ["A figure, words in quotes or a cell.", "Un chiffre, des mots entre guillemets ou une cellule.", "Una cifra, palabras entre comillas o una celda."];
var ADATE = ["A cell with a date.", "Une cellule avec une date.", "Una celda con una fecha."];
var ANUM = ["A number.", "Un nombre.", "Un n\xFAmero."];
var HOW_TAKES = {
figs: [["The figures", "Les chiffres", "Las cifras"], RUN],
cells: [["The cells", "Les cellules", "Las celdas"], RUN],
fig: [["The figure", "Le chiffre", "La cifra"], ["One cell, or a figure you type.", "Une cellule, ou un chiffre que vous saisissez.", "Una celda, o una cifra que escriba."]],
cond: [["The question", "La question", "La pregunta"], ["Something that is true or not, such as B2>10.", "Quelque chose de vrai ou non, comme B2>10.", "Algo que es cierto o no, como B2>10."]],
then: [["When it is true", "Quand c\u2019est vrai", "Cuando es cierto"], SHOWS],
other: [["When it is not", "Quand \xE7a ne l\u2019est pas", "Cuando no lo es"], SHOWS],
look: [["The cells to look in", "Les cellules \xE0 regarder", "Las celdas donde mirar"], ["The column the test reads, such as A2:A9.", "La colonne que lit le test, comme A2:A9.", "La columna que lee la condici\xF3n, como A2:A9."]],
test: [["What to look for", "Ce qu\u2019il faut chercher", "Qu\xE9 buscar"], ['Words in quotes, a figure, or a comparison such as ">10".', 'Des mots entre guillemets, un chiffre, ou une comparaison comme ">10".', 'Palabras entre comillas, una cifra o una comparaci\xF3n como ">10".']],
try: [["The formula to try", "La formule \xE0 essayer", "La f\xF3rmula que probar"], ["Any formula or cell that may fail.", "Toute formule ou cellule qui peut \xE9chouer.", "Cualquier f\xF3rmula o celda que pueda fallar."]],
inst: [["What to show instead", "Ce qu\u2019il faut afficher \xE0 la place", "Qu\xE9 mostrar en su lugar"], ['A figure, words in quotes, or "" for an empty cell.', 'Un chiffre, des mots entre guillemets, ou "" pour une cellule vide.', 'Una cifra, palabras entre comillas, o "" para una celda vac\xEDa.']],
key: [["What you know", "Ce que vous connaissez", "Lo que sabe"], ["The cell with the name or the number to find.", "La cellule avec le nom ou le num\xE9ro \xE0 trouver.", "La celda con el nombre o el n\xFAmero que buscar."]],
table: [["The table", "Le tableau", "La tabla"], ["All its cells, the column to look in first.", "Toutes ses cellules, la colonne o\xF9 chercher en premier.", "Todas sus celdas, con la columna donde buscar primero."]],
tableh: [["The table", "Le tableau", "La tabla"], ["All its cells, the row to look in first.", "Toutes ses cellules, la ligne o\xF9 chercher en premier.", "Todas sus celdas, con la fila donde buscar primero."]],
nth: [["Which column to bring", "Quelle colonne rapporter", "Qu\xE9 columna traer"], ["A number: 1 is the table\u2019s first column.", "Un nombre : 1 est la premi\xE8re colonne du tableau.", "Un n\xFAmero: 1 es la primera columna de la tabla."]],
nthrow: [["Which row to bring", "Quelle ligne rapporter", "Qu\xE9 fila traer"], ["A number: 1 is the table\u2019s first row.", "Un nombre : 1 est la premi\xE8re ligne du tableau.", "Un n\xFAmero: 1 es la primera fila de la tabla."]],
near: [["Exact or near", "Exact ou proche", "Exacto o cercano"], ["FALSE for exactly the same, TRUE for the nearest.", "FALSE pour exactement pareil, TRUE pour le plus proche.", "FALSE para exactamente igual, TRUE para el m\xE1s cercano."]],
where: [["Where to look", "O\xF9 chercher", "D\xF3nde buscar"], ["The column that holds what you know.", "La colonne qui contient ce que vous connaissez.", "La columna que contiene lo que sabe."]],
bring: [["What to bring", "Ce qu\u2019il faut rapporter", "Qu\xE9 traer"], ["The column with the answer, as long as the one before.", "La colonne avec la r\xE9ponse, aussi longue que la pr\xE9c\xE9dente.", "La columna con la respuesta, tan larga como la anterior."]],
way: [["How to match", "Comment comparer", "C\xF3mo comparar"], ["0 for exactly the same.", "0 pour exactement pareil.", "0 para exactamente igual."]],
rown: [["Which row", "Quelle ligne", "Qu\xE9 fila"], ["A number: 1 is the first row of the cells.", "Un nombre : 1 est la premi\xE8re ligne des cellules.", "Un n\xFAmero: 1 es la primera fila de las celdas."]],
coln: [["Which column", "Quelle colonne", "Qu\xE9 columna"], ["A number: 1 is the first column of the cells.", "Un nombre : 1 est la premi\xE8re colonne des cellules.", "Un n\xFAmero: 1 es la primera columna de las celdas."]],
form: [["How to write it", "Comment l\u2019\xE9crire", "C\xF3mo escribirlo"], ['A pattern in quotes, such as "#,##0.00".', 'Un mod\xE8le entre guillemets, comme "#,##0.00".', 'Un modelo entre comillas, como "#,##0.00".']],
words: [["The words", "Les mots", "Las palabras"], ["A cell with words, or words in quotes.", "Une cellule avec des mots, ou des mots entre guillemets.", "Una celda con palabras, o palabras entre comillas."]],
many: [["How many letters", "Combien de lettres", "Cu\xE1ntas letras"], ANUM],
from: [["From which letter", "\xC0 partir de quelle lettre", "Desde qu\xE9 letra"], ["A number: 1 is the first letter.", "Un nombre : 1 est la premi\xE8re lettre.", "Un n\xFAmero: 1 es la primera letra."]],
dec: [["How many decimals", "Combien de d\xE9cimales", "Cu\xE1ntos decimales"], ["A number: 0 for a whole number.", "Un nombre : 0 pour un nombre entier.", "Un n\xFAmero: 0 para un n\xFAmero entero."]],
by: [["What to divide by", "Par quoi diviser", "Entre qu\xE9 dividir"], ["A figure other than zero.", "Un chiffre autre que z\xE9ro.", "Una cifra distinta de cero."]],
pow: [["The power", "La puissance", "La potencia"], ["2 for squared, 3 for cubed.", "2 pour le carr\xE9, 3 pour le cube.", "2 para el cuadrado, 3 para el cubo."]],
base: [["The cell to start from", "La cellule de d\xE9part", "La celda de partida"], ["One cell, or a run of cells.", "Une cellule, ou une suite de cellules.", "Una celda, o una serie de celdas."]],
mult: [["The multiple", "Le multiple", "El m\xFAltiplo"], ["The step to round to, such as 5.", "Le pas d\u2019arrondi, comme 5.", "El paso al que redondear, como 5."]],
old: [["What to replace", "Ce qu\u2019il faut remplacer", "Qu\xE9 reemplazar"], ["The words to take out, in quotes.", "Les mots \xE0 retirer, entre guillemets.", "Las palabras que quitar, entre comillas."]],
new: [["What to put instead", "Ce qu\u2019il faut mettre \xE0 la place", "Qu\xE9 poner en su lugar"], ["The new words, in quotes.", "Les nouveaux mots, entre guillemets.", "Las palabras nuevas, entre comillas."]],
piece: [["What to find", "Ce qu\u2019il faut trouver", "Qu\xE9 encontrar"], ["The letters to look for, in quotes.", "Les lettres \xE0 chercher, entre guillemets.", "Las letras que buscar, entre comillas."]],
start: [["Where to start", "O\xF9 commencer", "D\xF3nde empezar"], ["The number of a letter; 1 when it is left out.", "Le num\xE9ro d\u2019une lettre ; 1 s\u2019il n\u2019est pas donn\xE9.", "El n\xFAmero de una letra; 1 si no se indica."]],
sep: [["What goes between", "Ce qu\u2019il y a entre", "Qu\xE9 va en medio"], ['A sign in quotes, such as ", ".', 'Un signe entre guillemets, comme ", ".', 'Un signo entre comillas, como ", ".']],
skip: [["Leave empty cells out", "Sauter les cellules vides", "Saltar las celdas vac\xEDas"], ["TRUE to skip them, FALSE to keep them.", "TRUE pour les sauter, FALSE pour les garder.", "TRUE para saltarlas, FALSE para dejarlas."]],
date: [["The date", "La date", "La fecha"], ADATE],
first: [["The first date", "La premi\xE8re date", "La primera fecha"], ADATE],
last: [["The last date", "La derni\xE8re date", "La \xFAltima fecha"], ADATE],
year: [["The year", "L\u2019ann\xE9e", "El a\xF1o"], ["A number, such as 2026.", "Un nombre, comme 2026.", "Un n\xFAmero, como 2026."]],
month: [["The month", "Le mois", "El mes"], ["A number from 1 to 12.", "Un nombre de 1 \xE0 12.", "Un n\xFAmero de 1 a 12."]],
day: [["The day", "Le jour", "El d\xEDa"], ["A number from 1 to 31.", "Un nombre de 1 \xE0 31.", "Un n\xFAmero de 1 a 31."]],
unit: [["Counted in", "Compt\xE9 en", "Contado en"], ['"D" for days, "M" for months, "Y" for years.', '"D" pour les jours, "M" pour les mois, "Y" pour les ann\xE9es.', '"D" para d\xEDas, "M" para meses, "Y" para a\xF1os.']],
months: [["How many months", "Combien de mois", "Cu\xE1ntos meses"], ["A number; below zero it goes back.", "Un nombre ; sous z\xE9ro, on recule.", "Un n\xFAmero; bajo cero retrocede."]],
week: [["The first day of the week", "Le premier jour de la semaine", "El primer d\xEDa de la semana"], ["1 for Sunday, 2 for Monday.", "1 pour dimanche, 2 pour lundi.", "1 para domingo, 2 para lunes."]],
among: [["Among which figures", "Parmi quels chiffres", "Entre qu\xE9 cifras"], ["The whole column, held by $ signs.", "Toute la colonne, tenue par des signes $.", "Toda la columna, fijada con signos $."]],
order: [["In which order", "Dans quel ordre", "En qu\xE9 orden"], ["0 for the largest first, 1 for the smallest first.", "0 pour le plus grand d\u2019abord, 1 pour le plus petit d\u2019abord.", "0 para el mayor primero, 1 para el menor primero."]],
kind: [["What to work out", "Ce qu\u2019il faut calculer", "Qu\xE9 calcular"], ["9 for a sum, 1 for an average, 2 for a count.", "9 pour une somme, 1 pour une moyenne, 2 pour un compte.", "9 para una suma, 1 para un promedio, 2 para un recuento."]],
place: [["Which place", "Quelle place", "Qu\xE9 puesto"], ["1 for the first, 2 for the second.", "1 pour le premier, 2 pour le deuxi\xE8me.", "1 para el primero, 2 para el segundo."]],
share: [["Which share", "Quelle part", "Qu\xE9 parte"], ["A per cent, such as 90%.", "Un pour cent, comme 90 %.", "Un porcentaje, como 90 %."]],
quarter: [["Which quarter", "Quel quart", "Qu\xE9 cuarto"], ["1, 2 or 3.", "1, 2 ou 3.", "1, 2 o 3."]],
value: [["The value", "La valeur", "El valor"], ["The cell to compare.", "La cellule \xE0 comparer.", "La celda que comparar."]],
is: [["When it is", "Quand elle est", "Cuando es"], ["One value it may have.", "Une valeur qu\u2019elle peut avoir.", "Un valor que puede tener."]],
show: [["What to show then", "Ce qu\u2019il faut afficher alors", "Qu\xE9 mostrar entonces"], SHOWS],
rest: [["For any other", "Pour toute autre", "Para cualquier otro"], SHOWS],
num: [["Which choice", "Quel choix", "Qu\xE9 opci\xF3n"], ["A cell with 1, 2, 3 and so on.", "Une cellule avec 1, 2, 3 et ainsi de suite.", "Una celda con 1, 2, 3 y as\xED."]],
choice: [["The choices", "Les choix", "Las opciones"], ["What to show for 1, for 2, and so on.", "Ce qu\u2019il faut afficher pour 1, pour 2, et ainsi de suite.", "Qu\xE9 mostrar para 1, para 2 y as\xED."]],
any: [["The cell", "La cellule", "La celda"], ["Any cell.", "N\u2019importe quelle cellule.", "Cualquier celda."]],
code: [["The code", "Le code", "El c\xF3digo"], ["A number from 1 to 255.", "Un nombre de 1 \xE0 255.", "Un n\xFAmero de 1 a 255."]],
times: [["How many times", "Combien de fois", "Cu\xE1ntas veces"], ANUM],
sign: [["The sign", "Le signe", "El signo"], ['A sign in quotes, such as "-".', 'Un signe entre guillemets, comme "-".', 'Un signo entre comillas, como "-".']],
which: [["Which of them", "Lequel d\u2019entre eux", "Cu\xE1l de ellos"], ["1 for the first, -1 for the last.", "1 pour le premier, -1 pour le dernier.", "1 para el primero, -1 para el \xFAltimo."]],
nthone: [["Which of them", "Lequel d\u2019entre eux", "Cu\xE1l de ellos"], ["1 for the first; all of them when it is left out.", "1 pour le premier ; tous s\u2019il n\u2019est pas donn\xE9.", "1 para el primero; todos si no se indica."]],
side: [["From which end", "\xC0 partir de quel bout", "Desde qu\xE9 extremo"], ["1 from the first row, -1 from the last.", "1 depuis la premi\xE8re ligne, -1 depuis la derni\xE8re.", "1 desde la primera fila, -1 desde la \xFAltima."]],
caps: [["Whether capitals matter", "Si les majuscules comptent", "Si importan las may\xFAsculas"], ["0 if they matter, 1 if they do not.", "0 si elles comptent, 1 sinon.", "0 si importan, 1 si no."]],
ends: [["The end counts as a sign", "La fin compte comme un signe", "El final cuenta como signo"], ["1 for yes, 0 for no.", "1 pour oui, 0 pour non.", "1 para s\xED, 0 para no."]],
point: [["The decimal sign", "Le signe d\xE9cimal", "El signo decimal"], ['In quotes, such as ",".', 'Entre guillemets, comme ",".', 'Entre comillas, como ",".']],
thou: [["The thousands sign", "Le signe des milliers", "El signo de los miles"], ['In quotes, such as ".".', 'Entre guillemets, comme ".".', 'Entre comillas, como ".".']],
hour: [["The hours", "Les heures", "Las horas"], ["A number from 0 to 23.", "Un nombre de 0 \xE0 23.", "Un n\xFAmero de 0 a 23."]],
min: [["The minutes", "Les minutes", "Los minutos"], ["A number from 0 to 59.", "Un nombre de 0 \xE0 59.", "Un n\xFAmero de 0 a 59."]],
sec: [["The seconds", "Les secondes", "Los segundos"], ["A number from 0 to 59.", "Un nombre de 0 \xE0 59.", "Un n\xFAmero de 0 a 59."]],
clock: [["The time", "L\u2019heure", "La hora"], ["A cell with a time.", "Une cellule avec une heure.", "Una celda con una hora."]],
wdays: [["How many working days", "Combien de jours ouvr\xE9s", "Cu\xE1ntos d\xEDas laborables"], ["A number; below zero it goes back.", "Un nombre ; sous z\xE9ro, on recule.", "Un n\xFAmero; bajo cero retrocede."]],
hol: [["The holidays", "Les jours f\xE9ri\xE9s", "Los festivos"], ["A column of dates to leave out.", "Une colonne de dates \xE0 exclure.", "Una columna de fechas que excluir."]],
rate: [["The interest for one period", "L\u2019int\xE9r\xEAt d\u2019une p\xE9riode", "El inter\xE9s de un periodo"], ["For monthly payments, a year\u2019s rate divided by 12: 5%/12.", "Pour des versements mensuels, le taux annuel divis\xE9 par 12 : 5%/12.", "Para pagos mensuales, el tipo anual dividido entre 12: 5%/12."]],
pays: [["How many payments", "Combien de versements", "Cu\xE1ntos pagos"], ["36 for three years of monthly payments.", "36 pour trois ans de versements mensuels.", "36 para tres a\xF1os de pagos mensuales."]],
pay: [["Each payment", "Chaque versement", "Cada pago"], ["Below zero for money you pay.", "Sous z\xE9ro pour l\u2019argent que vous versez.", "Bajo cero para el dinero que paga."]],
loan: [["What it is worth today", "Ce que cela vaut aujourd\u2019hui", "Lo que vale hoy"], ["For a loan, the amount borrowed.", "Pour un pr\xEAt, le montant emprunt\xE9.", "Para un pr\xE9stamo, el importe prestado."]],
left: [["What is left at the end", "Ce qu\u2019il reste \xE0 la fin", "Lo que queda al final"], ["0 when it is left out.", "0 si ce n\u2019est pas donn\xE9.", "0 si no se indica."]],
when: [["When it is paid", "Quand c\u2019est vers\xE9", "Cu\xE1ndo se paga"], ["0 for the end of each period, 1 for its beginning.", "0 pour la fin de chaque p\xE9riode, 1 pour le d\xE9but.", "0 para el final de cada periodo, 1 para el principio."]],
guess: [["A first guess", "Une premi\xE8re estimation", "Una primera estimaci\xF3n"], ["Leave it out if you are not sure.", "Laissez-la de c\xF4t\xE9 si vous h\xE9sitez.", "Om\xEDtala si no est\xE1 seguro."]],
flows: [["The amounts", "Les montants", "Los importes"], ["What is paid, below zero, and what comes back, in order.", "Ce qui est vers\xE9, sous z\xE9ro, et ce qui revient, dans l\u2019ordre.", "Lo que se paga, bajo cero, y lo que vuelve, en orden."]],
cols: [["The columns", "Les colonnes", "Las columnas"], ["Columns of the same length, multiplied row by row.", "Des colonnes de m\xEAme longueur, multipli\xE9es ligne \xE0 ligne.", "Columnas de la misma longitud, multiplicadas fila a fila."]],
down: [["How many rows down", "Combien de lignes plus bas", "Cu\xE1ntas filas hacia abajo"], ["A number; below zero goes up.", "Un nombre ; sous z\xE9ro, vers le haut.", "Un n\xFAmero; bajo cero, hacia arriba."]],
across: [["How many columns across", "Combien de colonnes plus loin", "Cu\xE1ntas columnas hacia la derecha"], ["A number; below zero goes to the left.", "Un nombre ; sous z\xE9ro, vers la gauche.", "Un n\xFAmero; bajo cero, hacia la izquierda."]],
tall: [["How many rows to take", "Combien de lignes prendre", "Cu\xE1ntas filas tomar"], ["As many as the start when it is left out.", "Autant que le d\xE9part si ce n\u2019est pas donn\xE9.", "Tantas como la partida si no se indica."]],
wide: [["How many columns to take", "Combien de colonnes prendre", "Cu\xE1ntas columnas tomar"], ["As many as the start when it is left out.", "Autant que le d\xE9part si ce n\u2019est pas donn\xE9.", "Tantas como la partida si no se indica."]],
addr: [["The address in words", "L\u2019adresse en mots", "La direcci\xF3n en palabras"], ['Such as "B2" or "B2:B9", or a cell that holds one.', 'Comme "B2" ou "B2:B9", ou une cellule qui en contient une.', 'Como "B2" o "B2:B9", o una celda que contenga una.']],
letters: [["How it is written", "Comment elle est \xE9crite", "C\xF3mo est\xE1 escrita"], ["TRUE for B2, FALSE for R2C2.", "TRUE pour B2, FALSE pour R2C2.", "TRUE para B2, FALSE para R2C2."]],
rowno: [["The row", "La ligne", "La fila"], ["Its number: 1 is the first row.", "Son num\xE9ro : 1 est la premi\xE8re ligne.", "Su n\xFAmero: 1 es la primera fila."]],
colno: [["The column", "La colonne", "La columna"], ["Its number: 1 is column A.", "Son num\xE9ro : 1 est la colonne A.", "Su n\xFAmero: 1 es la columna A."]],
held: [["Which $ signs it has", "Quels signes $ elle porte", "Qu\xE9 signos $ lleva"], ["1 for $B$2, 2 for B$2, 3 for $B2, 4 for B2.", "1 pour $B$2, 2 pour B$2, 3 pour $B2, 4 pour B2.", "1 para $B$2, 2 para B$2, 3 para $B2, 4 para B2."]],
tab: [["The name of the tab", "Le nom de l\u2019onglet", "El nombre de la pesta\xF1a"], ["In quotes; put before the address.", "Entre guillemets ; mis avant l\u2019adresse.", "Entre comillas; va antes de la direcci\xF3n."]],
link: [["The web address", "L\u2019adresse web", "La direcci\xF3n web"], ["In quotes, or a cell that holds it.", "Entre guillemets, ou une cellule qui la contient.", "Entre comillas, o una celda que la contenga."]],
name: [["The words to show", "Les mots \xE0 afficher", "Las palabras que mostrar"], ["The address itself when they are left out.", "L\u2019adresse elle-m\xEAme s\u2019ils ne sont pas donn\xE9s.", "La propia direcci\xF3n si no se indican."]],
digits: [["How many digits", "Combien de chiffres", "Cu\xE1ntas cifras"], ["3 when it is left out: 0.333.", "3 si ce n\u2019est pas donn\xE9 : 0,333.", "3 si no se indica: 0,333."]],
cola: [["The first column", "La premi\xE8re colonne", "La primera columna"], ["A column or a run of cells, such as B2:B9.", "Une colonne ou une suite de cellules, comme B2:B9.", "Una columna o una serie de celdas, como B2:B9."]],
colb: [["The second column", "La seconde colonne", "La segunda columna"], ["As long as the first.", "Aussi longue que la premi\xE8re.", "Tan larga como la primera."]],
toldy: [["What you want to know", "Ce que vous voulez savoir", "Lo que quiere saber"], ["Its known figures, such as the sales of each month.", "Ses chiffres connus, comme les ventes de chaque mois.", "Sus cifras conocidas, como las ventas de cada mes."]],
fromx: [["What it goes by", "De quoi cela d\xE9pend", "De qu\xE9 depende"], ["The figures beside them, such as each month\u2019s visits.", "Les chiffres \xE0 c\xF4t\xE9, comme les visites de chaque mois.", "Las cifras al lado, como las visitas de cada mes."]],
newx: [["The new figure", "Le nouveau chiffre", "La cifra nueva"], ["The one to tell an answer for, such as next month\u2019s visits.", "Celui dont on veut la r\xE9ponse, comme les visites du mois prochain.", "Aquella para la que se quiere respuesta, como las visitas del mes que viene."]],
trim: [["Which share to leave out", "Quelle part laisser de c\xF4t\xE9", "Qu\xE9 parte dejar fuera"], ["20% leaves out a tenth at each end.", "20 % laisse de c\xF4t\xE9 un dixi\xE8me \xE0 chaque bout.", "20 % deja fuera un d\xE9cimo en cada extremo."]],
mean: [["The average", "La moyenne", "El promedio"], ["The middle of the curve: a figure or a cell.", "Le milieu de la courbe : un chiffre ou une cellule.", "El centro de la curva: una cifra o una celda."]],
spread: [["The spread", "L\u2019\xE9cart", "La desviaci\xF3n"], ["How far figures lie from the average, as STDEV gives it.", "La distance des chiffres \xE0 la moyenne, comme la donne STDEV.", "Lo que las cifras se apartan del promedio, como lo da STDEV."]],
sumup: [["This figure alone, or up to it", "Ce chiffre seul, ou jusqu\u2019\xE0 lui", "Solo esta cifra, o hasta ella"], ["TRUE for this figure or less, FALSE for it alone.", "TRUE pour ce chiffre ou moins, FALSE pour lui seul.", "TRUE para esta cifra o menos, FALSE para ella sola."]],
chance: [["The share", "La part", "La parte"], ["A share from 0 to 1, such as 95%.", "Une part de 0 \xE0 1, comme 95 %.", "Una parte de 0 a 1, como 95 %."]],
zed: [["The figure", "Le chiffre", "La cifra"], ["How many spreads from the average, such as 1.96.", "\xC0 combien d\u2019\xE9carts de la moyenne, comme 1.96.", "A cu\xE1ntas desviaciones del promedio, como 1.96."]],
doubt: [["How much doubt to allow", "Quel doute accepter", "Cu\xE1nta duda admitir"], ["5% to be 95% sure.", "5 % pour \xEAtre s\xFBr \xE0 95 %.", "5 % para estar seguro al 95 %."]],
sample: [["How many were asked", "Combien ont \xE9t\xE9 interrog\xE9s", "A cu\xE1ntos se pregunt\xF3"], ["The size of the sample, such as 50.", "La taille de l\u2019\xE9chantillon, comme 50.", "El tama\xF1o de la muestra, como 50."]],
hits: [["How many times it happens", "Combien de fois cela arrive", "Cu\xE1ntas veces ocurre"], ["A whole number.", "Un nombre entier.", "Un n\xFAmero entero."]],
tries: [["How many tries", "Combien d\u2019essais", "Cu\xE1ntos intentos"], ["A whole number.", "Un nombre entier.", "Un n\xFAmero entero."]],
luck: [["The chance of each try", "La probabilit\xE9 de chaque essai", "La probabilidad de cada intento"], ["A share from 0 to 1, such as 50%.", "Une part de 0 \xE0 1, comme 50 %.", "Una parte de 0 a 1, como 50 %."]],
usual: [["How many there usually are", "Combien il y en a d\u2019habitude", "Cu\xE1ntos suele haber"], ["The average number, such as 5.", "Le nombre moyen, comme 5.", "El n\xFAmero medio, como 5."]],
europe: [["The European way", "La m\xE9thode europ\xE9enne", "El m\xE9todo europeo"], ["TRUE for it; the American way when it is left out.", "TRUE pour l\u2019appliquer ; la m\xE9thode am\xE9ricaine si ce n\u2019est pas donn\xE9.", "TRUE para aplicarlo; el americano si no se indica."]],
basis: [["How days are counted", "Comment compter les jours", "C\xF3mo contar los d\xEDas"], ["1 for the real days, 0 for months of thirty days.", "1 pour les vrais jours, 0 pour des mois de trente jours.", "1 para los d\xEDas reales, 0 para meses de treinta d\xEDas."]],
freedays: [["The free days of the week", "Les jours de repos", "Los d\xEDas libres"], ["1 for Saturday and Sunday, 7 for Friday and Saturday, 11 for Sunday alone.", "1 pour samedi et dimanche, 7 pour vendredi et samedi, 11 pour dimanche seul.", "1 para s\xE1bado y domingo, 7 para viernes y s\xE1bado, 11 para solo domingo."]],
whichpay: [["Which payment", "Quel versement", "Qu\xE9 pago"], ["1 for the first, up to the last.", "1 pour le premier, jusqu\u2019au dernier.", "1 para el primero, hasta el \xFAltimo."]],
frompay: [["From which payment", "\xC0 partir de quel versement", "Desde qu\xE9 pago"], ["1 for the first.", "1 pour le premier.", "1 para el primero."]],
topay: [["To which payment", "Jusqu\u2019\xE0 quel versement", "Hasta qu\xE9 pago"], ["12 for a year of monthly payments.", "12 pour un an de versements mensuels.", "12 para un a\xF1o de pagos mensuales."]],
cost: [["What it cost", "Ce qu\u2019il a co\xFBt\xE9", "Lo que cost\xF3"], ["The price it was bought for.", "Le prix d\u2019achat.", "El precio de compra."]],
worth: [["What it is worth at the end", "Ce qu\u2019il vaut \xE0 la fin", "Lo que vale al final"], ["0 if nothing is left of it.", "0 s\u2019il n\u2019en reste rien.", "0 si no queda nada."]],
life: [["How long it lasts", "Combien de temps il dure", "Cu\xE1nto dura"], ["In years, or in months for each month.", "En ann\xE9es, ou en mois pour chaque mois.", "En a\xF1os, o en meses para cada mes."]],
period: [["Which year", "Quelle ann\xE9e", "Qu\xE9 a\xF1o"], ["1 for the first; counted as its life is.", "1 pour la premi\xE8re ; compt\xE9e comme sa dur\xE9e.", "1 para el primero; contado como su duraci\xF3n."]],
firstm: [["Months in the first year", "Mois de la premi\xE8re ann\xE9e", "Meses del primer a\xF1o"], ["12 when it is left out.", "12 si ce n\u2019est pas donn\xE9.", "12 si no se indica."]],
pace: [["How fast", "\xC0 quel rythme", "A qu\xE9 ritmo"], ["2 for twice the even pace, when it is left out too.", "2 pour le double du rythme r\xE9gulier, aussi si ce n\u2019est pas donn\xE9.", "2 para el doble del ritmo constante, tambi\xE9n si no se indica."]],
begin: [["From when", "\xC0 partir de quand", "Desde cu\xE1ndo"], ["0 for the day it was bought.", "0 pour le jour de l\u2019achat.", "0 para el d\xEDa de la compra."]],
end: [["Until when", "Jusqu\u2019\xE0 quand", "Hasta cu\xE1ndo"], ["2 for the end of the second year.", "2 pour la fin de la deuxi\xE8me ann\xE9e.", "2 para el final del segundo a\xF1o."]],
hold: [["Stay with that pace", "Garder ce rythme", "Mantener ese ritmo"], ["TRUE to stay with it; the even pace takes over when it is left out.", "TRUE pour le garder ; le rythme r\xE9gulier prend le relais sinon.", "TRUE para mantenerlo; si no, sigue el ritmo constante."]],
yearly: [["The rate for a year", "Le taux d\u2019une ann\xE9e", "El tipo de un a\xF1o"], ["Such as 5%.", "Comme 5 %.", "Como 5 %."]],
often: [["How many times a year", "Combien de fois par an", "Cu\xE1ntas veces al a\xF1o"], ["12 for every month, 4 for every quarter.", "12 pour chaque mois, 4 pour chaque trimestre.", "12 para cada mes, 4 para cada trimestre."]],
ondays: [["Their dates", "Leurs dates", "Sus fechas"], ["One beside each amount, the first the earliest.", "Une \xE0 c\xF4t\xE9 de chaque montant, la premi\xE8re la plus ancienne.", "Una junto a cada importe, la primera la m\xE1s antigua."]],
lent: [["The rate of what is borrowed", "Le taux de l\u2019emprunt", "El tipo de lo prestado"], ["Such as 10%.", "Comme 10 %.", "Como 10 %."]],
again: [["The rate of what is put back to work", "Le taux de ce qui est replac\xE9", "El tipo de lo reinvertido"], ["Such as 12%.", "Comme 12 %.", "Como 12 %."]],
spans: [["How many periods", "Combien de p\xE9riodes", "Cu\xE1ntos periodos"], ["8 for eight years.", "8 pour huit ans.", "8 para ocho a\xF1os."]],
fromamt: [["The amount at first", "Le montant au d\xE9but", "El importe al principio"], ["What it starts as.", "Ce qu\u2019il est au d\xE9part.", "Lo que es al empezar."]],
toamt: [["The amount at last", "Le montant \xE0 la fin", "El importe al final"], ["What it becomes.", "Ce qu\u2019il devient.", "En lo que se convierte."]],
rates: [["The rates", "Les taux", "Los tipos"], ["One for each period, in order.", "Un par p\xE9riode, dans l\u2019ordre.", "Uno por periodo, en orden."]],
piecesof: [["Parts of how many", "Des fractions de combien", "Fracciones de cu\xE1nto"], ["16 for sixteenths, 32 for thirty-seconds.", "16 pour des seizi\xE8mes, 32 pour des trente-deuxi\xE8mes.", "16 para dieciseisavos, 32 para treintaidosavos."]],
lowest: [["The smallest it may be", "Le plus petit possible", "El menor posible"], ["A whole number, such as 1.", "Un nombre entier, comme 1.", "Un n\xFAmero entero, como 1."]],
highest: [["The largest it may be", "Le plus grand possible", "El mayor posible"], ["A whole number, such as 100.", "Un nombre entier, comme 100.", "Un n\xFAmero entero, como 100."]],
firstpow: [["The first power", "La premi\xE8re puissance", "La primera potencia"], ["0 or 1 most of the time.", "0 ou 1 le plus souvent.", "0 o 1 casi siempre."]],
steppow: [["How much each next power adds", "De combien monte chaque puissance", "Cu\xE1nto sube cada potencia"], ["1 for every power, 2 for every second one.", "1 pour chaque puissance, 2 pour une sur deux.", "1 para cada potencia, 2 para una de cada dos."]],
factors: [["The factors", "Les facteurs", "Los factores"], ["One for each power, in order.", "Un par puissance, dans l\u2019ordre.", "Uno por potencia, en orden."]],
outof: [["How many there are", "Combien il y en a", "Cu\xE1ntos hay"], ["Such as 8 people.", "Comme 8 personnes.", "Como 8 personas."]],
chosen: [["How many are chosen", "Combien on en choisit", "Cu\xE1ntos se eligen"], ["Such as 2 of them.", "Comme 2 d\u2019entre elles.", "Como 2 de ellas."]],
kindall: [["Which working out", "Quel calcul", "Qu\xE9 c\xE1lculo"], ["9 for a sum, 1 for an average, 14 for the largest.", "9 pour une somme, 1 pour une moyenne, 14 pour le plus grand.", "9 para una suma, 1 para un promedio, 14 para el mayor."]],
passby: [["What to pass by", "Ce qu\u2019il faut ignorer", "Qu\xE9 pasar por alto"], ["6 for errors, 5 for hidden rows, 7 for both.", "6 pour les erreurs, 5 pour les lignes masqu\xE9es, 7 pour les deux.", "6 para errores, 5 para filas ocultas, 7 para ambos."]],
otherway: [["The other way below zero", "L\u2019autre sens sous z\xE9ro", "El otro sentido bajo cero"], ["1 to turn it round for figures below zero.", "1 pour l\u2019inverser pour les chiffres sous z\xE9ro.", "1 para invertirlo en las cifras bajo cero."]],
short: [["How short", "\xC0 quel point court", "Cu\xE1n corto"], ["0 as it is taught, 4 the shortest.", "0 comme on l\u2019apprend, 4 le plus court.", "0 como se ense\xF1a, 4 el m\xE1s corto."]],
howmany: [["How many digits there are", "Combien de chiffres existent", "Cu\xE1ntas cifras hay"], ["2 for 0 and 1, 16 for 0 to F.", "2 pour 0 et 1, 16 pour 0 \xE0 F.", "2 para 0 y 1, 16 para 0 a F."]],
atleast: [["How long at the least", "Quelle longueur au moins", "Qu\xE9 longitud como m\xEDnimo"], ["Filled up with 0 at the front.", "Compl\xE9t\xE9e par des 0 au d\xE9but.", "Completada con 0 al principio."]],
unitfrom: [["The unit it is in", "Son unit\xE9", "Su unidad"], ['In quotes: "mi", "lbm", "F".', 'Entre guillemets : "mi", "lbm", "F".', 'Entre comillas: "mi", "lbm", "F".']],
unitto: [["The unit you want", "L\u2019unit\xE9 voulue", "La unidad deseada"], ['In quotes: "km", "kg", "C".', 'Entre guillemets : "km", "kg", "C".', 'Entre comillas: "km", "kg", "C".']],
angle: [["The angle", "L\u2019angle", "El \xE1ngulo"], ["In radians: RADIANS turns degrees into them.", "En radians : RADIANS y convertit les degr\xE9s.", "En radianes: RADIANS convierte los grados."]],
ratio: [["The figure", "Le chiffre", "La cifra"], ["From -1 to 1.", "De -1 \xE0 1.", "De -1 a 1."]],
acrossx: [["How far across", "\xC0 quelle distance de c\xF4t\xE9", "A qu\xE9 distancia de lado"], ["Below zero to the left.", "Sous z\xE9ro vers la gauche.", "Bajo cero hacia la izquierda."]],
upy: [["How far up", "\xC0 quelle hauteur", "A qu\xE9 altura"], ["Below zero downward.", "Sous z\xE9ro vers le bas.", "Bajo cero hacia abajo."]],
nosep: [["Without a sign between thousands", "Sans signe entre les milliers", "Sin signo entre los miles"], ["TRUE for 1234.5, FALSE for 1,234.5.", "TRUE pour 1234.5, FALSE pour 1,234.5.", "TRUE para 1234.5, FALSE para 1,234.5."]],
anycode: [["The number of the sign", "Le num\xE9ro du signe", "El n\xFAmero del signo"], ["A number, such as 9733.", "Un nombre, comme 9733.", "Un n\xFAmero, como 9733."]],
quotes: [["With quotes round words", "Avec des guillemets autour des mots", "Con comillas en las palabras"], ["1 to put them, 0 to leave them out.", "1 pour les mettre, 0 pour les omettre.", "1 para ponerlas, 0 para omitirlas."]],
shape: [["The pattern", "Le mod\xE8le", "El patr\xF3n"], ["In quotes: [0-9] a digit, [A-Z] a capital, + one or more.", "Entre guillemets : [0-9] un chiffre, [A-Z] une majuscule, + un ou plusieurs.", "Entre comillas: [0-9] una cifra, [A-Z] una may\xFAscula, + uno o m\xE1s."]],
whichparts: [["Which part to take", "Quelle partie prendre", "Qu\xE9 parte tomar"], ["0 for the first that fits, 1 for all, 2 for what stands in brackets.", "0 pour le premier trouv\xE9, 1 pour tous, 2 pour ce qui est entre parenth\xE8ses.", "0 para el primero que cumple, 1 para todos, 2 para lo que est\xE1 entre par\xE9ntesis."]],
nthor: [["Which of them", "Lequel d\u2019entre eux", "Cu\xE1l de ellos"], ["0 for all, 1 for the first, -1 for the last.", "0 pour tous, 1 pour le premier, -1 pour le dernier.", "0 para todos, 1 para el primero, -1 para el \xFAltimo."]],
whichtab: [["Which tab", "Quel onglet", "Qu\xE9 pesta\xF1a"], ["Its name in quotes; this one when it is left out.", "Son nom entre guillemets ; celui-ci si ce n\u2019est pas donn\xE9.", "Su nombre entre comillas; esta si no se indica."]],
about: [["What to tell", "Ce qu\u2019il faut dire", "Qu\xE9 decir"], ['In quotes: "address", "row", "col", "contents" or "type".', 'Entre guillemets : "address", "row", "col", "contents" ou "type".', 'Entre comillas: "address", "row", "col", "contents" o "type".']],
list: [["The list", "La liste", "La lista"], ["All its cells, with the row of headings.", "Toutes ses cellules, avec la ligne d\u2019en-t\xEAtes.", "Todas sus celdas, con la fila de encabezados."]],
incol: [["Which of its columns", "Laquelle de ses colonnes", "Cu\xE1l de sus columnas"], ["Its heading in quotes, or its number.", "Son en-t\xEAte entre guillemets, ou son num\xE9ro.", "Su encabezado entre comillas, o su n\xFAmero."]],
asks: [["The conditions", "Les conditions", "Las condiciones"], ["A heading with what it must be under it, such as F1:F2.", "Un en-t\xEAte avec, dessous, ce qu\u2019il doit \xEAtre, comme F1:F2.", "Un encabezado con lo que debe ser debajo, como F1:F2."]],
rowslist: [["The list", "La liste", "La lista"], ["Its cells, such as A2:C9, or A:C for whole columns.", "Ses cellules, comme A2:C9, ou A:C pour des colonnes enti\xE8res.", "Sus celdas, como A2:C9, o A:C para columnas enteras."]],
keep: [["Which rows to keep", "Quelles lignes garder", "Qu\xE9 filas conservar"], ["A question asked of a column as long as the list, such as B2:B9>10.", "Une question pos\xE9e \xE0 une colonne aussi longue que la liste, comme B2:B9>10.", "Una pregunta a una columna tan larga como la lista, como B2:B9>10."]],
none: [["What to show when none is left", "Ce qu\u2019il faut afficher s\u2019il n\u2019en reste aucune", "Qu\xE9 mostrar cuando no queda ninguna"], ['Words in quotes, such as "None"; #CALC! when it is left out.', 'Des mots entre guillemets, comme "None" ; #CALC! si rien n\u2019est donn\xE9.', 'Palabras entre comillas, como "None"; #CALC! si no se indica.']],
bycol: [["Which column to order by", "Selon quelle colonne trier", "Por qu\xE9 columna ordenar"], ["A number: 1 is the first column of the list.", "Un nombre : 1 est la premi\xE8re colonne de la liste.", "Un n\xFAmero: 1 es la primera columna de la lista."]],
updown: [["Up or down", "Croissant ou d\xE9croissant", "Ascendente o descendente"], ["1 for the smallest first, -1 for the largest first.", "1 pour le plus petit d\u2019abord, -1 pour le plus grand d\u2019abord.", "1 para la menor primero, -1 para la mayor primero."]],
sideways: [["Rows or columns", "Lignes ou colonnes", "Filas o columnas"], ["FALSE goes down the rows, TRUE across the columns.", "FALSE suit les lignes, TRUE les colonnes.", "FALSE recorre las filas, TRUE las columnas."]],
orderby: [["The column to order by", "La colonne qui donne l\u2019ordre", "La columna que da el orden"], ["As long as the list, inside it or beside it.", "Aussi longue que la liste, dedans ou \xE0 c\xF4t\xE9.", "Tan larga como la lista, dentro o al lado."]],
single: [["Only what stands once", "Seulement ce qui est unique", "Solo lo que est\xE1 una vez"], ["TRUE leaves out everything that stands twice.", "TRUE \xE9carte tout ce qui appara\xEEt deux fois.", "TRUE deja fuera todo lo que aparece dos veces."]],
high: [["How many rows", "Combien de lignes", "Cu\xE1ntas filas"], ["A number of rows to fill.", "Un nombre de lignes \xE0 remplir.", "Un n\xFAmero de filas que llenar."]],
colsmany: [["How many columns", "Combien de colonnes", "Cu\xE1ntas columnas"], ["A number of columns to fill; 1 when it is left out.", "Un nombre de colonnes \xE0 remplir ; 1 si rien n\u2019est donn\xE9.", "Un n\xFAmero de columnas que llenar; 1 si no se indica."]],
firstno: [["The first number", "Le premier nombre", "El primer n\xFAmero"], ["Where to begin; 1 when it is left out.", "O\xF9 commencer ; 1 si rien n\u2019est donn\xE9.", "D\xF3nde empezar; 1 si no se indica."]],
step: [["The step", "Le pas", "El paso"], ["How much each number is more than the last.", "De combien chaque nombre d\xE9passe le pr\xE9c\xE9dent.", "Cu\xE1nto supera cada n\xFAmero al anterior."]],
endrows: [["How many rows", "Combien de lignes", "Cu\xE1ntas filas"], ["3 counts from the top, -3 from the bottom.", "3 compte depuis le haut, -3 depuis le bas.", "3 cuenta desde arriba, -3 desde abajo."]],
endcols: [["How many columns", "Combien de colonnes", "Cu\xE1ntas columnas"], ["2 counts from the left, -2 from the right.", "2 compte depuis la gauche, -2 depuis la droite.", "2 cuenta desde la izquierda, -2 desde la derecha."]],
whichno: [["Which one", "Laquelle", "Cu\xE1l"], ["Its number: 1 the first, -1 the last.", "Son num\xE9ro : 1 la premi\xE8re, -1 la derni\xE8re.", "Su n\xFAmero: 1 la primera, -1 la \xFAltima."]],
leave: [["What to leave out", "Ce qu\u2019il faut \xE9carter", "Qu\xE9 dejar fuera"], ["0 nothing, 1 empty cells, 2 errors, 3 both.", "0 rien, 1 les cellules vides, 2 les erreurs, 3 les deux.", "0 nada, 1 celdas vac\xEDas, 2 errores, 3 ambas."]],
bycols: [["Column by column", "Colonne par colonne", "Columna a columna"], ["TRUE goes down each column first; FALSE along each row.", "TRUE suit d\u2019abord chaque colonne ; FALSE chaque ligne.", "TRUE recorre primero cada columna; FALSE cada fila."]],
line: [["The line of cells", "La suite de cellules", "La serie de celdas"], ["One row or one column, such as A2:A9.", "Une ligne ou une colonne, comme A2:A9.", "Una fila o una columna, como A2:A9."]],
fold: [["How many in each", "Combien dans chacune", "Cu\xE1ntas en cada una"], ["A number: where the line is folded.", "Un nombre : l\xE0 o\xF9 la suite est repli\xE9e.", "Un n\xFAmero: donde se pliega la serie."]],
fill: [["What to put in empty places", "Ce qu\u2019il faut mettre dans les places vides", "Qu\xE9 poner en los lugares vac\xEDos"], ["Words in quotes or a figure; #N/A when it is left out.", "Des mots entre guillemets ou un chiffre ; #N/A si rien n\u2019est donn\xE9.", "Palabras entre comillas o una cifra; #N/A si no se indica."]],
newrows: [["Rows in all", "Lignes en tout", "Filas en total"], ["At least as many as the list has.", "Au moins autant que la liste en a.", "Al menos tantas como tiene la lista."]],
newcols: [["Columns in all", "Colonnes en tout", "Columnas en total"], ["At least as many as the list has.", "Au moins autant que la liste en a.", "Al menos tantas como tiene la lista."]],
signdown: [["The sign that begins a new row", "Le signe qui ouvre une nouvelle ligne", "El signo que abre una fila nueva"], ['A sign in quotes, such as ";".', 'Un signe entre guillemets, comme ";".', 'Un signo entre comillas, como ";".']],
limits: [["The upper limits", "Les limites sup\xE9rieures", "Los l\xEDmites superiores"], ["A column with the largest figure of each range.", "Une colonne avec le plus grand chiffre de chaque tranche.", "Una columna con la cifra mayor de cada tramo."]],
knowny: [["The figures known", "Les chiffres connus", "Las cifras conocidas"], ["What was measured, such as sales a month.", "Ce qui a \xE9t\xE9 mesur\xE9, comme les ventes par mois.", "Lo que se midi\xF3, como las ventas al mes."]],
knownx: [["What they go with", "Ce \xE0 quoi ils r\xE9pondent", "A qu\xE9 corresponden"], ["Figures as many as the first; 1, 2, 3 when left out.", "Autant de chiffres que les premiers ; 1, 2, 3 si rien n\u2019est donn\xE9.", "Tantas cifras como las primeras; 1, 2, 3 si no se indica."]],
newfigs: [["The new figures", "Les nouveaux chiffres", "Las cifras nuevas"], ["What to say the answer for, such as months 13 to 15.", "Ce dont on veut la r\xE9ponse, comme les mois 13 \xE0 15.", "Para qu\xE9 dar la respuesta, como los meses 13 a 15."]],
freebase: [["Begins anywhere", "D\xE9part libre", "Inicio libre"], ["FALSE makes the line begin at 0.", "FALSE fait partir la droite de 0.", "FALSE hace que la recta empiece en 0."]],
facts: [["With its facts", "Avec ses mesures", "Con sus datos"], ["TRUE adds how well the line fits, in rows under it.", "TRUE ajoute la qualit\xE9 de l\u2019ajustement, dans des lignes en dessous.", "TRUE a\xF1ade lo bien que se ajusta la recta, en filas debajo."]],
own: [["A name", "Un nom", "Un nombre"], ["A word of your own, such as total.", "Un mot \xE0 vous, comme total.", "Una palabra suya, como total."]],
stands: [["What it stands for", "Ce qu\u2019il repr\xE9sente", "Lo que representa"], ["Cells, a figure or a formula.", "Des cellules, un chiffre ou une formule.", "Celdas, una cifra o una f\xF3rmula."]],
work: [["What to work out", "Ce qu\u2019il faut calculer", "Qu\xE9 calcular"], ["A formula that uses the names before it.", "Une formule qui emploie les noms qui pr\xE9c\xE8dent.", "Una f\xF3rmula que usa los nombres anteriores."]],
fun: [["The function", "La fonction", "La funci\xF3n"], ["SUM, COUNT and so on, or one of your own: LAMBDA(x,x*2).", "SUM, COUNT, etc., ou une \xE0 vous : LAMBDA(x,x*2).", "SUM, COUNT, etc., o una propia: LAMBDA(x,x*2)."]],
seed: [["What to begin with", "Par quoi commencer", "Con qu\xE9 empezar"], ['A figure such as 0, or "" for words.', 'Un chiffre comme 0, ou "" pour des mots.', 'Una cifra como 0, o "" para palabras.']],
groups: [["What to group by", "Selon quoi regrouper", "Por qu\xE9 agrupar"], ["One column or several, such as A2:A9.", "Une colonne ou plusieurs, comme A2:A9.", "Una columna o varias, como A2:A9."]],
acrossby: [["What to put across", "Quoi mettre en colonnes", "Qu\xE9 poner en columnas"], ["One column or several, as long as the first.", "Une colonne ou plusieurs, aussi longues que la premi\xE8re.", "Una columna o varias, tan largas como la primera."]],
heads: [["The headings", "Les en-t\xEAtes", "Los encabezados"], ["0 there are none, 1 there are, 3 there are and they show.", "0 il n\u2019y en a pas, 1 il y en a, 3 il y en a et ils s\u2019affichent.", "0 no hay, 1 hay, 3 hay y se muestran."]],
totals: [["The totals", "Les totaux", "Los totales"], ["0 none, 1 one at the foot, 2 also in between; -1 and -2 at the top.", "0 aucun, 1 un en bas, 2 aussi entre les groupes ; -1 et -2 en haut.", "0 ninguno, 1 uno al pie, 2 tambi\xE9n entre los grupos; -1 y -2 arriba."]],
sorted: [["The order", "L\u2019ordre", "El orden"], ["The number of a column, below zero the other way round.", "Le num\xE9ro d\u2019une colonne, sous z\xE9ro dans l\u2019autre sens.", "El n\xFAmero de una columna, bajo cero al rev\xE9s."]],
tabled: [["As a table", "Comme un tableau", "Como tabla"], ["1 orders every column by itself, with no totals in between.", "1 trie chaque colonne pour elle-m\xEAme, sans totaux entre les groupes.", "1 ordena cada columna por s\xED misma, sin totales entre los grupos."]],
against: [["Shares of what", "Des parts de quoi", "Partes de qu\xE9"], ["For PERCENTOF: 0 its column, 1 its row, 2 everything.", "Pour PERCENTOF : 0 sa colonne, 1 sa ligne, 2 le tout.", "Para PERCENTOF: 0 su columna, 1 su fila, 2 todo."]],
allfigs: [["All the figures", "Tous les chiffres", "Todas las cifras"], ["What the share is of.", "Ce dont on prend la part.", "De qu\xE9 se toma la parte."]],
wholefig: [["Whole numbers", "Nombres entiers", "N\xFAmeros enteros"], ["TRUE for whole numbers alone.", "TRUE pour des nombres entiers seulement.", "TRUE solo para n\xFAmeros enteros."]],
values: [["The figures to add up", "Les chiffres \xE0 additionner", "Las cifras que sumar"], ["One column or several, as long as the one it groups by.", "Une colonne ou plusieurs, aussi longues que celle du regroupement.", "Una columna o varias, tan largas como la que agrupa."]]
};
var IFS = "figs (look test)*";
var ONE = "fig";
var W = "words";
var HOW_PARTS = {
SUM: "figs*",
AVERAGE: "figs*",
MIN: "figs*",
MAX: "figs*",
COUNT: "figs*",
COUNTA: "cells*",
IF: "cond then other?",
AND: "cond*",
OR: "cond*",
ROUND: "fig dec?",
ABS: ONE,
SUMIF: "look test figs?",
COUNTIF: "look test",
AVERAGEIF: "look test figs?",
IFERROR: "try inst",
VLOOKUP: "key table nth near?",
XLOOKUP: "key where bring inst? way? side?",
INDEX: "cells rown coln?",
MATCH: "key where way?",
TEXT: "fig form",
CONCAT: "words*",
LEFT: "words many?",
RIGHT: "words many?",
MID: "words from many",
LEN: W,
TODAY: "",
DATE: "year month day",
ROUNDUP: "fig dec?",
ROUNDDOWN: "fig dec?",
INT: ONE,
MOD: "fig by",
POWER: "fig pow",
SQRT: ONE,
MEDIAN: "figs*",
PRODUCT: "figs*",
COUNTBLANK: "cells*",
NOT: "cond",
IFS: "(cond then)*",
ISBLANK: "any",
ISNUMBER: "any",
ISTEXT: "any",
TRIM: W,
UPPER: W,
LOWER: W,
PROPER: W,
SUBSTITUTE: "words old new nthone?",
FIND: "piece words start?",
VALUE: W,
TEXTJOIN: "sep skip words*",
YEAR: "date",
MONTH: "date",
DAY: "date",
WEEKDAY: "date week?",
DAYS: "last first",
DATEDIF: "first last unit",
EDATE: "date months",
EOMONTH: "date months",
SUMIFS: IFS,
COUNTIFS: "(look test)*",
AVERAGEIFS: IFS,
RANK: "fig among order?",
MAXIFS: IFS,
MINIFS: IFS,
SUMPRODUCT: "cols*",
SUBTOTAL: "kind figs*",
LARGE: "figs place",
SMALL: "figs place",
PERCENTILE: "figs share",
QUARTILE: "figs quarter",
MODE: "figs*",
STDEV: "figs*",
"STDEV.S": "figs*",
STDEVP: "figs*",
"STDEV.P": "figs*",
VAR: "figs*",
"VAR.S": "figs*",
VARP: "figs*",
"VAR.P": "figs*",
GEOMEAN: "figs*",
IFNA: "try inst",
SWITCH: "value (is show)* rest?",
CHOOSE: "num choice*",
XOR: "cond*",
ISERROR: "any",
ISNA: "any",
ISEVEN: ONE,
ISODD: ONE,
NA: "",
HLOOKUP: "key tableh nthrow near?",
LOOKUP: "key where bring?",
ROW: "any?",
COLUMN: "any?",
ROWS: "cells",
COLUMNS: "cells",
CEILING: "fig mult",
FLOOR: "fig mult",
MROUND: "fig mult",
TRUNC: "fig dec?",
SIGN: ONE,
EVEN: ONE,
ODD: ONE,
EXP: ONE,
LN: ONE,
LOG10: ONE,
LOG: "fig base?",
PI: "",
SEARCH: "piece words start?",
REPLACE: "words from many new",
EXACT: "words words",
REPT: "words times",
CHAR: "code",
CODE: W,
CLEAN: W,
TEXTBEFORE: "words sign which? caps? ends? inst?",
TEXTAFTER: "words sign which? caps? ends? inst?",
NUMBERVALUE: "words point? thou?",
NOW: "",
TIME: "hour min sec",
HOUR: "clock",
MINUTE: "clock",
SECOND: "clock",
WEEKNUM: "date week?",
ISOWEEKNUM: "date",
WORKDAY: "date wdays hol?",
NETWORKDAYS: "first last hol?",
PMT: "rate pays loan left? when?",
PV: "rate pays pay left? when?",
FV: "rate pays pay loan? when?",
NPER: "rate pay loan left? when?",
RATE: "pays pay loan left? when? guess?",
NPV: "rate flows*",
IRR: "flows guess?",
XMATCH: "key where way? side?",
OFFSET: "base down across tall? wide?",
INDIRECT: "addr letters?",
ADDRESS: "rowno colno held? letters? tab?",
AREAS: "cells",
FORMULATEXT: "any",
HYPERLINK: "link name?",
AVERAGEA: "cells*",
MAXA: "cells*",
MINA: "cells*",
STDEVA: "cells*",
VARA: "cells*",
"MODE.SNGL": "figs*",
"RANK.EQ": "fig among order?",
"RANK.AVG": "fig among order?",
"PERCENTILE.INC": "figs share",
"PERCENTILE.EXC": "figs share",
"QUARTILE.INC": "figs quarter",
"QUARTILE.EXC": "figs quarter",
PERCENTRANK: "figs fig digits?",
"PERCENTRANK.INC": "figs fig digits?",
"PERCENTRANK.EXC": "figs fig digits?",
CORREL: "cola colb",
PEARSON: "cola colb",
RSQ: "toldy fromx",
SLOPE: "toldy fromx",
INTERCEPT: "toldy fromx",
STEYX: "toldy fromx",
FORECAST: "newx toldy fromx",
"FORECAST.LINEAR": "newx toldy fromx",
"COVARIANCE.P": "cola colb",
"COVARIANCE.S": "cola colb",
COVAR: "cola colb",
TRIMMEAN: "figs trim",
HARMEAN: "figs*",
AVEDEV: "figs*",
DEVSQ: "figs*",
SKEW: "figs*",
KURT: "figs*",
STANDARDIZE: "fig mean spread",
"NORM.DIST": "fig mean spread sumup",
NORMDIST: "fig mean spread sumup",
"NORM.INV": "chance mean spread",
NORMINV: "chance mean spread",
"NORM.S.DIST": "zed sumup",
NORMSDIST: "zed",
"NORM.S.INV": "chance",
NORMSINV: "chance",
"CONFIDENCE.NORM": "doubt spread sample",
CONFIDENCE: "doubt spread sample",
"BINOM.DIST": "hits tries luck sumup",
BINOMDIST: "hits tries luck sumup",
"POISSON.DIST": "hits usual sumup",
POISSON: "hits usual sumup",
DATEVALUE: "words",
TIMEVALUE: "words",
DAYS360: "first last europe?",
YEARFRAC: "first last basis?",
"NETWORKDAYS.INTL": "first last freedays? hol?",
"WORKDAY.INTL": "date wdays freedays? hol?",
IPMT: "rate whichpay pays loan left? when?",
PPMT: "rate whichpay pays loan left? when?",
CUMIPMT: "rate pays loan frompay topay when",
CUMPRINC: "rate pays loan frompay topay when",
SLN: "cost worth life",
SYD: "cost worth life period",
DB: "cost worth life period firstm?",
DDB: "cost worth life period pace?",
VDB: "cost worth life begin end pace? hold?",
EFFECT: "yearly often",
NOMINAL: "yearly often",
XNPV: "yearly flows ondays",
XIRR: "flows ondays guess?",
MIRR: "flows lent again",
RRI: "spans fromamt toamt",
PDURATION: "rate fromamt toamt",
FVSCHEDULE: "fromamt rates",
DOLLARDE: "fig piecesof",
DOLLARFR: "fig piecesof",
RAND: "",
RANDBETWEEN: "lowest highest",
SUMSQ: "figs*",
SUMXMY2: "cola colb",
SUMX2MY2: "cola colb",
SUMX2PY2: "cola colb",
SERIESSUM: "fig firstpow steppow factors",
QUOTIENT: "fig by",
GCD: "figs*",
LCM: "figs*",
FACT: "fig",
COMBIN: "outof chosen",
COMBINA: "outof chosen",
PERMUT: "outof chosen",
AGGREGATE: "kindall passby figs*",
"CEILING.MATH": "fig mult? otherway?",
"FLOOR.MATH": "fig mult? otherway?",
ROMAN: "fig short?",
ARABIC: "words",
BASE: "fig howmany atleast?",
DECIMAL: "words howmany",
CONVERT: "fig unitfrom unitto",
SIN: "angle",
COS: "angle",
TAN: "angle",
ASIN: "ratio",
ACOS: "ratio",
ATAN: "fig",
ATAN2: "acrossx upy",
SINH: "fig",
COSH: "fig",
TANH: "fig",
RADIANS: "fig",
DEGREES: "angle",
SQRTPI: "fig",
CONCATENATE: "words*",
FIXED: "fig dec? nosep?",
DOLLAR: "fig dec?",
T: "any",
N: "any",
UNICHAR: "anycode",
UNICODE: "words",
VALUETOTEXT: "any quotes?",
ARRAYTOTEXT: "cells quotes?",
REGEXTEST: "words shape caps?",
REGEXEXTRACT: "words shape whichparts? caps?",
REGEXREPLACE: "words shape new nthor? caps?",
ENCODEURL: "words",
TRUE: "",
FALSE: "",
ISERR: "any",
ISLOGICAL: "any",
ISNONTEXT: "any",
ISFORMULA: "any",
ISREF: "any",
TYPE: "any",
"ERROR.TYPE": "any",
SHEET: "whichtab?",
SHEETS: "any?",
CELL: "about any?",
DSUM: "list incol asks",
DCOUNT: "list incol asks",
DCOUNTA: "list incol asks",
DAVERAGE: "list incol asks",
DMAX: "list incol asks",
DMIN: "list incol asks",
DGET: "list incol asks",
FILTER: "rowslist keep none?",
SORT: "rowslist bycol? updown? sideways?",
SORTBY: "rowslist (orderby updown?)*",
UNIQUE: "rowslist sideways? single?",
SEQUENCE: "high colsmany? firstno? step?",
TRANSPOSE: "rowslist",
TAKE: "rowslist endrows endcols?",
DROP: "rowslist endrows endcols?",
CHOOSECOLS: "rowslist whichno*",
CHOOSEROWS: "rowslist whichno*",
VSTACK: "rowslist*",
HSTACK: "rowslist*",
TOCOL: "cells leave? bycols?",
TOROW: "cells leave? bycols?",
WRAPROWS: "line fold fill?",
WRAPCOLS: "line fold fill?",
EXPAND: "rowslist newrows newcols? fill?",
TEXTSPLIT: "words sign signdown? skip? caps? fill?",
RANDARRAY: "high? colsmany? lowest? highest? wholefig?",
FREQUENCY: "figs limits",
"MODE.MULT": "figs*",
MMULT: "figs figs",
TREND: "knowny knownx? newfigs? freebase?",
GROWTH: "knowny knownx? newfigs? freebase?",
LINEST: "knowny knownx? freebase? facts?",
LET: "(own stands)* work",
LAMBDA: "own* work",
MAP: "rowslist* fun",
REDUCE: "seed rowslist fun",
SCAN: "seed rowslist fun",
BYROW: "rowslist fun",
BYCOL: "rowslist fun",
MAKEARRAY: "high colsmany fun",
ISOMITTED: "own",
GROUPBY: "groups values fun heads? totals? sorted? keep? tabled?",
PIVOTBY: "groups acrossby values fun heads? totals? sorted? totals? sorted? keep? against?",
PERCENTOF: "figs allfigs"
};
var HOW_MEND = {
qfew: ["Fill in what is missing between the brackets.", "Compl\xE9tez ce qui manque entre les parenth\xE8ses.", "Complete lo que falta entre los par\xE9ntesis."],
qmany: ["Take out what is too much between the brackets.", "Retirez ce qui est en trop entre les parenth\xE8ses.", "Quite lo que sobra entre los par\xE9ntesis."],
qrow: ["Ask for a smaller number, or choose more cells.", "Demandez un nombre plus petit, ou choisissez plus de cellules.", "Pida un n\xFAmero menor, o elija m\xE1s celdas."],
qcol: ["Ask for a smaller number, or choose more cells.", "Demandez un nombre plus petit, ou choisissez plus de cellules.", "Pida un n\xFAmero menor, o elija m\xE1s celdas."],
qwild3: ["Look at the spelling, or write 2 as its third part.", "V\xE9rifiez l\u2019orthographe, ou \xE9crivez 2 en troisi\xE8me partie.", "Revise la ortograf\xEDa, o escriba 2 como tercera parte."],
qpat: ["Write it with plain signs: [0-9] for a digit, [A-Z] for a capital, + for one or more.", "\xC9crivez-le avec des signes simples : [0-9] pour un chiffre, [A-Z] pour une majuscule, + pour un ou plusieurs.", "Escr\xEDbalo con signos sencillos: [0-9] para una cifra, [A-Z] para una may\xFAscula, + para uno o m\xE1s."],
qpatread: ["Look for a bracket that is not closed, or put \\ before a sign that stands for itself.", "Cherchez une parenth\xE8se non ferm\xE9e, ou mettez \\ devant un signe qui vaut pour lui-m\xEAme.", "Busque un par\xE9ntesis sin cerrar, o ponga \\ delante de un signo que vale por s\xED mismo."],
qpatlong: ["Make it shorter, or do it in two steps.", "Raccourcissez-le, ou proc\xE9dez en deux \xE9tapes.", "Ac\xF3rtelo, o h\xE1galo en dos pasos."],
qcells: ["Choose one cell, or put a function round them, such as SUM.", "Choisissez une cellule, ou mettez une fonction autour, comme SUM.", "Elija una celda, o ponga una funci\xF3n alrededor, como SUM."],
form: ["Write words in quotes, a figure as #,##0.00 and a date as dd/mm/yyyy.", "Mettez les mots entre guillemets, un chiffre comme #,##0.00 et une date comme dd/mm/yyyy.", "Ponga las palabras entre comillas, una cifra como #,##0.00 y una fecha como dd/mm/yyyy."],
"#REF!": ["Choose that part of the formula again.", "Choisissez \xE0 nouveau cette partie de la formule.", "Elija de nuevo esa parte de la f\xF3rmula."],
"#DIV/0!": ["Look at the cell it divides by: it is empty or holds 0.", "Regardez la cellule par laquelle elle divise : elle est vide ou contient 0.", "Mire la celda entre la que divide: est\xE1 vac\xEDa o contiene 0."],
"#NAME?": ['Look at the spelling, and put words in quotes: "North".', 'V\xE9rifiez l\u2019orthographe, et mettez les mots entre guillemets : "Nord".', 'Revise la ortograf\xEDa y ponga las palabras entre comillas: "Norte".'],
"#VALUE!": ["Choose a column of figures, or correct the cell that holds words.", "Choisissez une colonne de chiffres, ou corrigez la cellule qui contient des mots.", "Elija una columna de cifras, o corrija la celda que contiene palabras."],
"#N/A": ["Look at the spelling: both places must write it the same way.", "V\xE9rifiez l\u2019orthographe : les deux endroits doivent l\u2019\xE9crire de la m\xEAme fa\xE7on.", "Revise la ortograf\xEDa: los dos sitios deben escribirlo igual."],
"#NUM!": ["Look at the figures it is given: one may be far too large, or below zero where it cannot be.", "Regardez les chiffres donn\xE9s : l\u2019un est peut-\xEAtre bien trop grand, ou sous z\xE9ro l\xE0 o\xF9 c\u2019est impossible.", "Mire las cifras que recibe: una puede ser demasiado grande, o estar bajo cero donde no puede."],
"#CYCLE!": ["Choose a cell the formula does not read, in an empty column.", "Choisissez une cellule que la formule ne lit pas, dans une colonne vide.", "Elija una celda que la f\xF3rmula no lea, en una columna vac\xEDa."],
"#ERROR!": ["Look for a bracket that is not closed, or a comma that is missing.", "Cherchez une parenth\xE8se non ferm\xE9e, ou une virgule qui manque.", "Busque un par\xE9ntesis sin cerrar, o una coma que falta."],
qcell: ["Empty that cell, or move the formula to a free place.", "Videz cette cellule, ou placez la formule \xE0 un endroit libre.", "Vac\xEDe esa celda, o lleve la f\xF3rmula a un lugar libre."],
qmerge: ["Split the merged cell, or move the formula to a free place.", "S\xE9parez la cellule fusionn\xE9e, ou placez la formule \xE0 un endroit libre.", "Separe la celda combinada, o lleve la f\xF3rmula a un lugar libre."],
qlies: ["Move one of the two formulas to a free place.", "Placez l\u2019une des deux formules \xE0 un endroit libre.", "Lleve una de las dos f\xF3rmulas a un lugar libre."],
qfoot: ["Add rows over the Total row, or move the formula.", "Ajoutez des lignes au-dessus de la ligne Total, ou d\xE9placez la formule.", "A\xF1ada filas sobre la fila Total, o mueva la f\xF3rmula."],
qroom: ["Add the rows or columns that are missing, or move the formula.", "Ajoutez les lignes ou colonnes qui manquent, ou d\xE9placez la formule.", "A\xF1ada las filas o columnas que faltan, o mueva la f\xF3rmula."],
qnorow: ["Look at the test, or say what to show when nothing is left.", "V\xE9rifiez le test, ou dites quoi afficher quand il ne reste rien.", "Revise la condici\xF3n, o diga qu\xE9 mostrar cuando no queda nada."],
qbefore: ["Open its cell and press Enter.", "Ouvrez sa cellule et appuyez sur Entr\xE9e.", "Abra su celda y pulse Intro."],
qname: ["Choose a word of your own, such as total.", "Choisissez un mot \xE0 vous, comme total.", "Elija una palabra suya, como total."],
qlambda: ["Put its parts in brackets after it, or give it to MAP.", "Mettez ses parties entre parenth\xE8ses apr\xE8s elle, ou donnez-la \xE0 MAP.", "Ponga sus partes entre par\xE9ntesis despu\xE9s, o d\xE9sela a MAP."],
qhash: ["Name the cell that holds the formula.", "Nommez la cellule qui contient la formule.", "Nombre la celda que contiene la f\xF3rmula."],
qsides: ["Choose both from the same row to the same row.", "Choisissez les deux de la m\xEAme ligne \xE0 la m\xEAme ligne.", "Elija ambas de la misma fila a la misma fila."],
"#SPILL!": ["Empty the cells it needs, or move it to a free place.", "Videz les cellules dont elle a besoin, ou placez-la \xE0 un endroit libre.", "Vac\xEDe las celdas que necesita, o ll\xE9vela a un lugar libre."],
"#CALC!": ["Look at what it is given: nothing is left to show.", "V\xE9rifiez ce qu\u2019elle re\xE7oit : il ne reste rien \xE0 afficher.", "Mire lo que recibe: no queda nada que mostrar."]
};
var HOW_KIND = {
ask: ["Choose what is still open in the sentence, or press its column in the sheet.", "Choisissez ce qui est encore ouvert dans la phrase, ou cliquez sur sa colonne dans la feuille.", "Elija lo que a\xFAn est\xE1 abierto en la frase, o pulse su columna en la hoja."],
word1: ["1 row holds words, not figures: it is left out.", "1 ligne contient des mots, pas des chiffres : elle est laiss\xE9e de c\xF4t\xE9.", "1 fila tiene palabras, no cifras: se deja fuera."],
words: ["{n} rows hold words, not figures: they are left out.", "{n} lignes contiennent des mots, pas des chiffres : elles sont laiss\xE9es de c\xF4t\xE9.", "{n} filas tienen palabras, no cifras: se dejan fuera."],
row1: ["1 row holds words, not figures: it gets no answer.", "1 ligne contient des mots, pas des chiffres : elle n\u2019a pas de r\xE9ponse.", "1 fila tiene palabras, no cifras: no recibe respuesta."],
rows: ["{n} rows hold words, not figures: they get no answer.", "{n} lignes contiennent des mots, pas des chiffres : elles n\u2019ont pas de r\xE9ponse.", "{n} filas tienen palabras, no cifras: no reciben respuesta."],
nofig: ["This column holds words, not figures. Choose a column of figures.", "Cette colonne contient des mots, pas des chiffres. Choisissez une colonne de chiffres.", "Esta columna tiene palabras, no cifras. Elija una columna de cifras."],
norow: ["No row matches, so there is nothing to work with. Choose the value again from its list.", "Aucune ligne ne correspond : il n\u2019y a rien \xE0 calculer. Choisissez \xE0 nouveau la valeur dans sa liste.", "Ninguna fila coincide, as\xED que no hay nada que calcular. Elija otra vez el valor de su lista."],
lost: ["For those not found, look at the spelling: both lists must write it the same way.", "Pour celles non trouv\xE9es, v\xE9rifiez l\u2019orthographe : les deux listes doivent l\u2019\xE9crire de la m\xEAme fa\xE7on.", "Para las no encontradas, revise la ortograf\xEDa: las dos listas deben escribirlo igual."],
here: ["{at} holds something: it is replaced. To keep it, press an empty cell in the sheet first.", "{at} contient quelque chose : ce sera remplac\xE9. Pour le garder, cliquez d\u2019abord sur une cellule vide.", "{at} contiene algo: se reemplaza. Para conservarlo, pulse antes una celda vac\xEDa de la hoja."]
};
var HOW_ASKS = {
FILTER: "filter only keep matching filtrer garder correspondent filtrar quedarse",
SORT: "sort order trier tri classer ordenar orden",
SORTBY: "sort order trier tri classer ordenar orden",
UNIQUE: "unique distinct duplicates different doublons distincts sans duplicados distintos repetidos",
SEQUENCE: "series numbered suite serie numerar",
TRANSPOSE: "transpose turn swap retourner pivoter girar trasponer",
GROUPBY: "group subtotal pivot grouper regrouper agrupar",
PIVOTBY: "pivot crosstab croise dynamique dinamica cruzada",
TAKE: "first last top premieres dernieres primeras ultimas",
DROP: "skip without sauter omitir",
VSTACK: "stack append empiler apilar",
HSTACK: "stack accoler juntar",
LET: "variable nommer nombrar",
LAMBDA: "custom own propre propia",
RANDARRAY: "random chance hasard aleatoire azar aleatorio"
};
var HOW_MORE = [
["Formulas", "Formules", "F\xF3rmulas"],
["All formulas", "Toutes les formules", "Todas las f\xF3rmulas"],
["Back to the other cards", "Retour aux autres cartes", "Volver a las otras tarjetas"],
["How it works", "Comment \xE7a marche", "C\xF3mo funciona"],
["With your own numbers", "Avec vos propres chiffres", "Con sus propios n\xFAmeros"],
["Good to know:", "Bon \xE0 savoir :", "Conviene saber:"],
["What do you want to work out?", "Que voulez-vous calculer ?", "\xBFQu\xE9 quiere calcular?"],
["Say it in your words: total, how many, find", "Dites-le avec vos mots : total, combien, trouver", "D\xEDgalo con sus palabras: total, cu\xE1ntos, buscar"],
["Nothing by that word yet. Try \u201Ctotal\u201D, \u201Chow many\u201D or \u201Cfind\u201D.", "Rien pour ce mot. Essayez \xAB total \xBB, \xAB combien \xBB ou \xAB trouver \xBB.", "Nada con esa palabra. Pruebe \xABtotal\xBB, \xABcu\xE1ntos\xBB o \xABbuscar\xBB."],
["the answer", "la r\xE9ponse", "la respuesta"],
["for this row", "pour cette ligne", "para esta fila"],
["for this row; every row is shown in the sheet", "pour cette ligne ; chaque ligne est montr\xE9e dans la feuille", "para esta fila; todas se ven en la hoja"],
["for the first row; every row is shown in the sheet", "pour la premi\xE8re ligne ; chaque ligne est montr\xE9e dans la feuille", "para la primera fila; todas se ven en la hoja"],
["Written as", "S\u2019\xE9crit", "Se escribe"],
["Put it in", "La mettre dans", "Ponerla en"],
["Only in", "Seulement dans", "Solo en"],
["Fill the whole column", "Remplir toute la colonne", "Rellenar toda la columna"],
["Start again", "Recommencer", "Empezar de nuevo"],
["An example", "Un exemple", "Un ejemplo"],
["You may leave this out.", "Vous pouvez l\u2019omettre.", "Puede omitirlo."],
["You may give several.", "Vous pouvez en donner plusieurs.", "Puede dar varios."],
["This cell holds a formula written by hand. Change it in the bar over the sheet, or start again with what you want to work out.", "Cette cellule contient une formule \xE9crite \xE0 la main. Modifiez-la dans la barre au-dessus de la feuille, ou recommencez avec ce que vous voulez calculer.", "Esta celda contiene una f\xF3rmula escrita a mano. C\xE1mbiela en la barra sobre la hoja, o empiece de nuevo con lo que quiere calcular."],
["This formula uses:", "Cette formule utilise :", "Esta f\xF3rmula usa:"],
["yes", "oui", "s\xED"],
["no", "non", "no"],
["this list", "cette liste", "esta lista"],
["Press a part to fill it in: its cells can be pressed in the sheet.", "Appuyez sur une partie pour la remplir : ses cellules se choisissent dans la feuille.", "Pulse una parte para rellenarla: sus celdas se pueden pulsar en la hoja."],
["Multiply", "Produit", "Multiplicar"],
["Multiply, add, subtract or divide", "Multiplier, ajouter, soustraire ou diviser", "Multiplicar, sumar, restar o dividir"],
["Works out", "Calcule", "Calcula"],
["times", "fois", "por"],
["plus", "plus", "m\xE1s"],
["minus", "moins", "menos"],
["divided by", "divis\xE9 par", "dividido por"],
["The second figure", "Le second chiffre", "La segunda cifra"],
["The first figure", "Le premier chiffre", "La primera cifra"],
["What to do", "Que faire", "Qu\xE9 hacer"],
["This is the row of the headings: fill the whole column, or press a cell under it.", "C\u2019est la ligne des en-t\xEAtes : remplissez toute la colonne, ou cliquez sur une cellule en dessous.", "Es la fila de los encabezados: rellene toda la columna, o pulse una celda debajo."],
["What stands in this column now is replaced when you fill it.", "Ce qui se trouve dans cette colonne est remplac\xE9 quand vous la remplissez.", "Lo que hay en esta columna se reemplaza al rellenarla."],
["Or type how many", "Ou saisissez combien", "O escriba cu\xE1ntas"],
["Rounded", "Arrondi", "Redondeado"],
["Days", "Jours", "D\xEDas"]
];
var names = {
cutFhowSentencesPartsRemedies: { HOW_GROUPS, HOW_KINDS, HOW_CARDS, HOW_TAKES, HOW_PARTS, HOW_MEND, HOW_KIND, HOW_ASKS, HOW_MORE, howFormulasWork }
};
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/fhow-sentences-parts-remedies.ts", "carried": ["cutFhowSentencesPartsRemedies"], "dropped": [], "where": [] });
})();
(function(){"use strict";var a=typeof window!=="undefined"?window:globalThis,b=a.PORTAL.formula,c=a.PORTAL.cutFhowSentencesPartsRemedies;b.how=c.howFormulasWork({said:c,all:function(){return b.all;}});if(a.PORTAL.shell&&a.PORTAL.shell.lang&&a.PORTAL.shell.lang.more)a.PORTAL.shell.lang.more(b.how.list.said);})();
(function(){var c=window.PORTAL=window.PORTAL||{};function d(e,c,d){var b=document.createElement(e),a;for(a in c||{}){if(c[a]==null)continue;if(a==="text")b.textContent=c[a];else b.setAttribute(a,c[a]);}
(d||[]).forEach(function(a){if(a!=null)b.appendChild(a);});return b;}
var a={prev:["M15 6l-6 6 6 6"],next:["M9 6l6 6-6 6"],all:["M4 7h16","M4 12h16","M4 17h16"],add:["M12 5v14","M5 12h14"],name:["M5 7h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z","M7.5 10v4","M11 12h6"],copy:["M9 9h11v11H9z","M5 15H4V4h11v1"],out:["M6 6l12 12","M18 6L6 18"],left:["M19 12H5","M11 6l-6 6 6 6"],right:["M5 12h14","M13 6l6 6-6 6"],more:["M6 9l6 6 6-6"]};var b={id:"",at:0,name:""},f=500,e=1500;c.sheetTabs=function(g){var i=Array.isArray(g.tabs)?g.tabs:[],w=i.length>1,j=!!g.edit,x=g.icon;if(!w&&!(j&&g.add))return null;var m=function(g,c,f,e,b){var a=d("button",{type:"button",class:"ib stb-key"+(b?" "+b:""),title:c,"aria-label":c},[x(f)]);a.addEventListener("click",e);return a;};var o=j&&g.add?m(null,"Add a tab",a.add,function(){g.add();},"stb-add"):null;if(o)o.id="ds-tab-add";var n=d("div",{class:"stb",id:"ds-tabs"});if(!w){n.classList.add("stb-one");n.appendChild(o);return n;}
var h=d("div",{class:"wg-tabs stb-run",role:"tablist","aria-label":g.label||"Tabs"}),p={},k=false;var l=function(b){for(var a=0;a<i.length;a++)if(i[a].id===b)return a;return-1;};function name(a){if(!j||!g.rename||k)return;var b=p[a.id],d=b.querySelector(".stb-n");k=true;c.inplace.edit(d,{was:a.name,max:60,label:"Name of the tab",cls:"stb-in",id:"ds-tab-name",keep:function(c){var b=g.rename(a.id,c);if(b&&g.said)g.said(b);return!b;},empty:function(){if(g.said)g.said(c.inplace.needs(a.name));},done:function(){k=false;}});}
function r(b,f,h){var d=l(b.id),e=[g.rename?{id:"ds-tab-rename",ic:a.name,t:"Rename",key:"F2",fn:function(){name(b);}}:null,g.copy?{id:"ds-tab-copy",ic:a.copy,t:"Copy",fn:function(){g.copy(b.id);}}:null,g.move&&d>0?{id:"ds-tab-left",ic:a.left,t:"Move left",fn:function(){g.move(b.id,d-1);}}:null,g.move&&d<i.length-1?{id:"ds-tab-right",ic:a.right,t:"Move right",fn:function(){g.move(b.id,d+1);}}:null,g.out?{id:"ds-tab-out",ic:a.out,t:"Take out",bad:true,fn:function(){g.out(b.id);}}:null].filter(Boolean);if(e.length)c.menu.open({by:f,at:h||null,cls:"menu stb-menu",label:"The tab "+b.name,rows:e});}
i.forEach(function(a,i){var c=a.id===g.at,e=d("div",{class:"wg-tab stb-tab"+(c?" on":"")+(a.note?" stb-noted":""),role:"tab","aria-selected":c?"true":"false",tabindex:c?"0":"-1","data-tab":a.id,translate:"no",title:a.note?a.name+": "+a.note:a.name},[d("span",{class:"stb-n",text:a.name}),a.note?d("i",{class:"stb-note","aria-label":a.note}):null]);p[a.id]=e;h.appendChild(e);e.addEventListener("click",function(){if(k)return;var d=j&&b.id===a.id&&Date.now()-b.at<f,e=d&&!c&&b.stay;b=d?{id:"",at:Date.now(),name:c||e?"":a.id}:{id:a.id,at:Date.now(),name:""};if(d&&(c||e)){if(e&&g.said)g.said("");name(a);}else if(!c&&!d)b.stay=g.pick(a.id,false)===false;});if(j)e.addEventListener("contextmenu",function(b){b.preventDefault();r(a,e,{x:b.clientX,y:b.clientY});});});if(j&&g.move)c.reorder(h,{of:".stb-tab",key:function(a){return a.getAttribute("data-tab");},keys:function(a){return k?[]:[a.getAttribute("data-tab")];},order:function(c,b){var a=c.indexOf(b[0]);if(a>=0&&a!==l(b[0]))g.move(b[0],a);}});h.addEventListener("keydown",function(a){var c=a.target.closest?a.target.closest(".stb-tab"):null;if(!c||k||a.target!==c||a.altKey)return;var d=l(c.getAttribute("data-tab")),b=i[d],e=a.key==="ArrowRight"?d+1:a.key==="ArrowLeft"?d-1:a.key==="Home"?0:a.key==="End"?i.length-1:-2;if(a.key==="Enter"||a.key===" "){a.preventDefault();if(b.id!==g.at)g.pick(b.id,true);return;}
if(e>-2){a.preventDefault();var f=p[i[(e+i.length)%i.length].id];f.focus();f.scrollIntoView({block:"nearest",inline:"nearest"});return;}
if(!j)return;if(a.key==="F2"){a.preventDefault();name(b);}else if(a.key==="Delete"&&g.out){a.preventDefault();g.out(b.id);}
else if(a.key==="ContextMenu"||(a.key==="F10"&&a.shiftKey)){a.preventDefault();r(b,c);}});var v=m(null,"Tabs to the left",a.prev,function(){h.scrollBy({left:-Math.max(120,h.clientWidth*0.6),behavior:"smooth"});},"stb-arr"),u=m(null,"Tabs to the right",a.next,function(){h.scrollBy({left:Math.max(120,h.clientWidth*0.6),behavior:"smooth"});},"stb-arr");var s=m(null,"All tabs",a.all,function(){c.menu.open({by:s,cls:"menu stb-menu",label:"All tabs",rows:i.map(function(a){return{id:"ds-tab-go-"+a.id,t:a.name,own:true,on:a.id===g.at,role:"menuitemradio",fn:function(){if(a.id!==g.at)g.pick(a.id);}};})});},"stb-all");s.id="ds-tab-all";function t(){var a=h.scrollWidth>h.clientWidth+1;v.hidden=u.hidden=!a;if(a){v.disabled=h.scrollLeft<=0;u.disabled=h.scrollLeft+h.clientWidth>=h.scrollWidth-1;}}
h.addEventListener("scroll",t);if(window.ResizeObserver)new ResizeObserver(t).observe(h);var q=j&&(g.rename||g.copy||g.out||g.move)?m(null,"Change this tab",a.more,function(){var a=i[l(g.at)];if(a)r(a,q);},"stb-more"):null;if(q)q.id="ds-tab-more";[v,h,u,s,q,o].forEach(function(a){if(a)n.appendChild(a);});setTimeout(function(){var a=p[g.at];if(a&&h.scrollWidth>h.clientWidth)h.scrollLeft=Math.max(0,a.offsetLeft-(h.clientWidth-a.offsetWidth)/2);t();if(a&&g.focus&&a.isConnected)a.focus({preventScroll:true});if(a&&j&&b.name===g.at&&Date.now()-b.at<e){b={id:"",at:0,name:""};name(i[l(g.at)]);}},0);return n;};})();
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
var SORTCARD_WORDS = [
["Sort the rows", "Trier les lignes", "Ordenar las filas"],
["First by, then by", "D\u2019abord par, puis par", "Primero por, luego por"],
["Press a column below, or drag it here", "Appuyez sur une colonne ci-dessous, ou glissez-la ici", "Pulse una columna de abajo o arr\xE1strela aqu\xED"],
["No column", "Aucune colonne", "Ninguna columna"],
["My own order", "Mon propre ordre", "Mi propio orden"],
["My own order from its end to its beginning", "Mon propre ordre, de la fin au d\xE9but", "Mi propio orden, del final al principio"],
["Smallest first", "Le plus petit d\u2019abord", "El menor primero"],
["Oldest first", "Le plus ancien d\u2019abord", "El m\xE1s antiguo primero"],
["Take it off", "Retirer", "Quitar"],
["This column holds nothing yet", "Cette colonne ne contient encore rien", "Esta columna a\xFAn no contiene nada"],
["New, so it stands at the end:", "Nouveau, donc plac\xE9 \xE0 la fin :", "Nuevo, as\xED que est\xE1 al final:"],
["New, so they stand at the end:", "Nouveaux, donc plac\xE9s \xE0 la fin :", "Nuevos, as\xED que est\xE1n al final:"],
["A column stands in the list above.", "Une colonne se place dans la liste du dessus.", "Una columna va en la lista de arriba."],
["Its values stand in their own list.", "Ses valeurs ont leur propre liste.", "Sus valores tienen su propia lista."],
["Press a value first.", "Appuyez d\u2019abord sur une valeur.", "Pulse primero un valor."],
["Let my own order go", "Abandonner mon propre ordre", "Dejar mi propio orden"],
["column found", "colonne trouv\xE9e", "columna encontrada"],
["columns found", "colonnes trouv\xE9es", "columnas encontradas"],
["No column by that name.", "Aucune colonne de ce nom.", "Ninguna columna con ese nombre."],
["The rows as they came", "Les lignes telles quelles", "Las filas como vinieron"],
["Its order", "Son ordre", "Su orden"],
["An order by hand is for up to 200 different values. This column has more:", "Un ordre \xE0 la main va jusqu\u2019\xE0 200 valeurs diff\xE9rentes. Cette colonne en a plus :", "Un orden a mano admite hasta 200 valores distintos. Esta columna tiene m\xE1s:"],
["Sort by several columns\u2026", "Trier par plusieurs colonnes\u2026", "Ordenar por varias columnas\u2026"],
["By several", "Par plusieurs", "Por varias"],
["Rows sorted in your own order", "Lignes tri\xE9es dans votre propre ordre", "Filas en su propio orden"],
["Rows sorted in your own order, turned round", "Lignes tri\xE9es dans votre propre ordre, invers\xE9", "Filas en su propio orden, al rev\xE9s"],
["is new in", "est nouveau dans", "es nuevo en"],
["are new in", "sont nouveaux dans", "son nuevos en"],
[": it stands at the end of your own order.", " : il est \xE0 la fin de votre propre ordre.", ": est\xE1 al final de su propio orden."],
[": they stand at the end of your own order.", " : ils sont \xE0 la fin de votre propre ordre.", ": est\xE1n al final de su propio orden."],
["Saved views of these rows", "Vues enregistr\xE9es de ces lignes", "Vistas guardadas de estas filas"],
["This filter and this order, kept under a name", "Ce filtre et ce tri, gard\xE9s sous un nom", "Este filtro y esta forma de ordenar, guardados con un nombre"],
["Sort by one or several columns", "Trier par une ou plusieurs colonnes", "Ordenar por una o varias columnas"],
["Filter:", "Filtre :", "Filtro:"],
["Order:", "Ordre :", "Orden:"],
["Every row, in the order of the data", "Toutes les lignes, dans l\u2019ordre des donn\xE9es", "Todas las filas, en el orden de los datos"],
["A view keeps the filter and the order of these rows, for you, on this device. No row, no figure and no dashboard is changed by it.", "Une vue garde le filtre et l\u2019ordre de ces lignes, pour vous, sur cet appareil. Aucune ligne, aucun chiffre et aucun tableau de bord n\u2019en est chang\xE9.", "Una vista guarda el filtro y el orden de estas filas, para usted, en este dispositivo. Ninguna fila, cifra ni panel cambia por ella."],
["A part of this view is left out: its column or its values are not in the data any more.", "Une partie de cette vue est laiss\xE9e de c\xF4t\xE9 : sa colonne ou ses valeurs ne sont plus dans les donn\xE9es.", "Una parte de esta vista queda fuera: su columna o sus valores ya no est\xE1n en los datos."],
["Give the view a name first.", "Donnez d\u2019abord un nom \xE0 la vue.", "D\xE9 primero un nombre a la vista."],
["A data source keeps up to 24 views. Remove one first.", "Une source de donn\xE9es garde jusqu\u2019\xE0 24 vues. Retirez-en une d\u2019abord.", "Una fuente de datos guarda hasta 24 vistas. Quite una primero."],
["Leave it there", "Le laisser l\xE0", "Dejarlo ah\xED"],
["Leave them there", "Les laisser l\xE0", "Dejarlos ah\xED"],
["Put it in its place", "Le mettre \xE0 sa place", "Ponerlo en su lugar"],
["Put them in their place", "Les mettre \xE0 leur place", "Ponerlos en su lugar"]
];
var SORTCARD_FRAMES = [[/^Rows sorted by (\d+) columns$/, ["Lignes tri\xE9es par $1 colonnes", "Filas ordenadas por $1 columnas"]], [/^Level (\d+) of (\d+)$/, ["Niveau $1 sur $2", "Nivel $1 de $2"]]];
var names = { cutSortcardSentencesThreeLanguages: { SORTCARD_WORDS, SORTCARD_FRAMES } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sortcard-sentences-three-languages.ts", "carried": ["cutSortcardSentencesThreeLanguages"], "dropped": [], "where": [] });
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
var RUNS = [
["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"],
["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"],
["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"],
["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
["lunes", "martes", "mi\xE9rcoles", "jueves", "viernes", "s\xE1bado", "domingo"],
["janvier", "f\xE9vrier", "mars", "avril", "mai", "juin", "juillet", "ao\xFBt", "septembre", "octobre", "novembre", "d\xE9cembre"],
["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
];
function orderBegin(names2, P) {
var l = Array.from(new Set((names2 || []).map(String))).filter(function(t) {
return P.filters.bare(t) !== "";
}), low = function(t) {
return t.trim().toLowerCase().replace(/\.$/, "");
}, run = RUNS.filter(function(r) {
return l.length > 1 && l.every(function(t) {
return r.indexOf(low(t)) >= 0;
});
})[0];
if (run) return l.sort(function(a, b) {
return run.indexOf(low(a)) - run.indexOf(low(b));
});
var M = P.names.places([], l);
return l.sort(function(a, b) {
return M.get(a) - M.get(b);
});
}
function orderLaid(own, now, P) {
var l = orderBegin(now, P), has = new Set(l), had = new Set(own || []);
return { list: (own || []).filter(function(t) {
return has.has(t);
}).concat(l.filter(function(t) {
return !had.has(t);
})), fresh: l.filter(function(t) {
return !had.has(t);
}) };
}
function orderKept(list, own) {
var out = list.slice(), has = new Set(list), last = "";
(own || []).forEach(function(t) {
if (!has.has(t)) {
out.splice(last === "" ? 0 : out.indexOf(last) + 1, 0, t);
has.add(t);
}
last = t;
});
return out;
}
var names = { cutSortcardOrderBegunLaid: { orderBegin, orderLaid, orderKept } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sortcard-order-begun-laid.ts", "carried": ["cutSortcardOrderBegunLaid"], "dropped": [], "where": [] });
})();
PORTAL.sortcard=(function(){"use strict";var b=PORTAL,j=200,f={filters:{bare:function(a){return b.filters.bare(a);}},names:{places:function(a,c){return b.names.places(a,c);}}};function e(a){return PORTAL.cutSortcardOrderBegunLaid.orderBegin(a,f);}
function i(b,a){return PORTAL.cutSortcardOrderBegunLaid.orderLaid(b,a,f);}
function h(a,b){return PORTAL.cutSortcardOrderBegunLaid.orderKept.apply(this,arguments);}
/*app<*/
var a={drop:["M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"],grip:["M9 6h.01","M15 6h.01","M9 12h.01","M15 12h.01","M9 18h.01","M15 18h.01"],up:["M12 19V5","M6 11l6-6 6 6"],down:["M12 5v14","M6 13l6 6 6-6"],hand:["M4 6h2","M4 12h2","M4 18h2","M10 6h10","M10 12h10","M10 18h10"],turn:["M8 4v16","M4 16l4 4 4-4","M16 20V4","M12 8l4-4 4 4"],out:["M6 6l12 12","M18 6L6 18"],first:["M5 4h14","M12 20V9","M7 14l5-5 5 5"],last:["M5 20h14","M12 4v11","M7 10l5 5 5-5"],list:["M4 5h16v14H4z","M4 10h16","M9 10v9"],back:["M9 14L4 9l5-5","M4 9h10a6 6 0 0 1 0 12h-3"]};var g={text:[["up","A to Z",a.up],["down","Z to A",a.down],["own","My own order",a.hand],["turn","Turned round",a.turn,"My own order from its end to its beginning"]],num:[["up","Smallest first",a.up],["down","Largest first",a.down]],month:[["up","Oldest first",a.up],["down","Newest first",a.down]]};var d=null;function c(c){var a=b.shell&&b.shell.lang;return a&&a.t?a.t(c):c;}
function k(f){var s=f.heads(),l={},w={},o="",p="",q=null;s.forEach(function(a){l[a.id]=a;w[a.id]=f.dyes?f.dyes(a.id):[];});function k(){return f.levels().filter(function(a){return l[a[0]];});}
function u(){var b=k(),a=b.map(function(a){return String(a[0]);}).indexOf(o);return a>=0?a:b.length?0:-1;}
function m(){var b=k(),a=u();return a<0?null:b[a];}
function y(){var a=m();return a?l[a[0]].kind:"";}
function r(){var a=m();return a&&y()==="text"&&!a[2]&&f.own(a[0])?a[0]:null;}
function n(c){var a=f.order(c);if(!a&&f.why&&f.why()&&b.said)b.said.say(f.why(),{undo:false});t();return a;}
function t(){if(q)q.paint();if(d)d.sit();}
function x(a,c,d){a=a.slice();var b=a.splice(c,1)[0];a.splice(Math.max(0,Math.min(a.length,d)),0,b);return a;}
function z(b,c){var a=k();a.splice(c==null?a.length:c,0,[b,l[b].kind==="num"?-1:1,""]);o=String(b);n(a);}
function F(){var a=m(),b=a&&y()==="text"&&!a[2]&&f.own(a[0]);return!a||/^c:/.test(a[2])?"":b?(a[1]<0?"turn":"own"):a[1]<0?"down":"up";}
function D(b){var a=e(f.values(b)).length;return a>j&&!f.own(b)?a:0;}
function C(a){var c=k(),d=u(),b=c[d][0],g=f.own(b);c[d]=[b,a==="down"||a==="turn"?-1:1,(a==="up"||a==="down")&&g?"az":""];if((a==="own"||a==="turn")&&!g)f.keep(b,e(f.values(b)));n(c);}
function v(){var a=r();return a==null?{list:[],fresh:[]}:i(f.own(a),f.values(a));}
function B(b){var a=r();f.keep(a,h(b,f.own(a)));n(k());}
var A=function(a,b,c){return{ctl:"custom",key:a,wide:true,say:false,when:c,make:function(f,e){var c=document.createElement("p"),a=document.createElement("b"),d=document.createElement("span");c.className="srt-h";c.append(a,d);e(function(){var c=b();a.textContent=c[0];if(c[2])a.setAttribute("translate","no");d.textContent=c[1];});return c;}};};var E=[{ctl:"boxes",id:"srt-l",key:"l",name:"First by, then by",say:false,empty:s.length?"Press a column below, or drag it here":"No column",boxes:[["l","First by, then by","",a.list]],items:function(){return k().map(function(b,e){var d=l[b[0]].kind==="text"&&!b[2]&&f.own(b[0]),top=/^c:/.test(b[2])?(w[b[0]]||[]).filter(function(a){return a[0]===b[2].slice(2);})[0]:null;if(top)return{id:String(b[0]),t:(e+1)+"  "+l[b[0]].t+": "+top[1],own:true,icon:a.drop,hint:c("One colour on top")};return{id:String(b[0]),t:(e+1)+"  "+l[b[0]].t,own:true,icon:d?(b[1]<0?a.turn:a.hand):b[1]<0?a.down:a.up,hint:c(d?(b[1]<0?"Turned round":"My own order"):g[l[b[0]].kind][b[1]<0?1:0][1])};});},hand:function(){var a=m();return a?String(a[0]):"";},press:function(c,b,a){o=a;p="";t();},can:function(b,a){return a.box==="v"?c("Its values stand in their own list."):"";},put:function(g,d,f,e){var c=k(),a=d.field!=null?d.field:d.id,b=c.map(function(a){return String(a[0]);}).indexOf(String(a));if(b<0){z(l[a].id,e);return a;}o=String(a);n(x(c,b,e));return a;},out:function(c,b,a){n(k().filter(function(b){return String(b[0])!==String(a);}));}},A("h",function(){var a=m();return[a?l[a[0]].t:"","",1];},function(){return!!m();})].concat(["text","num","month"].map(function(a){return{ctl:"tiles",id:"srt-"+a,key:"w"+a,name:"Its order",kind:"acts",cols:4,opts:g[a],when:function(){return y()===a;},on:function(b,a){return F()===a;},off:function(d,b){if(b!=="own"&&b!=="turn")return"";var a=D(m()[0]);return a?c("An order by hand is for up to 200 different values. This column has more:")+" "+a.toLocaleString("en-US"):"";},act:function(b,a){C(a);}};}),s.filter(function(a){return w[a.id].length;}).map(function(a){return{ctl:"tiles",id:"srt-dye-"+a.id,key:"dye"+a.id,name:"One colour on top",kind:"acts",cols:4,opts:w[a.id],when:function(){var b=m();return!!b&&b[0]===a.id;},on:function(c,b){var a=m();return!!a&&a[2]==="c:"+b;},act:function(e,d){var b=k(),c=u();b[c]=b[c][2]==="c:"+d?[a.id,1,f.own(a.id)?"az":""]:[a.id,1,"c:"+d];n(b);}};}),[{ctl:"tiles",id:"srt-do",key:"do",name:"Its place",kind:"acts",cols:4,opts:[["up","Earlier",a.up],["down","Later",a.down],["out","Take it off",a.out]],when:function(){return!!m();},on:function(){return null;},off:function(e,b){var a=u(),d=k().length;return b==="up"&&!a?c("It stands first."):b==="down"&&a===d-1?c("It stands last."):"";},act:function(d,c){var b=k(),a=u();o=String(b[a][0]);if(c==="out"){b.splice(a,1);o="";n(b);}else n(x(b,a,c==="up"?a-1:a+1));}},{ctl:"boxes",id:"srt-v",key:"v",name:"My own order",say:false,when:function(){return r()!=null;},boxes:[["v","My own order","",a.hand]],empty:"This column holds nothing yet",under:function(){var a=v().fresh;return!a.length?"":a.length===1?c("New, so it stands at the end:")+" "+a[0]:c("New, so they stand at the end:")+" "+a.join(", ");},items:function(){return v().list.map(function(b,c){return{id:b,t:(c+1)+"  "+b,own:true,icon:a.grip};});},hand:function(){return p;},press:function(c,b,a){p=p===a?"":a;t();},can:function(b,a){return a.box==="v"?"":c("A column stands in the list above.");},put:function(f,a,e,d){var c=v().list,b=c.indexOf(a.id);if(b<0)return a.id;p=a.id;B(x(c,b,d));return a.id;},out:function(){t();}},{ctl:"tiles",id:"srt-vdo",key:"vdo",name:"Its place",kind:"acts",cols:4,opts:[["first","First",a.first],["up","Earlier",a.up],["down","Later",a.down],["last","Last",a.last]],when:function(){return r()!=null;},on:function(){return null;},off:function(e,b){var d=v().list,a=d.indexOf(p);return a<0?c("Press a value first."):!a&&(b==="first"||b==="up")?c("It stands first."):a===d.length-1&&(b==="last"||b==="down")?c("It stands last."):"";},act:function(d,c){var b=v().list,a=b.indexOf(p);B(x(b,a,c==="first"?0:c==="last"?b.length:c==="up"?a-1:a+1));}},{ctl:"button",id:"srt-let",key:"let",label:"",wide:true,words:"Let my own order go",when:function(){return r()!=null;},act:function(){var a=r();f.keep(a,null);n(k());}},A("a",function(){return[c("Add a column"),"",0];},function(){return true;}),{ctl:"tiles",id:"srt-c",key:"c",name:"Add a column",kind:"acts",cols:4,drag:true,tall:3,mine:function(){return true;},opts:s.map(function(a){return[String(a.id),a.t,a.icon,function(){var c=b.shell&&b.shell.lang,d=a.t+": press it, or drag it into the list";return c&&c.say?c.say(d,a.t):d;}];}),finds:s.length>8?{label:"Find a column",place:c("Find a column"),words:function(a){return[l[a].t];},said:function(a){return a?[[String(a),true],[a===1?"column found":"columns found"]]:[["No column by that name."]];}}:null,on:function(b,a){return k().some(function(b){return String(b[0])===a;});},act:function(b,a){if(k().some(function(b){return String(b[0])===a;})){o=a;p="";t();}else{p="";z(l[a].id);}}},{ctl:"button",id:"srt-none",key:"none",label:"",wide:true,words:"The rows as they came",when:function(){return!!f.plain&&k().length>0;},act:function(){o="";n([]);}}]);if(f.hand!=null&&l[f.hand])o=String(f.hand);q=b.panel.rows(E);q.el.classList.add("srt");q.paint();d=b.menu.card({by:f.by,at:f.at,id:"srt-card",cls:"srt-card",title:"Sort the rows",kids:[q.el],focus:"none",shut:function(){d=null;if(f.shut)f.shut();}});if(d&&q.measure){q.measure();d.sit();}
return d;}
if(b.shell&&b.shell.lang&&b.shell.lang.more)b.shell.lang.more(b.cutSortcardSentencesThreeLanguages.SORTCARD_WORDS,b.cutSortcardSentencesThreeLanguages.SORTCARD_FRAMES);return{open:k,begin:e,laid:i,kept:h};
/*>app*/
})();
PORTAL.sheetviews=(function(){"use strict";var g=PORTAL,f="portal.sheet-views",i=24;function b(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function e(a){return typeof a==="string"&&a.length<400;}
function k(a){return Array.isArray(a)&&e(a[0])&&a[0]?[a[0],a[1]<0?-1:1,e(a[2])?a[2]:""]:null;}
function a(a){if(!b(a))return null;var c={key:"",dir:1,how:"",then:[],filters:[],kinds:{},kept:{}},d=k([a.key,a.dir,a.how]);if(d){c.key=d[0];c.dir=d[1];c.how=d[2];c.then=(Array.isArray(a.then)?a.then:[]).map(k).filter(Boolean);}
(Array.isArray(a.filters)?a.filters:[]).forEach(function(a){if(Array.isArray(a)&&e(a[0])&&b(a[1]))c.filters.push([a[0],JSON.parse(JSON.stringify(a[1]))]);});Object.keys(b(a.kinds)?a.kinds:{}).forEach(function(b){if(e(a.kinds[b]))c.kinds[b]=a.kinds[b];});Object.keys(b(a.kept)?a.kept:{}).forEach(function(b){if(typeof a.kept[b]==="string")c.kept[b]=a.kept[b];});return c;}
function l(b){b=a(b)||a({});return JSON.stringify([b.key?[[b.key,b.dir,b.how]].concat(b.then):[],b.filters.slice().sort(function(a,b){return a[0]<b[0]?-1:1;})]);}
function r(a,b){return l(a)===l(b);}
function h(d){var c={views:[]},e={};if(!b(d))return c;var f=a(d.now);if(f)c.now=f;(Array.isArray(d.views)?d.views:[]).forEach(function(d){var h=b(d)&&a(d.st),f;if(!h||c.views.length>=i)return;f=/^[a-z0-9]{4,12}$/.test(String(d.id))&&!e[d.id]?String(d.id):n(e);e[f]=1;c.views.push({id:f,name:g.sviews.named(c.views.map(name),d.name),st:h});});return c;}
function name(a){return a.name;}
function n(b){var a;do{a="v"+Math.random().toString(36).slice(2,9).replace(/[^a-z0-9]/g,"a");}while(b[a]||a.length<5);return a;}
function j(){try{var a=JSON.parse(localStorage.getItem(f)||"{}");return b(a)?a:{};}catch(a){return{};}}
function d(c,b){var a=j();if(b.now||b.views.length)a[c]=b;else delete a[c];try{if(Object.keys(a).length)localStorage.setItem(f,JSON.stringify(a));else localStorage.removeItem(f);return true;}catch(a){return false;}}
function c(a){return h(j()[a]);}
function o(e,f){var b=c(e),g=JSON.stringify(b.now||null);if(f)b.now=a(f);else delete b.now;if(JSON.stringify(b.now||null)!==g)d(e,b);}
function s(k,e,l,j){var b=c(k),f=-1;j=j||{};e=String(e==null?"":e).replace(/\s+/g," ").trim().slice(0,40);if(!e)return{why:"Give the view a name first."};if(!j.fresh)b.views.forEach(function(a,b){if(a.name.toLowerCase()===String(j.into||e).toLowerCase())f=b;});if(f<0){if(b.views.length>=i)return{why:"A data source keeps up to 24 views. Remove one first."};b.views.push({id:"",name:e,st:l});f=b.views.length-1;}b.views[f].name=g.sviews.named(b.views.map(name),e,f);b.views[f].st=a(l);e=b.views[f].name;return d(k,h(b))?{name:e}:{why:"This browser has no room left to keep it."};}
function p(e,b,f){var a=c(e);if(!a.views[b])return;a.views[b].name=g.sviews.named(a.views.map(name),f,b);d(e,a);}
function m(b,e){var a=c(b);a.views.splice(e,1);d(b,a);}
function q(b,c){b=a(b)||a({});var d=b.filters.map(function(a){return c(a[0]);}).filter(Boolean),e=(b.key?[[b.key]].concat(b.then):[]).map(function(a){return c(a[0]);}).filter(Boolean);return{filters:d,order:e};}
return{get:c,keep:o,same:r,state:a,clean:h,save:s,rename:p,drop:m,said:q};})();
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
var BASE =   Object.freeze([
Object.freeze([12, "red"]),
Object.freeze([42, "orange"]),
Object.freeze([68, "yellow"]),
Object.freeze([165, "green"]),
Object.freeze([258, "blue"]),
Object.freeze([300, "purple"]),
Object.freeze([342, "pink"]),
Object.freeze([361, "red"])
]);
function colourCalled(hex) {
const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex || ""));
if (!m) return "this colour";
const r = parseInt(m[1], 16) / 255, g = parseInt(m[2], 16) / 255, b = parseInt(m[3], 16) / 255;
const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
if (l > 0.97) return "white";
if (l < 0.07 || l < 0.15 && s < 0.5) return "black";
if (s < 0.12) return l > 0.75 ? "light grey" : l < 0.35 ? "dark grey" : "grey";
const h = (mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
const n2 = BASE.filter((x) => h < x[0])[0][1];
if (n2 === "orange" && l < 0.4) return "brown";
return (l > 0.78 ? "light " : l < 0.28 ? "dark " : "") + n2;
}
var names = { cutDyesColourNameShade: { colourCalled } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/dyes-colour-name-shade.ts", "carried": ["cutDyesColourNameShade"], "dropped": [], "where": [] });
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
var COLOUR_FR =   Object.freeze({ red: "rouge", orange: "orange", yellow: "jaune", green: "vert", blue: "bleu", purple: "violet", pink: "rose", brown: "brun", grey: "gris", black: "noir", white: "blanc" });
var COLOUR_ES =   Object.freeze({ red: "rojo", orange: "naranja", yellow: "amarillo", green: "verde", blue: "azul", purple: "morado", pink: "rosa", brown: "marr\xF3n", grey: "gris", black: "negro", white: "blanco" });
function dyeWords() {
const W = [
["this colour", "cette couleur", "este color"],
["words in", "mots en", "palabras en"],
["mark in", "marque en", "marca en"],
["Colours", "Couleurs", "Colores"],
["One colour on top", "Une couleur en haut", "Un color arriba"],
["Rows sorted, one colour on top", "Lignes tri\xE9es, une couleur en haut", "Filas ordenadas, un color arriba"],
["Rows sorted, one colour at the end", "Lignes tri\xE9es, une couleur \xE0 la fin", "Filas ordenadas, un color al final"],
["Only this value", "Cette valeur seule", "Solo este valor"],
["Press a cell with a value first.", "Appuyez d\u2019abord sur une cellule avec une valeur.", "Pulse primero una celda con un valor."],
["This cell holds no figure.", "Cette cellule ne contient aucun chiffre.", "Esta celda no contiene ninguna cifra."],
["This cell holds no value to look for.", "Cette cellule ne contient aucune valeur \xE0 chercher.", "Esta celda no contiene ning\xFAn valor que buscar."]
];
Object.keys(COLOUR_FR).forEach((n2) => {
W.push([n2, COLOUR_FR[n2], COLOUR_ES[n2]]);
if (n2 !== "black" && n2 !== "white" && n2 !== "brown") {
W.push(["light " + n2, COLOUR_FR[n2] + " clair", COLOUR_ES[n2] + " claro"]);
W.push(["dark " + n2, COLOUR_FR[n2] + " fonc\xE9", COLOUR_ES[n2] + " oscuro"]);
}
});
return W;
}
var names = { cutDyesSentencesThreeLanguages: { dyeWords } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/dyes-sentences-three-languages.ts", "carried": ["cutDyesSentencesThreeLanguages"], "dropped": [], "where": [] });
})();
PORTAL.dyes=(function(){"use strict";var a=PORTAL,c="http://www.w3.org/2000/svg";function d(b){return a.cutDyesColourNameShade.colourCalled.apply(this,arguments);}
function b(c){var b=a.shell&&a.shell.lang;return b&&b.t?b.t(c):c;}
function e(b){var a=String(b).indexOf(":");return[String(b).slice(0,a),String(b).slice(a+1)];}
function g(i,h,g){var a=e(i),c=b(d(h(a[1]))),f=a[0]==="w"?b("words in")+" "+c:a[0]==="i"?b("mark in")+" "+c:c;return g?f.charAt(0).toUpperCase()+f.slice(1):f;}
function f(h,g){var a=e(h),b=document.createElementNS(c,"svg"),d=g(a[1]),f=function(e,d){var a=document.createElementNS(c,e);Object.keys(d).forEach(function(b){a.setAttribute(b,d[b]);});b.appendChild(a);return a;};b.setAttribute("viewBox","0 0 24 24");b.setAttribute("aria-hidden","true");if(a[0]==="w")f("path",{d:"M6 19L12 5l6 14 M8.4 14h7.2",stroke:d,"stroke-width":"2.4",fill:"none"});else if(a[0]==="i")f("circle",{cx:12,cy:12,r:5,fill:d,stroke:"none"});else{f("rect",{x:4,y:5,width:16,height:14,rx:3,fill:d,"fill-opacity":a[0]==="l"?"0.3":"1",stroke:"currentColor","stroke-width":"1","stroke-opacity":"0.4"});}
return b;}
if(a.shell&&a.shell.lang&&a.shell.lang.more)a.shell.lang.more(a.cutDyesSentencesThreeLanguages.dyeWords());return{called:d,say:g,icon:f};})();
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
var SOURCEOUT_WORDS = [
["CSV", "CSV", "CSV"],
["What goes in", "Ce qui y va", "Qu\xE9 contiene"],
["What shows", "Ce qui s\u2019affiche", "Lo que se ve"],
["The cells chosen", "Les cellules choisies", "Las celdas elegidas"],
["Choose cells in the sheet first.", "Choisissez d\u2019abord des cellules dans la feuille.", "Elija primero celdas en la hoja."],
["The ranges chosen do not make one block. Choose one range.", "Les plages choisies ne forment pas un seul bloc. Choisissez une seule plage.", "Los rangos elegidos no forman un solo bloque. Elija un solo rango."],
["Nothing is hidden or filtered out.", "Rien n\u2019est masqu\xE9 ni filtr\xE9.", "Nada est\xE1 oculto ni filtrado."],
["1 row stays out: the search or a filter hides it.", "1 ligne reste dehors : la recherche ou un filtre la masque.", "1 fila queda fuera: la b\xFAsqueda o un filtro la oculta."],
["1 hidden row stays out.", "1 ligne masqu\xE9e reste dehors.", "1 fila oculta queda fuera."],
["1 row in a shut group stays out.", "1 ligne d\u2019un groupe repli\xE9 reste dehors.", "1 fila de un grupo plegado queda fuera."],
["This column in a shut group stays out:", "Cette colonne d\u2019un groupe repli\xE9 reste dehors :", "Esta columna de un grupo plegado queda fuera:"],
["These columns in shut groups stay out:", "Ces colonnes de groupes repli\xE9s restent dehors :", "Estas columnas de grupos plegados quedan fuera:"],
["What is folded away in a shut group goes too.", "Ce qui est repli\xE9 dans un groupe y va aussi.", "Lo que est\xE1 plegado en un grupo tambi\xE9n va."],
["1 row stays out: it is a title or a total between the rows.", "1 ligne reste dehors : c\u2019est un titre ou un total entre les lignes.", "1 fila queda fuera: es un t\xEDtulo o un total entre las filas."],
["This hidden column stays out:", "Cette colonne masqu\xE9e reste dehors :", "Esta columna oculta queda fuera:"],
["These hidden columns stay out:", "Ces colonnes masqu\xE9es restent dehors :", "Estas columnas ocultas quedan fuera:"],
["The Total row stays out: it adds up rows that stay out.", "La ligne Total reste dehors : elle additionne des lignes qui restent dehors.", "La fila Total queda fuera: suma filas que quedan fuera."],
["The cells chosen, under their column names. All the rest stays out.", "Les cellules choisies, sous les noms de leurs colonnes. Tout le reste reste dehors.", "Las celdas elegidas, bajo los nombres de sus columnas. Todo lo dem\xE1s queda fuera."],
["What is hidden or filtered out on the page is in the file too.", "Ce qui est masqu\xE9 ou filtr\xE9 sur la page est aussi dans le fichier.", "Lo que est\xE1 oculto o filtrado en la p\xE1gina tambi\xE9n est\xE1 en el archivo."],
["What is hidden or filtered out on the page is printed too.", "Ce qui est masqu\xE9 ou filtr\xE9 sur la page est imprim\xE9 aussi.", "Lo que est\xE1 oculto o filtrado en la p\xE1gina tambi\xE9n se imprime."],
["A column worked out here is in the file as its figures:", "Une colonne calcul\xE9e ici est dans le fichier avec ses chiffres :", "Una columna calculada aqu\xED est\xE1 en el archivo con sus cifras:"],
["The columns worked out here are in the file as their figures:", "Les colonnes calcul\xE9es ici sont dans le fichier avec leurs chiffres :", "Las columnas calculadas aqu\xED est\xE1n en el archivo con sus cifras:"],
["Formulas are in the file as their results.", "Les formules sont dans le fichier avec leurs r\xE9sultats.", "Las f\xF3rmulas est\xE1n en el archivo con sus resultados."],
["Always the whole sheet, in its own order, so every formula reads the cells it names.", "Toujours la feuille enti\xE8re, dans son ordre \xE0 elle : chaque formule lit ainsi les cellules qu\u2019elle nomme.", "Siempre la hoja entera, en su propio orden, para que cada f\xF3rmula lea las celdas que nombra."],
["Every row and column of each tab, the hidden ones too; formulas as their results.", "Toutes les lignes et colonnes de chaque onglet, m\xEAme masqu\xE9es ; les formules avec leurs r\xE9sultats.", "Todas las filas y columnas de cada pesta\xF1a, tambi\xE9n las ocultas; las f\xF3rmulas con sus resultados."],
["Words that begin like a formula get an apostrophe, so they never run.", "Les mots qui commencent comme une formule re\xE7oivent une apostrophe : ils ne sont ainsi jamais ex\xE9cut\xE9s.", "Las palabras que empiezan como una f\xF3rmula reciben un ap\xF3strofo, as\xED nunca se ejecutan."],
["Plain text with commas, which nearly every program reads", "Du texte simple avec des virgules, que presque tous les programmes lisent", "Texto simple con comas, que casi todos los programas leen"],
["Every row on paper or as a PDF, the column names on each page", "Toutes les lignes sur papier ou en PDF, les noms des colonnes sur chaque page", "Todas las filas en papel o en PDF, los nombres de las columnas en cada p\xE1gina"]
];
var SOURCEOUT_FRAMES = [
[/^([\d,]+) of ([\d,]+) rows?, ([\d,]+) of ([\d,]+) columns?$/, ["$1 sur $2 lignes, $3 sur $4 colonnes", "$1 de $2 filas, $3 de $4 columnas"]],
[/^([\d,]+) of ([\d,]+) rows?, ([\d,]+) columns?$/, ["$1 sur $2 lignes, $3 colonnes", "$1 de $2 filas, $3 columnas"]],
[/^([\d,]+) rows?, ([\d,]+) of ([\d,]+) columns?$/, ["$1 lignes, $2 sur $3 colonnes", "$1 filas, $2 de $3 columnas"]],
[/^([\d,]+) rows stay out: the search and the filters hide them\.$/, ["$1 lignes restent dehors : la recherche et les filtres les masquent.", "$1 filas quedan fuera: la b\xFAsqueda y los filtros las ocultan."]],
[/^([\d,]+) rows in shut groups stay out\.$/, ["$1 lignes de groupes repli\xE9s restent dehors.", "$1 filas de grupos plegados quedan fuera."]],
[/^([\d,]+) hidden rows stay out\.$/, ["$1 lignes masqu\xE9es restent dehors.", "$1 filas ocultas quedan fuera."]],
[/^([\d,]+) rows stay out: they are titles or totals between the rows\.$/, ["$1 lignes restent dehors : ce sont des titres ou des totaux entre les lignes.", "$1 filas quedan fuera: son t\xEDtulos o totales entre las filas."]]
];
var names = { cutSourceoutSentencesFrenchSpanish: { SOURCEOUT_WORDS, SOURCEOUT_FRAMES } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sourceout-sentences-french-spanish.ts", "carried": ["cutSourceoutSentencesFrenchSpanish"], "dropped": [], "where": [] });
})();
PORTAL.srcout=(function(){"use strict";var a=PORTAL,o=25000;function b(a){return(+a||0).toLocaleString("en-US");}
function d(a,d,c){return b(a)+" "+(a===1?d:c);}
function c(c,d){for(var b=[],a=c;a<=d;a++)b.push(a);return b;}
function j(f,j){var d=a.cells,e=f.api.sheet(),q=d.footRow(e),l=d.footRow(j),p=f.api.showing(),n={},o={},m={},i=d.runs(e),g=f.api.order(),b={at:f,s:e,base:j,ORD:g,z:q,Z:l,by:0,aside:0};b.n=d.rows(j)-1-(l>0?1:0);while(b.n>0&&!/\S/.test(d.said(j,b.n,b.n)[0].join("")))b.n--;b.is=function(a){return a>0&&a!==q&&(g?g[a-1]:a)<=b.n;};p.rows.forEach(function(a){n[a]=1;});p.cols.forEach(function(a){o[a]=1;});var k=d.plan(e),h=c(1,d.rows(e)-1).filter(b.is);b.rows=k?k.rows.filter(b.is):h;b.cols=d.columns(e,true);b.cols.forEach(function(a){m[a]=1;});b.off=c(0,d.cols(e)-1).filter(function(a){return!m[a];});b[g&&!f.F.found&&!i?"aside":"by"]=b.n-h.length+(i?h.length-b.rows.length:0);b.hand=i?0:h.length-b.rows.length;b.shut=b.rows.filter(function(a){return!n[a];});b.offShut=b.cols.filter(function(a){return!o[a];});b.own=c(0,d.cols(e)-1).filter(function(a){return f.F.own(d.colId(e,a));});return b;}
function n(a){return a.rows.length<a.n||a.off.length>0;}
function name(c,b){return String(a.cells.shows(c.s,0,b)).trim()||"Column "+a.formula.colAZ(b);}
function q(a){if(a.block)return a.block;var f=a.at.api,c=[].concat(f.chosen().box||[]),b=c[0],h="Choose cells in the sheet first.",e,d,g=function(a,b){return function(d){return c.some(function(c){return d>=c[a]&&d<=c[b];});};};if(!b||f.place().calm)return(a.block={why:h});if(!c.every(function(a){return a.r0===b.r0&&a.r1===b.r1;})&&!c.every(function(a){return a.c0===b.c0&&a.c1===b.c1;}))return(a.block={why:"The ranges chosen do not make one block. Choose one range."});e=a.rows.filter(g("r0","r1"));d=a.cols.filter(g("c0","c1"));return(a.block=e.length*d.length>1?{rows:e,cols:d}:{why:h});}
function s(a,b){return b==="cells"?q(a).why||"":b==="seen"&&!n(a)?"Nothing is hidden or filtered out.":"";}
function h(a){return n(a)?"seen":"all";}
function i(b,g){var h=a.cells,d=g==="cells"?q(b):null;if(d&&!d.why)return{way:g,sheet:b.s,rows:d.rows,cols:d.cols,foot:false};if(g==="seen")return{way:g,sheet:b.s,rows:b.rows,cols:b.cols,foot:b.z>0&&b.rows.length===b.n};var f=!b.by&&!b.aside,e=f?b.s:b.base,i=f?b.z:b.Z;return{way:"all",sheet:e,rows:f?c(1,h.rows(e)-1).filter(b.is):c(1,b.n),cols:c(0,h.cols(e)-1),foot:i>0};}
function f(c,f,j){var i=a.cells,e=[],k=i.cols(c.s),l=f.way==="seen",h={},g;f.cols.forEach(function(a){h[a]=1;});e.push({k:"holds",t:(f.rows.length<c.n?b(f.rows.length)+" of ":"")+d(c.n,"row","rows")+", "+(f.cols.length<k?b(f.cols.length)+" of ":"")+d(k,"column","columns")});if(l){if(c.by)e.push({k:"by",t:c.by===1?"1 row stays out: the search or a filter hides it.":b(c.by)+" rows stay out: the search and the filters hide them."});if(c.hand)e.push({k:"hand",t:c.hand===1?"1 hidden row stays out.":b(c.hand)+" hidden rows stay out."});if(c.aside)e.push({k:"aside",t:c.aside===1?"1 row stays out: it is a title or a total between the rows.":b(c.aside)+" rows stay out: they are titles or totals between the rows."});if(c.off.length)e.push({k:"off",t:c.off.length===1?"This hidden column stays out:":"These hidden columns stay out:",names:c.off.map(function(a){return name(c,a);})});if(c.z>0&&!f.foot)e.push({k:"foot",t:"The Total row stays out: it adds up rows that stay out."});}else if(f.way==="cells")e.push({k:"cells",t:"The cells chosen, under their column names. All the rest stays out."});else if(n(c))e.push({k:"also",t:j==="print"?"What is hidden or filtered out on the page is printed too.":"What is hidden or filtered out on the page is in the file too."});if(f.way==="cells"?c.shut.some(function(a){return f.rows.indexOf(a)>=0;})||c.offShut.some(function(a){return h[a];}):c.shut.length||c.offShut.length)e.push({k:"fold",t:"What is folded away in a shut group goes too."});if(j==="print")return e;g=c.own.filter(function(a){return h[a];});if(g.length)e.push({k:"own",t:g.length===1?"A column worked out here is in the file as its figures:":"The columns worked out here are in the file as their figures:",names:g.map(function(a){return name(c,a);})});if(/^(values|csv)$/.test(j)&&i.has(c.s))e.push({k:"fm",t:"Formulas are in the file as their results."});return e;}
function u(d,h,g){var e=a.cells,f=a.sources,b={days:{},figs:{}};c(0,e.cols(g)-1).forEach(function(c){var i=e.colId(g,c),j=d.key(i),a=d.cols[d.col(i)];if(!a)return;if(f.dayAt(h,j)>=0||a.kind==="month")b.days[c]=1;if(a.own&&a.kind==="num")b.figs[c]=1;});return b;}
function g(c,e,b,d){return a.sources.sheet(null,Object.assign({sheet:b,values:true},u(c,e,b),d));}
function k(a,b){return new Promise(function(d,e){var c=0;(function f(){try{b(c,Math.min(a,c+o));c+=o;if(c<a)setTimeout(f,0);else d();}catch(a){e(a);}})();});}
function t(f,j,e,k,i,d,h){var b=a.cells.joins(e,k,i,h),c={};b.words.forEach(function(a){var b=a[2]+","+a[3];if(!a[0])return;if(c[b]===undefined)c[b]=g(f,j,e,{rows:[0,a[2]],cols:[a[3]]}).rows[0][0];d.rows[a[0]-1][a[1]]=c[b];});if(b.merges.length)d.merges=b.merges;return d;}
function l(d,b,q,r){var o=a.cells,c=d.at,f=null,m=[],e=function(b){f=f||b.head;for(var a=0;a<b.rows.length;a++)m.push(b.rows[a]);},n=b.sheet===d.s?d.z:d.Z;var j=function(){if(b.foot)e(g(c.F,c.raw,b.sheet,{rows:[0,n],cols:b.cols}));return{head:f,rows:m};};if(c.F.seen){var h=[0].concat(b.rows);return k(b.rows.length,function(a,d){e(g(c.F,c.raw,b.sheet,{rows:h,cols:b.cols,from:a,to:d}));}).then(j).then(function(a){return t(c.F,c.raw,b.sheet,b.foot?h.concat([n]):h,b.cols,a,r);});}
var i=b.sheet===d.s?d.ORD:null,l=b.rows.map(function(a){return(i?i[a-1]:a)-1;}),p=b.cols.map(function(a){return c.F.key(o.colId(b.sheet,a));});return k(l.length,function(b,d){e(q.sheet(c.raw,{table:c.table,rows:l,at:function(b){return a.grid.column(c.desc,b);},cols:p,from:b,to:d}));}).then(j);}
function p(c,d){var b={head:null,rows:[],widths:null,results:0};if(a.cells.values(c).fl)c=a.cells.act(c,{k:"filter",c:null,f:null});return k(Math.max(1,a.cells.rows(c)-1),function(f,g){var a=d.sheet(null,{sheet:c,from:f,to:g});if(!b.head){b.head=a.head;b.widths=a.widths;}for(var e=0;e<a.rows.length;e++)b.rows.push(a.rows[e]);b.results+=a.said.results;}).then(function(){var d=a.cells.merges(c).filter(function(a){return a[2]*a[3]>1;});if(d.length)b.merges=d;return b;});}
function y(c,b){var a={head:null,rows:[]};return k(Math.max(1,b),function(e,f){var d=c(e,f);a.head=a.head||d.head;for(var b=0;b<d.rows.length;b++)a.rows.push(d.rows[b]);}).then(function(){return a;});}
function e(a){return String(a||"data").replace(/[\\/:*?"<>|]+/g," ").replace(/\s+/g," ").trim().slice(0,80)||"data";}
function m(d,f){var a=f.names||[],c=d("p",{"data-out":f.k},[d("span",{text:f.t})]),e=function(){c.appendChild(document.createTextNode(" "));};if(a.length){e();c.appendChild(d("b",{translate:"no",text:a.slice(0,4).join(", ")}));if(a.length>4){e();c.appendChild(d("span",{text:"and "+b(a.length-4)+" more"}));}}return c;}
function r(d,t,k){var e=a.cells,p=d.at.F,b=i(d,t),c=b.sheet,o=c===d.s?d.z:d.Z,g=b.foot?b.rows.concat([o]):b.rows,n=a.shell.lang.t,j=function(a){return String(a).replace(/&/g,"&amp;").replace(/</g,"&lt;");},h=f(d,b,"print");var r=g.length<4000?undefined:null,q=b.cols.map(function(a){var b=p.kind(e.colId(c,a),String(e.shows(c,0,a)),g.slice(0,200).map(function(b){return e.shows(c,b,a);}));return/^(sum|avg)$/.test(b.is);});var l=e.merges(c).length?new Set(g):null;var s=function(a){return b.cols.map(function(h){var g=l&&e.saysAt(c,a,h),d=e.tells(c,g&&!l.has(g[0])?g[0]:a,h,{rows:r}),f=d.t;if(d.tick!=null)return d.tick?"\u2713":"";return f===""&&a===o&&h===b.cols[0]?n("Total"):String(f==null?"":f);});};a.srcpaper.open({h:k.h,name:k.rec.name,line:function(a){return m(k.h,a);},tells:function(){return h;},read:function(){return Promise.resolve({head:b.cols.map(function(a){return name(d,a);}),n:g.length,at:function(a){return s(g[a]);},nums:q,total:b.foot,notes:h.filter(function(a){return!/^(holds|also)$/.test(a.k);}).map(function(a){return j(n(a.t))+(a.names?" <b>"+j(a.names.join(", "))+"</b>":"");})});}});}
function v(v){var n=a.shell.pages,q=a.sources,u=a.cells,D=v.h,E=v.id,o=v.rec,y=v.at,w=v.said,Q=q.piled(y.raw),g=j(y,v.base()),B=h(g),x=null,C=D("div",{cls:"so-box"});var k=Q?u.sheet({v:2,rows:y.raw.typed,plain:1}):null,A=function(){return i(g,B);};var J=function(a){return(a.rows.length<g.n?b(a.rows.length)+" of ":"")+d(g.n,"row","rows");};var F={k:"values",name:"With its values",icon:"file-spreadsheet",line:k?d(u.rows(k),"row","rows")+", "+d(u.cols(k),"column","columns")+q.PILED_DOWN:f(g,A(),"")[0].t+(g.by&&!g.hand&&!g.off.length?": what the search and the filters let through":""),go:function(){if(k)return Promise.resolve(q.sheet(null,{sheet:k,values:true})).then(function(a){return n.sheet(e(o.name),a.head,a.rows);}).then(function(){w(o.name+" downloaded: "+d(u.rows(k),"row","rows")+q.PILED_DOWN);});var a=A();return l(g,a,q).then(function(a){return n.sheet(e(o.name),a.head,a.rows,null,a.merges?{merges:a.merges}:undefined);}).then(function(){w(o.name+" downloaded: "+J(a));});}};var O={k:"csv",name:"CSV",icon:"table",line:"Plain text with commas, which nearly every program reads",go:function(){var a=A();return(k?Promise.resolve(q.sheet(null,{sheet:k,values:true})):l(g,a,q,true)).then(function(a){return n.sheet(e(o.name),a.head,a.rows,null,{csv:true});}).then(function(){w(o.name+" downloaded: "+(k?d(u.rows(k),"row","rows")+q.PILED_DOWN:J(a)));});}};var R={k:"print",name:"Print",icon:"printer",act:"Preview",line:"Every row on paper or as a PDF, the column names on each page",go:function(){x.close();r(g,B,v);}};var L={k:"template",name:"As a template",icon:"layout-template",line:"The column names and three example rows: fill it with fresh rows and bring it back in with Upload",go:function(){var a=q.sheet(y.raw,{template:true});return n.sheet(e(o.name+" template"),a.head,a.rows).then(function(){w(o.name+" template downloaded: the column names and "+(a.rows.length===1?"1 example row":a.rows.length+" example rows"));});}};var I=n.cellsOf?n.cellsOf(E,true):null,H=I&&u.has(I)&&!k?{k:"formulas",name:"With its formulas",icon:"square-function",line:"Each formula a working formula in its cell, every other cell its value",go:function(){return p(y.F.sheet({},false),q).then(function(a){return n.sheet(e(o.name),a.head,a.rows,null,{widths:a.widths,merges:a.merges}).then(function(){w(o.name+" downloaded with its formulas"+(a.results?". "+(a.results===1?"1 formula was written as its result.":b(a.results)+" formulas were written as their results."):""));});});}}:null;var t=n.tabs?n.tabs.row(E):null,z=t&&t.list.length>1?{k:"workbook",name:"Every tab, one workbook",icon:"files",line:b(t.list.length)+" tabs, each a sheet of the file, with its values",go:function(){var d=q.tabs.fileNames(t.list.map(function(a){return a.name;})),c=d.filter(function(a){return a.cut;}).length,a=[];return t.list.reduce(function(c,b){return c.then(function(){return n.load(b.id);}).then(function(){return v.tab(b.id);}).then(function(b){a.push(b);});},Promise.resolve()).then(function(){return n.sheet(e(t.name),a[0].head,a[0].rows,d[0].name,{merges:a[0].merges,more:a.slice(1).map(function(a,b){return{title:d[b+1].name,head:a.head,rows:a.rows,merges:a.merges};})});}).then(function(){w(t.name+" downloaded: "+b(t.list.length)+" tabs"+(c?". "+(c===1?"1 tab's name was written as a file allows it.":b(c)+" tabs' names were written as a file allows them."):""));});}}:null;if(z)F.name="This tab, with its values";var M={all:"Everything",seen:"What shows",cells:"The cells chosen"},N=function(){return!k&&x&&/^(values|csv|print)$/.test(x.kind());};var K=a.panel.rows([{ctl:"seg",id:"dl-what",label:"What goes in",when:N,opts:["all","seen","cells"].map(function(a){return[a,M[a]];}),off:function(b,a){return s(g,a);},get:function(){return B;},set:function(a){B=a;x.paint();}}]);var G=D("div",{cls:"so-said",id:"dl-out","aria-live":"polite"});C.appendChild(K.el);C.appendChild(G);function P(a){if(k&&/^(values|csv)$/.test(a))return[{k:"holds",t:F.line}];if(/^(values|csv|print)$/.test(a))return f(g,A(),a).concat(a==="csv"?[{k:"plain",t:"Words that begin like a formula get an apostrophe, so they never run."}]:[]);if(a==="formulas"){var b={way:"all",rows:c(1,g.n),cols:c(0,u.cols(g.s)-1)};return f(g,b,a).concat([{k:"whole",t:"Always the whole sheet, in its own order, so every formula reads the cells it names."}]);}
if(a==="workbook")return[{k:"holds",t:z.line},{k:"whole",t:"Every row and column of each tab, the hidden ones too; formulas as their results."}];return[{k:"holds",t:L.line}];}
n.download({page:"data-"+E,name:o.name,kinds:(z?[z]:[]).concat([F],H?[H]:[],[O],k?[]:[R],o.cols.length?[L]:[]),under:function(a){x=a;return{el:C,paint:function(){K.paint();G.textContent="";P(a.kind()).forEach(function(a){G.appendChild(m(D,a));});}};}});}
function w(b){var a=j(b.at,b.base());r(a,h(a),b);}
function x(g){var a=j(g.at,g.base()),d=a.shut.length,e=a.offShut.length,c=f(a,i(a,h(a)),"print").filter(function(a){return!/^(holds|also|fold)$/.test(a.k);});if(d)c.push({t:d===1?"1 row in a shut group stays out.":b(d)+" rows in shut groups stay out."});if(e)c.push({t:e===1?"This column in a shut group stays out:":"These columns in shut groups stay out:",names:a.offShut.map(function(b){return name(a,b);})});return c.map(function(a){return m(g.h,a);});}
return{print:w,stays:x,reads:j,why:s,first:h,pick:i,told:f,fill:l,alive:p,whole:y,cells:g,open:v};})();PORTAL.shell.lang.more(PORTAL.cutSourceoutSentencesFrenchSpanish.SOURCEOUT_WORDS,PORTAL.cutSourceoutSentencesFrenchSpanish.SOURCEOUT_FRAMES);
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
var SOURCEPAPER_WORDS = [
["The page as it will be printed", "La page telle qu\u2019elle sera imprim\xE9e", "La p\xE1gina tal como se imprimir\xE1"],
["The page before", "La page pr\xE9c\xE9dente", "La p\xE1gina anterior"],
["The next page", "La page suivante", "La p\xE1gina siguiente"],
["The paper stands", "Sens du papier", "Posici\xF3n del papel"],
["Upright", "Portrait", "Vertical"],
["On its side", "Paysage", "Horizontal"],
["From page", "De la page", "Desde la p\xE1gina"],
["To page", "\xC0 la page", "Hasta la p\xE1gina"],
["Done. Open the report and print it, or save it as PDF.", "Termin\xE9. Ouvrez le rapport et imprimez-le, ou enregistrez-le en PDF.", "Listo. Abra el informe e impr\xEDmalo, o gu\xE1rdelo como PDF."],
["Print the pages", "Imprimer les pages", "Imprimir las p\xE1ginas"],
["Counting the pages\u2026", "Comptage des pages\u2026", "Contando las p\xE1ginas\u2026"],
["Making the pages\u2026", "Cr\xE9ation des pages\u2026", "Creando las p\xE1ginas\u2026"],
["So many columns stand very narrow. Hide some first, or turn the paper on its side.", "Tant de colonnes sont tr\xE8s \xE9troites. Masquez-en d\u2019abord, ou choisissez Paysage.", "Tantas columnas quedan muy estrechas. Oculte antes algunas, o ponga el papel en horizontal."],
["So many pages keep the browser busy for a while. From page and To page make fewer.", "Autant de pages occupent le navigateur un moment. De la page et \xC0 la page en font moins.", "Tantas p\xE1ginas ocupan el navegador un rato. Desde la p\xE1gina y Hasta la p\xE1gina hacen menos."],
["The words are small, so that every column fits.", "Les mots sont petits, pour que chaque colonne tienne.", "Las palabras son peque\xF1as, para que quepan todas las columnas."]
];
var SOURCEPAPER_FRAMES = [
[/^Page ([\d,]+) of ([\d,]+)$/, ["Page $1 sur $2", "P\xE1gina $1 de $2"]],
[/^([\d,]+) pages?$/, ["$1 pages", "$1 p\xE1ginas"]],
[/^([\d,]+) of ([\d,]+) pages$/, ["$1 sur $2 pages", "$1 de $2 p\xE1ginas"]],
[/^Could not count the pages: (.+)$/, ["Les pages n\u2019ont pas pu \xEAtre compt\xE9es : $1", "No se pudieron contar las p\xE1ginas: $1"]]
];
var names = { cutSourcepaperSentencesFrenchSpanish: { SOURCEPAPER_WORDS, SOURCEPAPER_FRAMES } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sourcepaper-sentences-french-spanish.ts", "carried": ["cutSourcepaperSentencesFrenchSpanish"], "dropped": [], "where": [] });
})();
PORTAL.srcpaper=(function(){"use strict";var a=PORTAL,b=[9.5,8.5,7.5,6.5,5.5],e=96/72,h=8,d=4,n=34,m=26,o=4000,p=2000;function j(a){return a?{W:976,H:717}:{W:717,H:976};}
function c(a){return String(a==null?"":a).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function f(b,d,c){var a=[];b=String(b==null?"":b);if(b.indexOf("\n")<0&&c(b)<=d)return[b];b.split("\n").forEach(function(e){if(c(e)<=d){a.push(e);return;}var b="";e.split(/(\s+)/).forEach(function(g){if(c(b+g.replace(/\s+$/,""))<=d){b+=g;return;}if(/^\s/.test(g)){a.push(b);b="";return;}if(b.trim())a.push(b.replace(/\s+$/,""));b="";for(var e=0,f=Array.from(g),h=0,i;e<f.length;e++){i=c(f[e]);if(b&&h+i>d){a.push(b);b="";h=0;}b+=f[e];h+=i;}});a.push(b.replace(/\s+$/,""));});return a;}
function t(r,o,s){var p=j(r.wide),q=o.length,a,l,c,g=p.W,d,k=2*h,f=function(a){return a.reduce(function(a,b){return a+b;},0);};for(a=0;a<b.length;a++){l=b[a]*e*1.02;c=o.map(function(b,a){return Math.ceil((r.nums[a]?b:Math.min(b,Math.max(s[a],7)))*l)+k;});if(f(c)<=g||a===b.length-1)break;}
var i=g-f(c),m=o.map(function(b,a){return Math.max(0,Math.ceil(b*l)+k-c[a]);}),n=f(m);if(i<0)d=c.map(function(d){return Math.max(k+b[a]*e,d*g/f(c));});else d=c.map(function(b,a){return b+(n>i?m[a]*i/n:m[a]);});if(f(d)>g)d=d.map(function(a){return a*g/f(d);});return{pt:b[a],w:d.map(function(a){return Math.floor(a*100)/100;}),small:a===b.length-1,tight:i<0,m:q};}
function i(a,s){var l=a.head.length,i=a.head.map(function(b){return a.letters(String(b),true);}),g=a.head.map(k),c=0,b=null;function k(c){var b=0;String(c).split(/\s+/).forEach(function(c){b=Math.max(b,a.letters(c));});return Math.min(b,12);}
function r(){return q(function(f){var e=a.at(f);for(var b=0;b<l;b++){var c=e[b];if(!c)continue;var d=c.indexOf("\n")<0?a.letters(c):Math.max.apply(null,c.split("\n").map(function(b){return a.letters(b);}));if(d>i[b])i[b]=d;if(!a.nums[b]&&f<p&&d>g[b])g[b]=Math.max(g[b],k(c));}});}
function q(b){return new Promise(function(d,e){c=0;(function g(){try{for(var f=Math.min(a.n,c+o);c<f;c++)b(c);if(c<a.n&&!(a.stopped&&a.stopped()))s(g);else d();}catch(a){e(a);}})();});}
return r().then(function(){var c=t(a,i,g),v=j(a.wide),y=c.pt*e*1.02,p=Math.round(c.pt*e*1.35),s=c.w.map(function(a){return(a-2*h)/y;}),w=function(b){return a.letters(b,true);};b={W:v.W,H:v.H,pt:c.pt,lh:p,cols:c.w,inside:s,small:c.small,tight:c.tight,pages:[],heads:a.head.map(function(b,a){return f(b,s[a],w);})};b.headed=Math.max.apply(null,b.heads.map(function(a){return a.length;}).concat([1]));var top=b.headed*p+2*d+2,r=v.H-n-m-top,x=r-a.notes.length*18-(a.notes.length?8:0),o=x,k=[];b.most=Math.max(1,Math.floor((r-2*d-1)/p));function u(){b.pages.push(k);k=[];o=r;}
return q(function(j){var m=a.at(j),c=1,e,b=0,h,i;for(e=0;e<l;e++){i=m[e];if(i&&(i.length>1)&&(i.indexOf("\n")>=0||a.letters(i)>s[e]))c=Math.max(c,f(i,s[e],a.letters).length);}
h=c*p+2*d+1;if(h>o&&h<=r&&k.length)u();while(h>o){var g=Math.floor((o-2*d-1)/p);if(g<1){if(!k.length)g=1;else{u();continue;}}g=Math.min(g,c-b);k.push([j,b,g]);b+=g;h=(c-b)*p+2*d+1;if(b>=c)return void(o=0);u();}
k.push([j,b,c-b]);o-=h;}).then(function(){if(k.length||!b.pages.length)u();return b;});});}
function g(a,b,g){var h=a.t||String,d=function(b,e,d){return"<"+b+(a.nums[d]?' class="n"':"")+">"+e.map(c).join("\n")+"</"+b+">";};return'<section class="pp pph so-p"><div class="pph-in" style="width:'+b.W+"px;height:"+b.H+'px"><div class="pph-head"><b translate="no">'+c(a.name)+"</b><span>"+c(a.date||"")+"</span></div>"+(g===0&&a.notes.length?'<div class="so-n">'+a.notes.map(function(a){return"<p>"+a+"</p>";}).join("")+"</div>":"")+'<table class="so-t" style="font-size:'+b.pt*e+"px;line-height:"+b.lh+"px;width:"+b.cols.reduce(function(a,b){return a+b;},0)+'px"><colgroup>'+b.cols.map(function(a){return'<col style="width:'+a+'px">';}).join("")+"</colgroup><thead><tr>"+b.heads.map(function(b,a){return d("th",b,a);}).join("")+"</tr></thead><tbody>"+b.pages[g].map(function(c){return"<tr"+(a.total&&c[0]===a.n-1?' class="z"':"")+">"+a.at(c[0]).map(function(g,e){return d("td",f(g,b.inside[e],a.letters).slice(c[1],c[1]+c[2]),e);}).join("")+"</tr>";}).join("")+'</tbody></table><div class="pph-foot"><span>'+c(h("Page "+String(g+1).replace(/\B(?=(\d{3})+$)/g,",")+" of "+String(b.pages.length).replace(/\B(?=(\d{3})+$)/g,",")))+"</span></div></div></section>";}
function q(a){return document.getElementById("shell-style").textContent+"@page{size:"+(a.wide?"landscape":"portrait")+";margin:0}";}
function k(b,f,d,e,h){var c=[],a=d;return new Promise(function(j,i){(function m(){try{for(var k=Math.min(e+1,a+40);a<k;a++)c.push(g(b,f,a));if(a<=e){if(b.told)b.told(a-d,e-d+1);if(b.stopped&&b.stopped())return void i(Object.assign(new Error(""),{name:"AbortError"}));h(m);}else j(l(b,c.join("\n")));}catch(a){i(a);}})();});}
function l(b,d,e){var a=document.documentElement;return'<!doctype html>\n<html lang="'+c(a.lang||"en")+'"'+(e?"":' data-report="1"')+' data-theme="light">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'+c(b.name)+"</title>\n<style>"+q(b)+'</style>\n</head>\n<body class="pp-doc">\n<main>\n'+d+"\n</main>\n</body>\n</html>\n";}
function r(){var a=document.createElement("div"),d=[new Map(),new Map()],c="0123456789 abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ.,:;-+%$/()'\"&";a.className="so-ruler";a.style.fontSize="100px";a.setAttribute("aria-hidden","true");function b(f,e){var b=20;a.textContent="";var c=f.map(function(d){var c=document.createElement("span");c.textContent=new Array(b+1).join(d);if(e)c.style.fontWeight="600";a.appendChild(c);return c;});document.body.appendChild(a);c.forEach(function(c,a){d[e].set(f[a],c.getBoundingClientRect().width/b/100);});a.remove();}
b(c.split(""),0);b(c.split(""),1);function e(e,f){var c=d[f],a=c.get(e);if(a===undefined){b([e],f);a=c.get(e);}return a;}
return function(f,c){var b=0,a,g=f.length,d;c=c?1:0;for(a=0;a<g;a++){d=f.charCodeAt(a);if(d>=0xd800&&d<0xdc00&&a+1<g){b+=e(f.slice(a,a+2),c);a++;}else b+=e(f.charAt(a),c);}return b;};}
function s(e){var c=e.h,L=a.shell.lang.t,y=0,f=0,b=null,v=0,p=null,o=false,d=[1,1],q=function(a){return a.toLocaleString("en-US");},m=false;var j=c("iframe",{cls:"so-frame",sandbox:"allow-same-origin",tabindex:"-1",title:"The page as it will be printed"}),u=c("div",{cls:"so-stage"},[j]),h=c("span",{cls:"pz-state","aria-live":"polite"}),K=c("p",{cls:"so-many",id:"pr-many","aria-live":"polite"}),x=c("div",{cls:"so-said so-few",id:"pr-notes"});var D=function(h,d,g,e){var b=c("button",{type:"button",cls:"ib",id:h,title:d,"aria-label":d},[a.icons.node({name:g,weight:1.9})]);b.addEventListener("click",function(){C(f+e);});return b;},z=D("pr-back","The page before","chevron-left",-1),G=D("pr-next","The next page","chevron-right",1),N=c("span",{id:"pr-at"});var B=a.panel.rows([{ctl:"seg",id:"pr-side",label:"The paper stands",opts:[["","Upright"],["wide","On its side"]],get:function(){return y?"wide":"";},set:function(a){y=a?1:0;F();}},{ctl:"num",id:"pr-from",label:"From page",min:1,max:1e6,step:1,dec:0,when:function(){return!!b&&b.pages.length>1;},get:function(){return d[0];},set:function(a){H(0,a);}},{ctl:"num",id:"pr-to",label:"To page",min:1,max:1e6,step:1,dec:0,when:function(){return!!b&&b.pages.length>1;},get:function(){return d[1];},set:function(a){H(1,a);}}]);var J=c("button",{type:"button",cls:"tb",text:"Close"}),s=c("button",{type:"button",cls:"tb pz-go",id:"pr-go",text:"Print the pages"});function H(c,a){var e=b?b.pages.length:1;a=Math.min(e,Math.max(1,Math.round(+a||1)));d[c]=a;if(d[0]>d[1])d[1-c]=a;C(d[c]-1);}
function w(){return d[1]-d[0]+1;}
function n(){var a=b?b.pages.length:0;B.paint();z.disabled=!a||f<1;G.disabled=!a||f>=a-1;s.disabled=!a||o;N.textContent=a?"Page "+q(f+1)+" of "+q(a):"";K.textContent=!a?"Counting the pages\u2026":(w()<a?q(w())+" of ":"")+q(a)+(a===1?" page":" pages");x.textContent="";e.tells().concat(b&&b.tight?[{k:"tight",t:"So many columns stand very narrow. Hide some first, or turn the paper on its side."}]:b&&b.small?[{k:"small",t:"The words are small, so that every column fits."}]:[]).concat(b&&w()>500?[{k:"much",t:"So many pages keep the browser busy for a while. From page and To page make fewer."}]:[]).forEach(function(a){x.appendChild(e.line(a));});}
function I(){if(!b)return;j.style.width=b.W+40+"px";j.style.height=b.H+40+"px";j.srcdoc=l(p,g(p,b,f),true);A();}
function A(){if(!b)return;var a=Math.min(1,(u.clientWidth-24)/(b.W+40),(u.clientHeight-24)/(b.H+40));j.style.transform="translate(-50%,-50%) scale("+a+")";}
function C(a){if(!b)return;f=Math.max(0,Math.min(b.pages.length-1,a));n();I();}
function F(){var c=++v;b=null;n();return e.read().then(function(h){var g=Object.assign({wide:!!y,name:e.name,date:a.shell.lang.day(),t:L,letters:r(),stopped:function(){return m||c!==v;}},h);return i(g,E).then(function(a){if(g.stopped())return;p=g;b=a;d=[1,a.pages.length];f=0;n();I();});}).catch(function(a){h.textContent="Could not count the pages: "+(a&&a.message||a);});}
function E(a){setTimeout(a,0);}
s.addEventListener("click",function(){if(!b||o)return;o=true;n();var c=Object.assign({},p,{stopped:function(){return m;},told:function(a,b){h.textContent=L("Making the pages\u2026")+" "+Math.floor(a/b*100)+"%";}});h.textContent="Making the pages\u2026";k(c,b,d[0]-1,d[1]-1,E).then(function(b){return a.shell.printText(b,e.name);}).then(function(a){h.textContent=a==="file"?"Done. Open the report and print it, or save it as PDF.":"";},function(a){if(!m)h.textContent=a&&a.message?"Could not create the file: "+a.message:"";}).then(function(){o=false;if(!m)n();});});var M=a.win.open({cls:"so-win",id:"pr-win",title:"Print",line:c("p",{cls:"pz-pg"},[c("b",{translate:"no",text:e.name})]),said:h,foot:[J,s],closed:function(){m=true;v++;if(t)t.disconnect();if(e.closed)e.closed();},body:c("div",{cls:"so-print"},[u,c("div",{cls:"so-turn"},[z,N,G]),c("div",{cls:"so-side"},[B.el,K,x])])}),t=window.ResizeObserver?new ResizeObserver(A):null;J.addEventListener("click",function(){M.close();});if(t)t.observe(u);F();s.focus();return M;}
return{planned:i,page:g,sheet:k,broken:f,open:s};})();PORTAL.shell.lang.more(PORTAL.cutSourcepaperSentencesFrenchSpanish.SOURCEPAPER_WORDS,PORTAL.cutSourcepaperSentencesFrenchSpanish.SOURCEPAPER_FRAMES);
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
function digits(v) {
if (typeof v !== "number" || !v || Math.abs(v) >= 1e-6) return String(v);
var m = /^(-?)(\d)(?:\.(\d+))?e-(\d+)$/.exec(String(v));
return m ? m[1] + "0." + "0".repeat(+m[4] - 1) + m[2] + (m[3] || "") : String(v);
}
function columnWorks(S, X, d, wait, all) {
var out = {}, n = d.rows.length, left = (d.calc || []).filter(function(c) {
var h = d.made && d.made[c && c.id];
return c && c.kind === "fm" && c.id && c.name && (all || !Array.isArray(h) || h.length !== n);
});
var dd = Object.assign({}, d, { made: Object.assign({}, d.made) }), own = function(k) {
return left.some(function(c) {
return S.ownKey(c) === k;
});
};
left.forEach(function(c) {
delete dd.made[c.id];
});
function one(c) {
if (!S.fmStands(dd, c)) return Promise.resolve([]);
var keys = S.fmKeys(c.fm), form = {}, fas = {}, mo = null;
for (var j = 0; j < keys.length; j++) {
var o1 = (dd.calc || []).filter(function(x) {
return x && x.id && x.name && S.ownKey(x) === keys[j];
})[0];
if (!o1 || !(form[j] = S.readAs(dd, o1))) continue;
fas[j] = o1.fa;
S.fmKeys(form[j]).forEach(function(k) {
if (keys.indexOf(k) < 0) keys.push(k);
});
}
Object.keys(form).forEach(function(j2) {
(mo = mo || {})[j2] = { fm: form[j2], fa: fas[j2], of: [], by: X.rekeyed(form[j2], function(k) {
return "s" + keys.indexOf(k);
}) };
});
var vals = keys.map(function(k) {
return S.columnOf(dd, S.keyNow(dd, k) || k).vals;
}), m = Math.max(1, keys.length), way = {};
vals.forEach(function(v, i) {
if (v.some(function(x) {
return typeof x === "number";
})) way[i] = 1;
});
var t = X.unkeyed(c.fm, n, function(k) {
return keys.indexOf(k);
}), s = X.lazy({ n: n + 1, m: m + 1, way, tg: d.sheet && d.sheet.tg, at: function(slot, r2) {
var v = r2 && vals[slot] ? vals[slot][r2 - 1] : null;
return v == null ? "" : digits(v);
} }), got = new Array(n), r = 1, text = false, z;
s = X.act(s, { k: "edit", box: { r0: 1, r1: n, c0: m, c1: m }, t: X.guarded(t), asis: !c.fa });
if (mo) s = X.owned(X.looks(s, "-"), mo);
return new Promise(function(go) {
(function on() {
for (z = Math.min(n, r + 2e4 - 1); r <= z; r++) {
var x = X.result(s, r, m), v = x ? x.v : null;
if (v && typeof v === "object") v = null;
else if (typeof v === "boolean") v = x.t;
else if (typeof v === "number" && x.t !== "" && isNaN(+x.t)) v = x.t;
if (v === "") v = null;
if (typeof v === "string") text = true;
got[r - 1] = v === void 0 ? null : v;
}
if (r <= n) {
wait(on);
return;
}
if (!c.is) c.is = text ? "dim" : c.avg ? "avg" : "sum";
delete c.avg;
if (c.is === "dim") got.forEach(function(v2, i) {
if (typeof v2 === "number") got[i] = String(v2);
});
else if (text) got.forEach(function(v2, i) {
if (typeof v2 === "string") got[i] = null;
});
go(got);
})();
});
}
return (function next() {
if (!left.length) return Promise.resolve(out);
var i = 0;
while (i < left.length - 1 && S.fmKeys(left[i].fm).some(own)) i++;
if (S.fmKeys(left[i].fm).some(own)) i = 0;
var c = left.splice(i, 1)[0];
return one(c).then(function(l) {
out[c.id] = dd.made[c.id] = l;
return next();
});
})();
}
var names = { cutSheetfaceColumnFormulaWorked: { digits, columnWorks } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sheetface-column-formula-worked.ts", "carried": ["cutSheetfaceColumnFormulaWorked"], "dropped": [], "where": [] });
})();
PORTAL.sheetface=(function(){"use strict";var a=PORTAL,i=300000,f=50000,c={};function b(a){return String(a==null?"":a).toLowerCase();}
var e=new WeakMap();function h(f,e,g,h){var d=f.words,b=f.at,a=d.length-1!==e||g?h(d):null,c=null;if(a||b){c=new Int32Array(a?a.at.length:e);c.forEach(function(f,d){var e=a?a.at[d]:d+1;c[d]=b?b[e]:e;});}
return{to:c,turned:!!a&&(a.across||a.at.length!==e),tot:a&&!a.tot?null:a?a.tot.map(function(a){return b?b[a]:a;}):[]};}
function k(q){var d=a.cells,y=a.grid,m=a.sources,O=q.rec,n=q.raw||{},u=q.table,w=u.rows.length,ai={},S=!!O.file,r=q.seen,j={n:w,list:null,seen:!!r};u.cols.forEach(function(b,a){ai[b]=a;});var k=j.cols=O.cols.map(function(d){var b={key:d.key,label:d.label,is:d.kind,over:(u.over||c)[d.key]||null,what:d.what,icon:d.icon,own:d.own!==undefined,at:ai[d.key]};var g=m.dayAt(u,d.key),i=g<0||d.kind==="month"?null:u.dims[d.key]||[];if(g>=0){b.kind="month";b.get=function(d){var a=u.rows[d],c=a[g];return c!=null?c:i?m.written(i[a[b.at]]):a[b.at];};b.write=function(a){return typeof a==="number"?m.dayWords(a):/^\d{4}-\d{2}$/.test(a)?q.month(a):a==null?"":String(a);};b.find=function(a){return b.write(a)+" "+y.monthOf(a);};}
else if(d.kind==="month"){b.kind="month";b.write=q.month;b.find=function(a){return a?q.month(a)+" "+a:"";};}
else if(d.kind==="dim"){var e=u.dims[d.key]||[];b.kind="text";b.asks={name:function(a){return e[a]==null?"":String(e[a]);}};b.raw=function(a){return e[a];};b.write=function(c){var b=e[c];return b==null?"":a.filters?a.filters.called(b,e):String(b);};b.find=b.says=function(a){return m.written(e[a]);};var h=d.own===undefined?m.saidAt(u,d.key):-1;if(h>=0){b.says1=function(c){var a=u.rows[c];return a[h]!=null?String(a[h]):m.written(e[a[b.at]]);};}}
else{b.kind="num";b.nf=d.own===undefined?m.formOf(n,d.key):null;b.nf0=d.own===undefined?m.filed(n,d.key):null;var f=d.own===undefined?m.saidAt(u,d.key):-1,j=(b.nf&&b.nf.k!=="num")||(b.nf0&&b.nf0.k!=="num");if(f>=0||j)b.says1=function(c){var a=u.rows[c];return f>=0&&a[f]!=null?String(a[f]):m.figWords(a[b.at],b.nf,b.nf0);};b.write=q.figure;b.find=function(a){return a==null?"":String(a);};}
return b;});var E=q.was,aD=E&&E.table&&E.table.rows===u.rows&&E.table.dims===u.dims&&E.cols.length===k.length&&k.every(function(b,c){var a=E.cols[c];return a.key===b.key&&a.label===b.label&&a.is===b.is&&a.at===b.at&&JSON.stringify(a.over)===JSON.stringify(b.over);})&&JSON.stringify(E.calc)===JSON.stringify(n.calc);j.table=u;j.calc=n.calc;var B=j.desc=aD?E.desc:{n:w,cols:k,at:function(c,d){var a=k[d],b=a.get?a.get(c):u.rows[c][a.at];return b===undefined?null:b;}};var aE=function(a,c){var b=B.at(c,a);return k[a].says1?k[a].says1(c):k[a].kind==="num"?(b==null?"":g(b)):(k[a].says||k[a].write)(b);};var aS=function(m,e,j){var b=k[m],h=u.rows,i=b.at,l=b.kind==="num",f=b.kind==="dim"?u.dims[b.key]||[]:null,d=new Array(j),a,c;for(a=0;a<j;a++){c=b.get?b.get(e+a):h[e+a][i];if(b.says1)d[a]=b.says1(e+a);else if(l)d[a]=c==null?"":g(c);else if(f){c=f[c];d[a]=c==null?"":String(c);}else d[a]=(b.says||b.write)(c===undefined?null:c);}return d;};var t={},o={},W={},M={},l,U=function(a){return a+1;},A=function(a){return a-1;},aa=false,G=null;var ad=function(b,a){t[k[a].key]=b;o[b]=a;if(k[a].kind==="num"&&(k[a].own||!r||S))W[b]=1;};var L=r&&n&&n.source&&n.source.table&&n.source.table.c,K=L?(r.at?r.at[m.headAt(n)]:m.headAt(n)):0,top=function(b){var a=L?d.rowNow(b,K):0;return a>0?a:0;};if(!r){var ac=null;k.forEach(function(b,a){ad(a,a);if(b.own)(ac=ac||{})[a]=1;else if(O.cols[a].was)M[a]={was:O.cols[a].was,now:b.label};});var aG={};k.forEach(function(a,b){if(a.nf0)aG[b]=a.nf0;});l=d.lazy({n:w+1,m:k.length,own:ac,way:W,nf:aG,tg:n&&n.sheet&&n.sheet.tg,whose:O.id,all:!!n&&n.counted===1,at:function(b,a){return a?aE(b,a-1):k[b].label;},run:function(c,b,a){return aS(c,b-1,a);}});}else{l=r.sheet;var $={},aq={},av=d.cols(l),F,X=n.labels||{},I=[];k.forEach(function(a,c){if(a.own)I.push(c);else $[b(X[a.key]==null?a.key:X[a.key])]=c;});for(F=0;F<av;F++){var au=String(d.shows(l,K,F)).replace(/\s+/g," ").trim().slice(0,60)||"Column "+(F+1),N=au,aQ=1;while(aq[b(N)])N=au+" "+(++aQ);aq[b(N)]=1;if($[b(N)]!==undefined&&!(L&&(F<L[0]||F>L[1])))ad(d.colId(l,F),$[b(N)]);}
k.forEach(function(e){var g=t[e.key],a=g===undefined?-1:s(l,g),h,f;if(a<0||!(u.labels||c)[e.key])return;h=d.shows(l,K,a);if(b(X[e.key])===b(e.label))return;f=d.act(l,{k:"put",at:[K,a],t:e.label});M[g]={was:h,now:d.shows(f,K,a)};l=f;});var Q=h(r,w,n.counted,q.rowsIn),ag=Q.to,ah=Q.turned,aC=d.rows(l);if(ag){var Z=new Int32Array(aC).fill(-1);ag.forEach(function(b,a){Z[b]=a;});aa=true;G=Z;U=function(a){return ag[a];};A=function(a){return a<aC?Z[a]:-1;};}
if(ah)A=null;var aK=((n.source||c).adds||[]).map(function(a){return r.at?r.at[a]:a;});if(I.length&&!ah){var aN=av;l=d.plus(l,I.length,function(b,c){if(!c)return k[I[b]].label;var a=A(c);return a<0||a>=w?"":aE(I[b],a);});I.forEach(function(a,b){ad(d.colId(l,aN+b),a);});}
if(Object.keys(W).length)l=d.asFile(l,W);if(!ah&&!n.counted&&Q.tot)d.addsKnown(l,Q.tot.filter(function(a){return aK.indexOf(a)<0;}));if(d.merges(l).length){var ax={};k.forEach(function(a){if(t[a.key]!==undefined)ax[t[a.key]]=a.kind==="num";});var ar=m.headAt(n);l=d.namesIn(l,ax,r.at?r.at[ar]:ar);}}
if(!r)d.addsKnown(l,[]);if(A)A=(function(a){return function(c){var b=a(c);return b<w?b:-1;};})(A);function s(c,e){for(var a=0,b=d.cols(c);a<b;a++)if(d.colId(c,a)===e)return a;return-1;}
var J=[];for(var _=0;_<d.cols(l);_++)J.push(d.colId(l,_));var C=function(a){return o[a]===undefined?"#"+a:k[o[a]].key;},D=function(a){return t[a]!==undefined?t[a]:/^#\d+$/.test(a)?+a.slice(1):-1;};function aB(b,c){var a={};(u.dims[k[b].key]||[]).forEach(function(c,b){a[c]=b;});return c.map(function(b){return b==="Not given"&&a[b+"\u200b"]!==undefined?a[b+"\u200b"]:a[b===""?"Not given":b];}).filter(function(a){return a!==undefined;});}
j.unticks=function(a,b){return r||k[a].get?aB(a,b):b;};j.keys=J.map(C);j.slot=D;j.key=C;j.col=function(a){return o[a]===undefined?-1:o[a];};j.place=s;j.row=function(a){return U(a);};j.own=function(a){return o[a]!==undefined&&k[o[a]].own;};var aH=l;l=d.wearing(l,m.look.clean(n.look,j.keys),D,function(a){return o[a]===undefined||k[o[a]].over?"":k[o[a]].is;});if(d.values(l).total)k.forEach(function(b){var c=b.own?s(l,t[b.key]):-1,e=d.rows(l)-1,f=a.formula.addr;if(c>=0&&e>1&&/^(sum|avg)$/.test(b.is)&&!d.raw(l,e,c))l=d.act(l,{k:"put",at:[e,c],t:b.over&&s(l,t[b.over.a])>=0&&s(l,t[b.over.b])>=0?d.divSay({a:s(l,t[b.over.a]),b:s(l,t[b.over.b]),n:b.over.sn,m:b.over.sm},e-1):"=SUBTOTAL("+(b.is==="sum"?9:1)+","+f(1,c)+":"+f(e-1,c)+")",own:1});});j.apart=!!r&&(m.headLow(n)||!A||(aa&&(function(){var b={},a,e=m.headAt(n),c=r.words;for(a=0;a<w;a++)if(U(a)!==a+1)return true;for(a=w+1;a<d.rows(l);a++)b[a]=1;return c.some(function(c,a){return a>e&&b[r.at?r.at[a]:a]&&c.some(function(a){return/\S/.test(String(a==null?"":a));});});})()));if(j.apart||q.table1)l=d.owned(l,j.apart?null:H,j.apart?"This sheet is not one table from its first row on. Press Add a column, then Calculate: the column is made on its table.":"",!!q.table1);var H=null,ab=function(a){return D(m.keyNow(n,a)||a);};(n.calc||[]).forEach(function(a){var b=a&&m.ownKey(a);if(t[b]!==undefined)(H=H||{})[t[b]]={fm:m.asFormula(n,a),fa:a.fa,by:j.apart?"":d.rekeyed(m.readAs(n,a),function(b){var a=ab(b);return a>=0?"s"+a:null;}),of:(a.kind==="fm"?m.fmKeys(a.fm):[a.of||a.a,a.b]).map(ab).filter(function(a){return a>=0;})};});if(H)l=d.owned(l,H);j.formula=function(c,f,g){var b=H&&H[d.colId(c,g)],e=b&&b.fm&&f?d.unkeyed(b.fm,d.body(c,1)[1]-1,function(a){return s(c,ab(a));}):"";return e?a.formula.shift(e,f-1,0):"";};var z=d.values(l),p=l,aJ=l;j.start={};if(z.fr&&z.fl&&!d.why(l,{k:"sort",by:[{c:0}],head:1,look:1})){z.fl.forEach(function(c){var a=d.filterAs(c)||Object.assign({},c),b=d.colId(l,c.c);if(!r&&a.in&&o[b]!==undefined)a.in=aB(o[b],a.in).map(String);j.start[b]=a;});p=d.act(l,{k:"filter",c:null,f:null});}
j.look=function(){var a=m.look.clean(n.look,j.keys),b=z.hc?z.hc.map(function(a){return C(d.colId(l,a));}):[];if(!b.length&&!z.fzc)return a;a=JSON.parse(JSON.stringify(a));if(b.length)a.hide=(a.hide||[]).concat(b.filter(function(b){return(a.hide||[]).indexOf(b)<0;}));if(z.fzc&&!a.hold)a.hold=1;return m.look.clean(a,j.keys);};j.sheet=function(f,e){var a=m.look.clean(f,j.keys),c={},b=e?aJ:p;if(z.hc||z.fzc)b=d.act(b,{k:"set",v:{hc:0,fzc:0}});Object.keys(a.cw||{}).forEach(function(b){c[D(b)]=a.cw[b];});return a.order||a.cw||a.hide?d.laid(b,{order:(a.order||j.keys).map(D),cw:c,hide:(a.hide||[]).map(D)}):b;};function T(a){return k[a].kind==="num"&&!!k[a].nf0&&k[a].nf0.k==="pct";}
function V(a,b){return typeof a==="number"||(a!==""&&a!=null&&isFinite(+a))?+(a*b).toPrecision(15):a;}
function as(d,b){if(b.r)return T(d)&&a.filters.figure(b.r)?{r:as(d,b.r)}:b;if(!T(d)||!("min"in b||"max"in b))return b;var c=Object.assign({},b);if("min"in b)c.min=V(b.min,100);if("max"in b)c.max=V(b.max,100);return c;}
j.setMine=function(a){j.mine={};Object.keys(a||{}).forEach(function(c){var b=D(c);if(b>=0)j.mine[b]=a[c];});};j.setMine(m.look.clean(n.look,j.keys).mine);j.mines=function(){var b={},a=0;Object.keys(j.mine).forEach(function(c){b[C(+c)]=j.mine[c];a++;});return a?b:undefined;};j.levels=function(a,b){return(a.key>=0?[[a.key,a.dir,a.how]].concat(a.then||[]):[]).map(function(a){var top=/^c:/.test(a[2]||"")?a[2].slice(2):"",e=b(a[0]),c;if(top&&!r){c=new Set(d.dyed(p,s(p,a[0]),[top]));return{c:e,down:a[1]<0,rank:function(a){return c.has(a+1)?0:1;}};}return{c:e,down:a[1]<0,top:top||undefined,hand:a[2]?null:j.mine[a[0]]||null};}).filter(function(a){return a.c!==undefined&&a.c>=0;});};var an=function(a){return!!(a.q||a.key>=0||a.only||Object.keys(a.filters).some(function(b){return a.filters[b];}));};var az=function(a){return an({q:a.q,key:-1,only:a.only,filters:a.filters});};j.order=function(b,h){j.found=null;j.list=null;if(!an(b))return null;var l,i,c,n={};if(!r){var k=b.only,f=null;Object.keys(b.filters).forEach(function(g){var a=b.filters[g],c;if(!a||!a.dye)return;c=d.dyed(p,s(p,+g),a.dye).map(function(a){return a-1;});if(f){var e=new Set(c);f=f.filter(function(a){return e.has(a);});}else f=c;});if(f){if(k){var t=new Set(k.rows);f=f.filter(function(a){return t.has(a);});}k={rows:f};}
Object.keys(b.filters).forEach(function(a){if(b.filters[a]&&!b.filters[a].dye&&o[a]!==undefined)n[o[a]]=as(o[a],b.filters[a]);});var q=j.levels(b,function(a){return o[a];}),m=k||q.some(function(a){return a.rank;})?"":JSON.stringify([b.q||"",q,n,a.kpiHost&&a.kpiHost.today?a.kpiHost.today():""]),g=m?e.get(B):null;if(g&&g.sig===m){c=g.l;h.g=g.g;}else{c=y.order(B,{q:b.q,by:q,filters:n,only:k},h.g||(h.g={}));if(m)e.set(B,{sig:m,l:c,g:h.g,rows:h.g.rows});}
j.list=c;j.found=az(b)?(g&&g.l===c?g.rows:h.g.rows):null;l=new Array(c.length);for(i=0;i<c.length;i++)l[i]=c[i]+1;if(z.total&&d.rows(p)>w+1)l.push(w+1);return l;}
c=d.order(p,{head:1,q:b.q,fl:Object.keys(b.filters).filter(function(a){return b.filters[a];}).map(function(e){var c=s(p,+e),a=b.filters[e];return a.k?Object.assign({},a,{c:c}):d.filterOf(c,a);}).filter(Boolean),by:j.levels(b,function(a){return s(p,a);}),only:b.only?{rows:b.only.rows.map(U)}:null},h);j.found=az(b)?h.found:null;if(G)c=c.filter(function(a){return G[a]>=0;});if(A)j.list=c.map(A);return z.total&&d.rows(p)>1&&c[c.length-1]!==d.rows(p)-1?c.filter(function(a){return a!==d.rows(p)-1;}).concat([d.rows(p)-1]):c;};j.counts=function(a){return z.total&&a.length&&a[a.length-1]===d.rows(p)-1?a.length-1:a.length;};j.shown=function(){return j.list;};j.whyOrder=function(a){return r&&(l.low||d.merges(l).length)?d.why(l,a==="filter"?{k:"filter",c:0,f:{k:"v",v:[]},head:1}:{k:"sort",by:[{c:0}],head:1,look:1}):"";};function ay(a){return function(b){return/^\d{4}-\d{2}$/.test(b)?q.month(b):a(b);};}
j.ways=function(m,h,e,n){var l=o[m],b=r||!!e,f=b?d.asks(e||p,e?n:s(p,m)):y.askOf(B,l),g=h.list||[],j=!b&&h.kind==="text"?f.name:String,i=b?d.byAsk(e||p):-1;return{days:g.some(function(a){return a[2];}),months:g.map(function(a){return a[0];}).filter(function(a){return/^\d{4}-\d{2}$/.test(a);}),get top(){return h.kind==="month"?f.top:"";},now:f.now,month:q.month,raw:j,id:function(d){var b=a.filters.bare,c=g.filter(function(a){return b(j(a[0]))===b(d);})[0];return c?String(c[0]):null;},by:b?(i>=0?String(d.shows(e||p,0,i)).trim():""):(k.filter(function(a){return a.kind==="num"&&a.is!=="avg";})[0]||c).label||""};};function aM(b){var a=y.askOf(B,b);return{count:q.count,old:!!a.now&&a.top<a.now,kept:y.kept(B,b)};}
j.offer=function(t){var l=o[t],b=l===undefined?null:k[l];if(!r&&b.get)return{kind:"month",list:b.offer||(b.offer=y.dated(y.column(B,l))),text:b.write};if(!r){var f=q.facts(b.key),m=T(l)?0.01:1;return{kind:b.kind,list:y.offers(f),text:function(a){return b.write(a);},lo:f?V(f.min,m):undefined,hi:f?V(f.max,m):undefined,per:m!==1&&(b.nf||c).k==="pct"};}
var i=s(p,t),a=d.offer(p,i,b?b.kind:j.kind(t).is==="month"?"month":/^(sum|avg)$/.test(j.kind(t).is)?"num":"text",true);if(G&&a.kind!=="num"){var g={},u=false,h,e;for(h=1;h<G.length;h++)if(G[h]<0){e=String(d.shows(p,h,i)).trim();if(a.kind==="month"&&d.rules.monthKey(e)){g["~"+e]=(g["~"+e]||0)+1;e=d.rules.monthKey(e);}g["~"+e]=(g["~"+e]||0)+1;u=true;}var v=function(a){return a.map(function(a){return[a[0],a[1]-(g["~"+a[0]]||0)].concat(a[2]?[v(a[2])]:[]);}).filter(function(a){return a[1]>0;});};if(u)a.list=v(a.list);}
var n=a.kind==="num"&&G&&b&&A?q.facts(b.key):null;if(n&&!a.per){a.lo=n.min;a.hi=n.max;}
return{kind:a.kind,list:a.list,text:a.kind==="month"?ay(d.writes(p,i)):d.writes(p,i),lo:a.lo,hi:a.hi,per:a.per};};j.asSheet=function(c,a){if(a.k)return a;var b=o[c];return d.filterOf(0,!r&&a["in"]?{"in":a["in"].map(function(a){return m.written((k[b].raw||k[b].write)(+a));})}:a);};j.ticks=function(a,c){if(k[a].get)return c.map(function(b){return typeof b==="number"?m.written((u.dims[k[a].key]||[])[b]):String(b);});if(!r)return c.map(String);var b=[];var d=(u.dims[k[a].key]||[]).indexOf("Not given\u200b")>=0;c.forEach(function(e){var c=(k[a].raw||k[a].write)(e);if(c==null)c="";if(c!=="Not given"||!d)b.push(c==="Not given"?c:m.written(c));if(c==="Not given")b.push("");});return b;};j.dyes=function(a){return d.dyesIn(p,s(p,a));};j.chip=function(j,b){if(b.dye)return String(d.shows(p,0,s(p,j))).trim()+": "+b.dye.map(q.dye||String).join(", ");var f=o[j],h=f===undefined?null:k[f],g=b.r?(a.filters.figure(b.r)?"num":"text"):"in"in b?"text":"from"in b||"to"in b?"month":"num",e=r?s(p,j):-1,l=h?h.label:String(d.shows(p,0,e)).trim(),i=g==="num"&&(r?d.offer(p,e,"num").per:T(f)&&(h.nf||c).k==="pct");return y.chip({label:l,kind:g,write:g==="month"?q.month:g==="text"&&!b.r?(r?ay(d.writes(p,e)):h.write):function(a){return q.figure(i?+(a*100).toPrecision(15):a)+(i?"%":"");}},b,b.r?(r?d.saidOf(p,e,q.count):aM(f)):{count:q.count});};j.kind=function(d,c,e){var b=o[d],a=b===undefined?null:k[b];if(a)return{is:a.is,what:a.what,icon:a.icon};return q.kind(c==null?"":c,e||[]);};var x=aD&&E.all()||{key:null,words:null},af=k.map(function(b,a){return a;}).filter(function(a){return k[a].is==="sum"&&t[k[a].key]!==undefined;}),v=null,Y=null;j.opened=function(a){v=a;Y=a?d.adds(a).rows.length:null;};var P=x.key==="all"?x:null;j.all=function(){return P;};function aF(e,c){var b=k[e].nf;return b&&b.k!=="pct"?d.rules.tword({t:a.formula.numSay(c),nf:b},{}).t:q.figure(c);}
var aI=k.map(function(b,a){return a;}).filter(function(a){return k[a].over&&t[k[a].key]!==undefined;}),ao=function(b){for(var a=0;a<k.length;a++)if(k[a].key===b)return a;return-1;};function ap(e,c){var b=e===undefined?null:k[e].nf;if(c===null)return"";return{t:b?d.rules.tword({t:a.formula.numSay(Math.round(c*(b.k==="pct"?1e4:100))/(b.k==="pct"?1e4:100)),nf:b},{}).t:q.figure(c),how:"div"};}
function aL(j,g){var e=k[j].over,h=y.column(B,ao(e.a)),i=y.column(B,ao(e.b)),f=0,d=0,b,c,l=g?g.length:w;for(b=0;b<l;b++){c=g?g[b]:b;if(h[c]==null||!i[c])continue;f=a.exact.add(f,h[c]);d=a.exact.add(d,i[c]);}return ap(j,d?e.n*f/d/e.m:null);}
function ae(a){return q.count(a)+" of "+q.count(w)+(w===1?" row":" rows");}
function at(a,b){x={key:a,words:am(b)};if(a==="all")P=x;return x.words;}
function am(b){var d={all:b&&j.found?ae(b.length):"All "+q.count(b?b.length:w)};if(a.ledger)a.ledger.did("gridFoot");af.forEach(function(e){if((u.mixed||{})[k[e].key]){d[t[k[e].key]]="";return;}var j=y.column(B,e),g=0,f,i=b?b.length:w,h;for(f=0;f<i;f++){h=j[b?b[f]:f];if(h!=null)g=a.exact.add(g,h);}d[t[k[e].key]]=aF(e,k[e].nf0&&k[e].nf0.k==="pct"&&(k[e].nf||c).k!=="pct"?+(g/100).toPrecision(15):g);});aI.forEach(function(a){d[t[k[a].key]]=aL(a,b);});return d;}
j.foot=function(e,a,c){var b=function(c){if(!c||!a||!v||a===v)return c;var e=null;for(var b=0;b<d.cols(a);b++){var f=d.colId(a,b);if(c[f]&&(c[f].how||j.per(a,b)==="avg")&&!j.overIn(a,b)){e=e||Object.assign({},c);e[f]="";}}return e||c;};return b(aO(e,a,c&&function(a){c(b(a));}));};var aO=function(h,a,e){var f=!j.found&&a?d.runs(a):null;if((!af.length&&!(v&&a&&v!==a&&aA(a).length))||(h&&!h.length)||(a&&d.values(a).total&&d.rows(a)>1))return false;if(f||(a&&d.looks(a)&&d.rows(a)<d.rows(l))||!A||(v&&a&&(d.looks(a)?d.growing(a).length:!d.sameRows(v,a))))return aT(a,e);var b=j.found||"all";if(b==="all"&&P)x=P;if(x.key===b)return x.words;var c=j.list,g=(c?c.length:w)*k.filter(function(a){return a.kind==="num";}).length;if(g<=i||!e)return at(b,c);if(x.due===b){x.tell=e;return null;}x={key:null,words:null,due:b,tell:e};q.wait(function(){var a=x.tell;if(j.list!==c||x.due!==b)return;a(at(b,c));});return null;};j.per=function(f,g){var b=d.colId(f,g),a=o[b]===undefined?null:k[o[b]],c=!!a&&m.perMade(n,a.key),e=d.perSet(f,b);if(a&&m.handKind(n,a.key))return"";return(e===undefined?c:e)?"avg":c?"sum":"";};var aj=new WeakMap();j.kindIn=function(a,c){var h=d.colId(a,c),f=aj.get(a),l=[],b,i,e=j.col(h),g=function(b){return(f[c]=(/^(sum|avg)$/.test(b)&&j.per(a,c))||b);};if(!f)aj.set(a,f={});if(f[c])return f[c];if(d.looks(a)&&(b=j.grownAs(a,c))!==null)return g(b||"none");if(e>=0&&(m.headLow(n)||String(d.shows(a,0,c)).trim()===String(k[e].label).trim())){if(k[e].over&&!d.looks(a)&&!j.overIn(a,c))return g(m.isRate((n.calc||[]).filter(function(a){return a&&m.ownKey(a)===k[e].key;})[0]||{},n)?"avg":"sum");return g(j.kind(h).is);}
for(b=1,i=Math.min(d.footRow(a)>0?d.footRow(a):d.rows(a),1000);b<i;b++)l.push(d.raw(a,b,c).charAt(0)==="="?d.shows(a,b,c):d.raw(a,b,c));b=j.kind(-1,d.shows(a,0,c),l).is;if(e>=0&&d.perSet(a,h)!==undefined&&/^(sum|avg)$/.test(b)&&/^(sum|avg)$/.test(k[e].is))b=k[e].is;return g(b);};var al=new WeakMap();j.overIn=function(b,i){var f=al.get(b),g=d.colId(b,i),l=o[g]===undefined?null:k[o[g]],r,a,v,u,e,h,p,q;if(!f)al.set(b,f={});if(f[i]!==undefined)return f[i];f[i]=null;r=d.growing(b).length?d.growing(b):null;if(r&&(d.looks(b)?r.some(function(a){return a.slot===g;}):true)){a=R.get(b);if(!a)R.set(b,a=j.mades(b));v=a&&Object.assign({},n,{calc:a.calc});u=a&&a.keys[g]&&a.calc.filter(function(b){return m.ownKey(b)===a.keys[g];})[0];e=u?m.divided(u,v):a&&a.keys[g]===undefined&&l?l.over:null;h=function(e){for(var d in(a||c).keys||c)if(a.keys[d]===e)return s(b,+d);return t[e]===undefined?-1:s(b,t[e]);};}else{e=l&&l.over;h=function(a){return t[a]===undefined?-1:s(b,t[a]);};}
if(!e||(p=h(e.a))<0||(q=h(e.b))<0||j.kindIn(b,p)!=="sum"||j.kindIn(b,q)!=="sum")return null;return(f[i]={a:p,b:q,n:e.sn,m:e.sm});};function aR(c,i){var h={};for(var b=0;b<d.cols(c);b++){var e=d.colId(c,b),g=i[e],a=o[e]===undefined?null:k[o[e]],f=a?m.perOf(n,a.key)&2:0;if(!g)continue;if(j.per(c,b)==="avg"&&(a&&(a.over||m.perMade(n,a.key))||(j.grownAs(c,b)||(a?a.is:""))!=="avg"))f|=1;if(f)h[g]=f;}return h;}
var ak=new WeakMap();var R=new WeakMap();j.grownAs=function(c,k){if(!d.looks(c))return null;var l=d.growing(c),i=d.colId(c,k),h=l.filter(function(a){return a.slot===i;})[0],g=false,b,a;if(!h)return null;if(!h.t)return"";for(b=1;b<Math.min(d.rows(c),201);b++){a=d.result(c,b,k);if(!a||a.v==null||a.v===""||typeof a.v==="object")continue;if(typeof a.v!=="number"||a.w)return"dim";g=true;}
if(!g)return"";var e=R.get(c),f;if(!e)R.set(c,e=j.mades(c));f=e&&e.keys[i];a=f&&e.calc.filter(function(a){return m.ownKey(a)===f;})[0];b=Object.assign({},n,{calc:e.calc,look:Object.assign({},n.look,{per:undefined})});return a&&(m.divided(a,b)||m.isRate(a,b))?"avg":"sum";};function aA(a){var e=ak.get(a),c,f,g,b;if(e)return e;ak.set(a,e=[]);var h=d.growing(a);for(c=0;c<d.cols(a);c++){b=d.colId(a,c);if((o[b]!==undefined&&!h.some(function(a){return a.slot===b&&k[o[b]].is!=="sum";}))||!d.made(a,c))continue;if(d.looks(a)&&h.some(function(a){return a.slot===b;})){if(j.grownAs(a,c)==="sum")e.push(b);continue;}for(g=[],f=1;f<Math.min(d.rows(a),201);f++)g.push(d.shows(a,f,c));if(j.kind(o[b]===undefined?b:-1,String(d.shows(a,0,c)),g).is==="sum")e.push(b);}return e;}
function aP(c,b){var h=v||l,e=d.body(h,1)[1]-1,a=b-e,i=function(a){return!/\S/.test(d.said(c,a,a)[0].join(""));},g=function(a,b){return d.said(a,1,b).filter(function(a){return!/\S/.test(a.join(""));}).length;};if(a<=0)return a;if(d.rows(c)*d.cols(c)<=f)return a-Math.min(a,Math.max(0,g(c,b)-g(h,e)));while(a>0&&i(b)){a--;b--;}return a;}
function aT(a,F){var i=d.adds(a),u=d.body(a,1)[1]-1,g={},h=[[1,u]],y=null,E=0;if(aa&&d.rows(a)*d.cols(a)<=f){y=d.said(a,0,u);var B=[],C=y.filter(function(c,b){var a=c.some(function(a){return/\S/.test(a);});if(a)B.push(b);return a;}),G=C.length>1?q.rowsIn(C):{at:[]};h=[];G.at.forEach(function(c){var a=B[c],b=h[h.length-1];if(i.has(a))return;E++;if(b&&b[1]===a-1)b[1]=a;else h.push([a,a]);});}
var p=d.runs(a),D=d.looks(a)&&d.rows(a)<d.rows(l);g.all=p?ae(p.rows.length-(i.rows.length?p.rows.filter(i.has).length:0)):D?ae(u-i.rows.length):"All "+q.count(y?E:Math.max(0,w+aP(a,u)-i.rows.length+(Y===null?d.adds(l).rows.length:Y)));var e=af.map(function(a){return t[k[a].key];}).filter(function(b){return s(a,b)>=0;}).concat(aA(a)),c=0,b=null,x=[],r=0;if(!h.length)return false;for(var n=0;n<d.cols(a);n++)if(j.overIn(a,n))x.push([d.colId(a,n),j.overIn(a,n)]);var m=v&&A&&!p&&!D&&d.addsAlike(v,a)?am(null):null,z=function(l){for(;c<e.length;c++){if(m&&d.sameColumn(v,a,e[c])){g[e[c]]=m[e[c]];continue;}var k=s(a,e[c]);b=b||d.totals(a,h.map(function(a){return{r0:a[0],r1:a[1],c0:k,c1:k};}));if(!b.more(l))return false;var j=b.sum();g[e[c]]=j.n?(o[e[c]]!==undefined?aF(o[e[c]],j.sum):q.figure(j.sum)):"";b=null;}
for(;r<x.length;r++){var i=x[r][1],f=x[r][0];if(m&&m[f]!==undefined&&d.sameColumn(v,a,f)&&d.sameColumn(v,a,d.colId(a,i.a))&&d.sameColumn(v,a,d.colId(a,i.b))){g[f]=m[f];continue;}b=b||d.divTotals(a,i,h);if(!b.more(l))return false;g[f]=ap(o[f],b.sum());b=null;}return true;};if(z(20000))return g;if(!F){while(!z(1e6));return g;}(function a(){q.wait(function(){if(z(20000))F(g);else a();});})();return null;}
j.named=function(b,h){var f={};for(var a=0;a<d.cols(b);a++){var c=d.colId(b,a),e=v?s(v,c):-1,g=String(d.shows(b,top(b),a));if(e>=0&&g!==String(d.shows(v,top(v),e)))f[(h&&h[c])||C(c)]=g;}return f;};function aw(a,b){if(b.fa)a.fa=1;return a;}
j.mades=function(f){var h=d.growing(f),a=(n.calc||[]).slice(),i=Math.floor(+n.calcN||0),e={keys:{},anew:[],said:[],none:[]},o=d.body(f,1)[1]-1,k={};if(!h.length)return null;a.forEach(function(b){var a=/^c(\d+)$/.exec(String(b&&b.id));if(a)i=Math.max(i,+a[1]);});h=h.filter(function(a){if(!a.t)e.none.push(a.name);return!!a.t;});h.forEach(function(a){a.key=a.was?"f"+C(a.slot).slice(1):"fc"+(++i);e.keys[a.slot]=a.key;});for(var g=0;g<d.cols(f);g++)k[g]=e.keys[d.colId(f,g)]||(j.col(d.colId(f,g))<0?null:C(d.colId(f,g)));var l=function(c,e){for(var a=0;a<d.cols(f);a++)if(a!==c&&b(d.shows(f,0,a)).trim()===b(e))return true;return false;};h.forEach(function(g){var j=d.keyed(g.t,1,o,function(a){return k[a]==null?null:k[a];}),i=g.key.slice(1),h,p,q=((d.cell(f,1,s(f,g.slot))||c).nf||c).k==="pct";if(!j.t){e.none.push(g.name);delete e.keys[g.slot];return;}
if(g.was){for(h=0;h<a.length;h++)if(a[h].id===i){if(m.asFormula(n,a[h])===j.t&&a[h].fa===g.fa)return;a[h]=aw({id:i,kind:"fm",name:a[h].name,fm:j.t,avg:q?1:undefined},g);p=a[h];}e.said.push("Column changed: "+p.name);}
else{g.name=d.freeName(m.tidy(g.name)||"New column",function(c){return a.some(function(a){return b(a.name)===b(c);})||l(s(f,g.slot),c);},40);a.push(aw({id:i,kind:"fm",name:g.name,fm:j.t,avg:q?1:undefined},g));e.said.push("Column added: "+g.name);}e.anew.push(i);});m.ownReaders(Object.assign({},n,{calc:a}),h.filter(function(a){return a.was&&e.anew.indexOf(a.key.slice(1))>=0;}).map(function(a){return a.key;})).forEach(function(b){if(b.kind==="fm"&&e.anew.indexOf(b.id)<0){a[a.indexOf(b)]=m.anew(b);e.anew.push(b.id);}});e.calc=a;e.calcN=i;return e;};j.grown=function(a){var b=d.growing(a),h=d.body(a,1)[1]-1,f={},e=b.length?d.worns(a,function(a){return"~"+a;}):c,g={};b.forEach(function(a,b){if(!a.was)f[a.slot]="~"+b;});d.columns(a,true).forEach(function(a){g[a]=1;});return b.map(function(b){var k=s(a,b.slot),i=b.was?{key:C(b.slot)}:{at:k,name:b.name},l=b.t?d.keyed(b.t,1,h,function(c){var b=d.colId(a,c);return f[b]||(j.col(b)<0?null:C(b));}):c;i.t=l.t||"";if(b.was)return i;if(d.width(a,k)>0)i.w=d.width(a,k);if(!g[k])i.hide=1;if(d.perSet(a,b.slot))i.per=1;["wear","top","end"].forEach(function(a){var c=e[a]&&e[a]["~"+b.slot];if(c)i[a]=c;});return i;});};j.regrown=function(a,f){var c={},g=d.body(a,1)[1]-1,e=function(b){return c[b]!==undefined?s(a,c[b]):D(m.keyNow(n,b)||b)<0?-1:s(a,D(m.keyNow(n,b)||b));},b=function(b){if(!d.why(a,b))a=d.act(a,b);};f.map(function(b,a){return[b,a];}).filter(function(a){return!a[0].key;}).sort(function(a,b){return a[0].at-b[0].at;}).forEach(function(j){var e=j[0],f=Math.min(e.at,d.cols(a)),i=d.cols(a),h={},g;b({k:"insert",what:"col",at:f});if(d.cols(a)===i)return;g=c["~"+j[1]]=d.colId(a,f);b({k:"put",at:[0,f],t:e.name,name:1});["wear","top","end"].forEach(function(a){if(e[a]){h[a]={};h[a].x=e[a];}});a=d.wearing(a,h,function(){return g;});if(e.per)a=d.perNoted(a,function(a){return a===g?1:undefined;});if(e.w)b({k:"size",what:"col",from:f,to:f,v:e.w});if(e.hide)b({k:"hide",what:"col",box:{r0:0,r1:0,c0:f,c1:f}});});f.forEach(function(f,i){var c=e(f.key||"~"+i),h=c>=0&&f.t?d.unkeyed(f.t,g,e):null;if(h&&f.key&&!d.takes(a,c))a=d.turned(a,d.colId(a,c));if(h)b({k:"put",at:[1,c],t:h});});return a;};j.adds=function(){return d.addsHeld(l);};j.kept=function(a,p){var r=a,g=S||!!d.looks(a);a=d.looks(a,"");var x=d.columns(a,true),w={},e=[],q,c,u=d.values(a),h,y={},z;x.forEach(function(b){w[d.colId(a,b)]=1;});for(c=0;c<d.cols(a);c++)e.push({slot:d.colId(a,c),w:d.width(a,c),own:d.isOwn(a,c),name:null});Object.keys(M).forEach(function(c){var b=s(a,+c);if(b>=0&&d.shows(a,top(a),b)===M[c].now)a=d.act(a,{k:"put",at:[top(a),b],t:M[c].was});});if(u.hc)a=d.act(a,{k:"set",v:{hc:0}});e.forEach(function(c,b){c.name=String(d.shows(a,top(a),b)).replace(/\s+/g," ").trim().slice(0,60);});a=d.less(a);var t=(n.look||{}).order?j.look().order.map(D).filter(function(a){return a>=0;}):null,v=e.map(function(a){return a.slot;}),l=!S&&!!t&&t.filter(function(a){return v.indexOf(a)>=0;}).join()===v.filter(function(a){return t.indexOf(a)>=0;}).join();if(l&&d.keptAs(a))a=d.stays(d.laid(a,{order:d.keptAs(a)}),J.filter(function(a){return!(o[a]!==undefined&&k[o[a]].own);}));else if(S||l){var f={},i;J.forEach(function(b,a){f[b]=a;});h=[];for(c=0;c<d.cols(a);c++)h.push(d.colId(a,c));i=h.filter(function(a){return f[a]!==undefined;}).sort(function(a,b){return f[a]-f[b];});h.forEach(function(b,a){if(f[b]===undefined)i.splice(a?i.indexOf(h[a-1])+1:0,0,b);});a=d.stays(d.laid(a,{order:i}),J.filter(function(a){return!(o[a]!==undefined&&k[o[a]].own);}));}
q=Math.max(j.hold|0,g&&u.fzc?1:0);return{sheet:a,look:function(h){var x=h.labels||{},u={},c={order:[],hide:[],cw:{},rows:j.rows},v={},f={};h.cols.forEach(function(a){u[b(x[a])]=a;});var z=Array.isArray(h.typed)?h.typed[m.headAt(h)]||[]:[];e.forEach(function(h,n){var k=h.name||String(z[s(a,h.slot)]||"").trim()||"Column "+(n+1),j=k,m=1,i;if(!h.own){while(v[b(j)])j=k+" "+(++m);v[b(j)]=1;}i=p&&p[h.slot]||(h.own||d.looks(r)?C(h.slot):u[b(j)]);if(i==null)return;f[h.slot]=i;if(g||l||e.some(function(a){return a.own;}))c.order.push(i);if(!w[h.slot])c.hide.push(i);if(h.w>0&&(g||h.own))c.cw[i]=h.w;});if(g)Object.assign(c,d.worns(r,function(a){return f[a]||"#"+a;}));if(g){var i={},o=d.worns(aH,function(a){return a;}).wear||{};Object.keys(o).forEach(function(a){if(o[a].nf)i[a]=o[a].nf;});Object.keys(i).forEach(function(g){var a=f[g],e=function(a){return!!a&&!!a.nf&&JSON.stringify(d.rules.nfOf(a.nf))===JSON.stringify(d.rules.nfOf(i[g]));},b=a&&c.wear&&c.wear[a];if(!a)return;if(!b||!b.nf){if(i[g].k!=="pct"){c.wear=Object.assign({},c.wear);c.wear[a]=Object.assign({},b,{nf:m.TYPED});}}else if(e(b)){delete b.nf;if(!Object.keys(b).length)delete c.wear[a];}
["top","end"].forEach(function(b){if(c[b]&&e(c[b][a]))delete c[b][a].nf;});});}
var t={};Object.keys(j.mine).forEach(function(a){if(f[a])t[f[a]]=j.mine[a];});c.mine=t;if(n.look&&n.look.tot)c.tot=n.look.tot;c.per=aR(r,f);if(q)c.hold=q;var y=h.cols.concat(k.filter(function(a){return a.own;}).map(function(a){return a.key;}),Object.keys(p||{}).map(function(a){return p[a];}));if(!e.some(function(b,a){return b.slot!==J[a];}))delete c.order;return m.look.clean(c,y);}};};return j;}
var g=a.cutSheetfaceColumnFormulaWorked.digits;function m(e,f,d){var b=a.cells,c=a.sources;return a.cutSheetfaceColumnFormulaWorked.columnWorks({ownKey:c.ownKey,fmStands:c.fmStands,fmKeys:c.fmKeys,readAs:c.readAs,columnOf:c.columnOf,keyNow:c.keyNow},{rekeyed:b.rekeyed,unkeyed:b.unkeyed,guarded:b.guarded,lazy:b.lazy,act:b.act,looks:b.looks,owned:b.owned,result:b.result},e,f,d);}
function d(d){var b=a.cells,f=b.rows(d),j=b.cols(d),e=0,c=0,g,i=function(a){return b.said(d,a,a)[0].some(function(a){return/\S/.test(a);});},h=function(a){while(a<f&&!i(a))a++;return a;};e=h(0);if(e>=f)return{row:-1,col:-1,more:false};for(;c<j-1;c++){g=b.shows(d,0,c)!==""?0:b.jump(d,0,c,1,0)[0];if(b.shows(d,g,c)!=="")break;}
return{row:e,col:c,more:h(e+1)<f};}
function j(b){var c=a.cells,f=d(b),g=c.last(b),e=function(e,a,d){if(a<=d)b=c.act(b,{k:"delete",what:e,from:a,to:d});};if(f.row<0)return b;e("row",g[0]+1,c.rows(b)-1);e("col",g[1]+1,c.cols(b)-1);e("row",0,f.row-1);e("col",0,f.col-1);return b;}
function l(g,h){var f=a.cells,b=d(g),e=[],c;if(b.row<0)return e;e.push({k:"insert",what:"row",at:b.row,n:1});for(c=b.col;c<=f.last(g)[1];c++)e.push({k:"put",at:[b.row,c],t:(h||"Column")+" "+a.formula.colAZ(c-b.col)});return e;}
return{of:k,lines:h,works:m,begins:d,cut:j,unnamed:l};})();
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
var SHEET_WORDS = [
["Make it the Total row", "En faire la ligne Total", "Convertirlo en la fila Total"],
["Leave it out", "Ne pas la compter", "No contarla"],
["Leave it as it is", "Laisser tel quel", "Dejarlo como est\xE1"],
["The total stands in the Total row now.", "Le total se trouve maintenant dans la ligne Total.", "El total est\xE1 ahora en la fila Total."],
["A row that holds a total is not counted any more.", "Une ligne qui contient un total n\u2019est plus compt\xE9e.", "Una fila que contiene un total ya no se cuenta."],
["Merged cells stand in the way. Press again to take them apart, each row with its word, and sort.", "Des cellules fusionn\xE9es g\xEAnent. Appuyez encore pour les s\xE9parer, chaque ligne avec son mot, et trier.", "Hay celdas combinadas en medio. Pulse otra vez para separarlas, cada fila con su palabra, y ordenar."],
["Newest day", "Dernier jour", "\xDAltimo d\xEDa"],
["The day before", "La veille", "El d\xEDa anterior"],
["This week", "Cette semaine", "Esta semana"],
["Last week", "La semaine derni\xE8re", "La semana pasada"],
["Last 7 days", "7 derniers jours", "\xDAltimos 7 d\xEDas"],
["Last quarter", "Le trimestre dernier", "El trimestre pasado"],
["Today", "Aujourd\u2019hui", "Hoy"],
["Yesterday", "Hier", "Ayer"],
["Put in", "Ins\xE9rer", "Insertar"],
["Take out", "Supprimer", "Quitar"],
["Filters are off. Ctrl+Shift+L brings them back.", "Les filtres sont retir\xE9s. Ctrl+Maj+L les remet.", "Los filtros est\xE1n quitados. Ctrl+May\xFAs+L los devuelve."],
["Filters are on.", "Les filtres sont en place.", "Los filtros est\xE1n puestos."],
["Copied in between.", "Copi\xE9 entre les autres.", "Copiado entre las dem\xE1s."],
["Moved in between.", "D\xE9plac\xE9 entre les autres.", "Movido entre las dem\xE1s."],
["Moved. The formulas that read these cells follow them.", "D\xE9plac\xE9. Les formules qui lisent ces cellules les suivent.", "Movido. Las f\xF3rmulas que leen estas celdas las siguen."],
["Copy cells of this sheet first: their look goes with them.", "Copiez d\u2019abord des cellules de cette feuille : leur aspect les suit.", "Copie antes celdas de esta hoja: su aspecto va con ellas."],
["Copy cells first.", "Copiez d\u2019abord des cellules.", "Copie antes unas celdas."],
["The values are pasted.", "Les valeurs sont coll\xE9es.", "Los valores est\xE1n pegados."],
["The look is pasted.", "L\u2019aspect est coll\xE9.", "El aspecto est\xE1 pegado."],
["Pasted turned.", "Coll\xE9 en tournant.", "Pegado girado."],
["What this line says", "Ce que dit cette ligne", "Lo que dice esta l\xEDnea"],
["Drop them clear of where they stand, or above or below in the same columns.", "D\xE9posez-les hors de leur place, ou plus haut ou plus bas dans les m\xEAmes colonnes.", "Su\xE9ltelas fuera de su sitio, o m\xE1s arriba o m\xE1s abajo en las mismas columnas."]
];
var SHEET_FRAMES = [
[/^Row ([\d,]+) holds a total of the rows over it and is counted as a row itself\.$/, ["La ligne $1 contient un total des lignes au-dessus et est elle-m\xEAme compt\xE9e comme une ligne.", "La fila $1 contiene un total de las filas de arriba y se cuenta tambi\xE9n como una fila."]],
[/^([\d,]+) rows hold a total of the rows over them and are counted as rows themselves: ([\d, \u2026]+)\.$/, ["$1 lignes contiennent un total des lignes au-dessus et sont elles-m\xEAmes compt\xE9es comme des lignes : $2.", "$1 filas contienen un total de las filas de arriba y se cuentan tambi\xE9n como filas: $2."]]
];
var names = { cutGridsheetFrenchSpanish: { SHEET_WORDS, SHEET_FRAMES } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/gridsheet-french-spanish.ts", "carried": ["cutGridsheetFrenchSpanish"], "dropped": [], "where": [] });
})();
(function(){"use strict";var a=window.PORTAL,c=a.grid.kit,B=c.list,b=c.h,z=c.rowsOf,w=c.edgeDrag,v=c.dropOff,u=c.dropMark,x=c.headCell,y=c.headSet,p=c.filterList,e=c.low,o=c.field,t=c.TALL,s=c.PLUS;var h=["M6 9l6 6 6-6"],d=96,q=96,f={compact:28,normal:34,tall:44},n=46,l=4,i=1000,m=20000;var k={colour:1,look:1,size:1,border:1,cv:1,dv:1,hide:1,show:1,filter:1,set:1};var r="Here a look goes on the whole column: a newer file keeps it by its column, and could not keep that of one cell.";var j=false;document.addEventListener("keydown",function(){j=true;},true);document.addEventListener("pointerdown",function(){j=false;},true);var g=0;function A(e3,E){if(g&&E.mode!=="read"){a.said.hush(g);g=0;}
var A=a.cells,aa=a.formula,au=E.id,I=E.said||{},M=E.mode==="read",W=A.sheet(E.sheet),B=W,Z=!M&&!!A.looks(W),ab=M||Z,bx=false,bz=!!E.plain,$=a.history.make({change:function(){if(I.line)I.line();},back:function(){P();bB($.undo(br));}});var D=A.select(B,null,{cell:[A.rows(B)>1?1:0,0]}),C=D.a.slice(),K=false,bL=null,bC=false,b0=false,bM=null,_=null,ad=[0,0],F=null,bD=null,c0=0,b_=0,af=null,az=null,dT=[],S=null,bc=[],ak=typeof WeakMap==="function"?new WeakMap():null;var O=b("small",{cls:"gd-note",role:"status",text:E.note}),top=b("thead"),a5=b("tbody"),bF=b("tfoot"),aj=b("table",{cls:"gd-et","aria-label":E.label},[top,a5,bF]);var J={q:"",key:-1,dir:1,filters:{},only:null},R=null,Y=null,aW=null,eC={},ap=M,c6=E.hold|0,cy=f[E.rows]||f.normal,aV=cy,aU=null,c4=0,bv=false;var aH=function(a,c){return b("div",{cls:a,"aria-hidden":c?null:"true"});},a0={body:[aH("gd-lm gd-et",1),aH("gd-la"),aH("gd-lb")],head:[aH("gd-lh gd-lhm gd-et",1),aH("gd-lh"),aH("gd-lh gd-lhb")],bodyL:[aH("gd-lc gd-lcm gd-et",1),aH("gd-lc"),aH("gd-lc gd-lcb")],headL:[aH("gd-lh gd-ld gd-ldm gd-et",1),aH("gd-lh gd-ld"),aH("gd-lh gd-ld gd-ldb")]},cw=a0.body[1],c8=a0.body[2],ar={};var aq=n,a3=null,bl=window.matchMedia&&window.matchMedia("(pointer:coarse)").matches?30:18;var H=null,bd=false,cc=[],dc=-1,bk={},ag={},U=[],ac=-1,aL=new Map(),a1={},b6=null,cd=0,cv=0,bb=[],ce=0,db=20000;var bj=b("div",{cls:"gd-tot",id:au+"-tot"}),bV=b("span",{cls:"gd-hear",role:"status"});var bA=new WeakMap(),al={key:"",t:0},b9=33;var cb=false,a$=null,at=false,bn=0,X=null,be={t:0,n:0,key:""},dI=0,ai=new WeakMap(),b8=null,c5=null,a2=null,ah=null,aT=new Map(),c9=typeof navigator!=="undefined"&&/Mac|iP(hone|ad|od)/.test(navigator.platform||"");var G=b("div",{cls:"gd-esc"},[cw].concat(a0.head,a0.bodyL,a0.headL,aj,a0.body[0],c8));function de(d,a){var c=b("button",{type:"button",cls:"btn gd-add",id:au+"-"+a},[E.icon(s),b("span",{text:d})]);if(Z&&a==="row"){c.setAttribute("aria-disabled","true");c.title=A.looks(W);}else if(Z)c.title="Add a column worked out by a formula";c.addEventListener("click",function(){var b=a==="col"?A.cols(B):A.rows(B),c=a==="col"?-1:A.footRow(B);if(Z&&a==="row")ao();else if(Q({k:"insert",what:a,at:b})){if(c>0)b=c;V(a==="col"?(Z?1:0):b,a==="col"?b:0);T();}});return c;}
var eI=de("Row","row"),eH=de("Column","col"),aB=b("div",{cls:"gd-flt",id:au+"-flt",hidden:""}),cr=b("p",{cls:"muted gd-nil",hidden:""}),L=b("div",{cls:"gd-ed gd-sh"+(Z?" gd-lk":"")+(M?" gd-kept":""),id:au},[aB,b("div",{cls:"gd-box"},[G,cr,bj]),b("div",{cls:"gd-efoot"},M?[O]:[eI,eH,O]),bV]);if(M)L.classList.add("gd-seen");L.classList.toggle("gd-low",aV<34);function as(){return G.scrollTop*a4.k();}
function bK(a){G.scrollTop=a4.k()>1?a/a4.k():a;}
function bU(){return bF.firstChild?bF.offsetHeight:0;}
function aK(a){return R&&a?R[a-1]:a;}
function aN(){return Y||B;}
function cR(a){return aK(a)+1;}
function bf(){var b=L.getRootNode?L.getRootNode():document,a=b.activeElement;return a&&a.hasAttribute&&a.hasAttribute("data-r")&&G.contains(a)?a:null;}
function aR(a){return[+a.getAttribute("data-r"),+a.getAttribute("data-c")];}
function bG(a){return a.closest("td,.gd-mi");}
function aA(b,a){return G.querySelector('[data-r="'+b+'"][data-c="'+a+'"]');}
function bR(a){if(ag[a])return 0;var b=A.width(B,a);return b>0?Math.max(36,Math.round(b*d)):Math.max(q,Math.round(Math.min(l,A.wide(S?S.n[a]||0:0))*d),Math.min(l*d,dF(S?S.h[a]||0:0)));}
function dF(a){return Math.round(A.wide(a)*d)+24+2*(b9-1);}
function e9(b,h){if(a.ledger)a.ledger.did("sheetFit");var e=0,g=Math.min(A.rows(B),i),d;var f=A.holds(B,"nf",{c:b});S.h[b]=(f?A.tells(B,0,b).t:ay(0,b)).length;S.k[b]=h?null:undefined;for(var c=1;c<g;c++){d=(f?A.tells(B,c,b).t:ay(c,b)).length;if(d>e)e=d;}
S.n[b]=e;S.f[b]=A.has(B,b)||(S.ov&&S.ov[b])?1:0;}
function eW(a,j){var b=a&&a.k,d=a&&a.what==="col";if(b==="put")return{cols:[a.at&&+a.at[1]]};var c=function(a){a=a||{};var b=+a.c0,c=a.c1==null?b:+a.c1;return[Math.min(b,c),Math.max(b,c)];};if(b==="edit"){var e=c(a.box);return{from:e[0],to:e[1]};}
if(b==="fill"){var f=c(a.from),i=c(a.to);return{from:Math.min(f[0],i[0]),to:Math.max(f[1],i[1])};}
if(b==="carry"){var g=c(a.from),h=c(a.to);return{from:Math.min(g[0],h[0]),to:Math.max(g[1],h[1])};}
if(b==="paste")return{from:a.at?+a.at[1]:0,to:Infinity};if(k[b]||(!d&&(b==="insert"||b==="move")))return{};if(b==="replace"&&a.cells)return{cols:a.cells.map(function(a){return a[1];})};if(d&&(b==="insert"||b==="delete"||b==="move"))return{remap:j};return{all:true};}
function eX(){var g=A.cols(B),j=ak&&ak.get(B),k=bc,a,f;bc=[];if(j){S=j;return;}
var h=!S||k.some(function(a){return a.all||(a.from!=null&&!isFinite(a.from))||(a.cols&&!a.cols.every(isFinite));}),c=S,e={};S={n:[],f:[],h:[],k:[],ov:{}};A.lying(B,[0,Math.min(A.rows(B),i)-1]).forEach(function(b){for(var a=b[1];a<b[1]+b[3];a++)S.ov[a]=1;});if(!h){var d=c.n.map(function(b,a){return a;});k.forEach(function(b){if(b.cols)b.cols.forEach(function(a){e[a]=1;});if(b.from!=null)for(f=b.from;f<=Math.min(b.to,g-1);f++)e[f]=1;if(b.remap){var c=new Map(),a,h=A.cols(b.remap);for(a=0;a<h;a++)c.set(A.colId(b.remap,a),d[a]);d=[];for(a=0;a<g;a++)d.push(c.has(A.colId(B,a))?c.get(A.colId(B,a)):-1);}});for(a=0;a<g;a++){var b=a<d.length?d[a]:-1;if(b==null||b<0||b>=c.n.length||e[a]||c.f[b]||S.ov[a])e[a]=1;else{S.n[a]=c.n[b];S.f[a]=c.f[b];S.h[a]=c.h[b];S.k[a]=c.k[b];}}}
for(a=0;a<g;a++)if(h||e[a])e9(a,!!c);if(ak)ak.set(B,S);}
function aZ(a){var b=A.height(B,a);return b>0?Math.max(22,Math.round(b*d)):aL.get(a)||(a?aV:b9);}
function ay(b,a){return A.reads(B,b,a);}
function aJ(f,e){var a=aN(),b=Y?aK(f):f,c=A.raw(a,b,e),d=c?null:A.lies(a,b,e);return d?d.t:c;}
function bt(e){var d=bM.r,a=0,c=d.length,b;while(a<c){b=(a+c)>>1;if(d[b]<=e)a=b+1;else c=b;}return e*aV+(a?bM.sum[a-1]:0);}
function aP(){var b=A.cols(B),a;bC=false;b9=(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ctl-h"))||32)+1;aV=A.height(B,1)&&!A.heights(B).some(function(a){return a[0]===1;})?Math.max(22,Math.round(A.height(B,1)*d)):cy;fj();eX();ei();_=[0];for(a=0;a<b;a++)_.push(_[a]+bR(a));}
function a_(a){return bt(H.at(a));}
function cl(b){var a=H.at(b);return bt(H.has(b)?a+1:a);}
function ei(){var c=A.rows(B),a=[],e=0,b=function(b,d){if(b>0&&b<c&&H.has(b))a.push([H.at(b),d]);};A.heights(B).forEach(function(a){b(a[0],Math.max(22,Math.round(a[1]*d)));});aL.forEach(function(c,a){if(!A.height(B,a))b(a,c);});if(aL.size)a.sort(function(a,b){return a[0]-b[0];});bM={r:[],sum:[]};a.forEach(function(a){bM.r.push(a[0]+1);bM.sum.push(e+=a[1]-aV);});L.style.setProperty("--gd-hh",aZ(0)-1+"px");}
function fj(){var d=A.values(B),e=A.cols(B),b=A.plan(B),c=b?(b.row[0]===0?0:b.row[1]===0?1:Infinity):0,g={},f,a;H=b?{p:b,n:b.n-(c<Infinity?1:0),line:function(a){return a<c?a:a+1;},row:function(d){var a=d<c?d:d+1;return b.row[a]<0?b.sub[a]:b.row[a];},at:function(d){var a=b.at(d);return a>c?a-1:a;},has:function(a){return!a||b.has(a);}}:{p:null,n:A.rows(B)-1,line:function(a){return a+1;},row:function(a){return a+1;},at:function(a){return a-1;},has:function(){return true;}};bd=A.asTable(B);f=bd||A.holds(B,"bd")||A.merges(B).length>0;bk={};(d.dv||[]).forEach(function(a){bk[a.c]=a;});(d.cv||[]).forEach(function(a){g[a.c]=1;});dc=A.sumRow(B);for(cc=[],a=0;a<e;a++)cc.push(!!(f||g[a]||bk[a]||["f","nf","runs","r"].some(function(b){return A.holds(B,b,{c:a});})));bb=[];U=A.columns(B);ag={};if(U.length<e){for(a=0;a<e;a++)ag[a]=1;U.forEach(function(a){delete ag[a];});}a=Math.min(Math.max(c6,d.fzc?1:0),U.length-1);ac=a>0?U[a-1]:-1;fu();al.on=!!A.runs(B);L.classList.toggle("gd-table",bd);L.classList.toggle("gd-fz",ac>=0);}
function fu(){var a=A.ties(B),b=function(e,d){var b=[],c=[],a=[];e.forEach(function(d){while(a.length&&a[a.length-1][1]<d[0])a.pop();if(a.length)return;(b[d[3]-1]||(b[d[3]-1]=[])).push(d);c.push(d);if(d[2])a.push(d);});return{by:b,ends:c.sort(function(a,b){return a[1]-b[1];}),deep:d,n:d};};if(!a3||a3.of!==a)a3={of:a,row:b(a.r,a.deep[0]),col:b(a.c,a.deep[1])};aq=n+a3.row.n*bl;L.style.setProperty("--gd-nw",aq+"px");L.style.setProperty("--gd-tw",a3.row.n*bl+"px");L.style.setProperty("--gd-th",a3.col.n*bl+"px");L.style.setProperty("--gd-tl",bl+"px");}
function ep(e,b,d){var a,c;if(e){a=U.indexOf(b)+d;return a<0?-1:a>=U.length?Infinity:U[a];}a=(b?H.at(b):-1)+d;if(a===-1)return b?0:-1;if(a<-1)return-1;if(a>=H.n)return Infinity;c=H.row(a);return typeof c==="number"?c:b;}
function er(i,d,e){var c=a3[d?"col":"row"],h,k,j=function(d,f,e){var a=0,c=d.length,b;while(a<c){b=(a+c)>>1;if(d[b][e]<f)a=b+1;else c=b;}return a;};if(!c.n)return i;h=ep(d,e,-1);k=ep(d,e,1);c.by.forEach(function(f,g){var a=f[j(f,e,1)];if(a&&a[0]<=e&&(!a[2]||d)){var c=b("i",{cls:"gd-tie"+(h<a[0]?" gd-tie0":""),"aria-hidden":"true"});c.style[d?"top":"left"]=g*bl+"px";i.appendChild(c);}});var f={},g={},a;for(a=j(c.ends,h,1);a<c.ends.length&&c.ends[a][1]<e;a++)(f[c.ends[a][3]]||(f[c.ends[a][3]]=[])).push(c.ends[a]);for(a=c.ends.length-1;a>=0&&c.ends[a][1]>=fr(d);a--)if(c.ends[a][0]>e&&k>=c.ends[a][0])(g[c.ends[a][3]]||(g[c.ends[a][3]]=[])).push(c.ends[a]);[f,g].forEach(function(a,b){Object.keys(a).forEach(function(c){i.appendChild(fw(d,a[c],c-1,b?(f[c]?2:0):g[c]?1:0));});});return i;}
function eq(c){var b=a.shell&&a.shell.lang;return b&&b.t?b.t(c):c;}
function fr(b){if(b)return U[U.length-1];for(var a=H.n-1;a>=0;a--)if(typeof H.row(a)==="number")return H.row(a);return 0;}
function fw(a,c,k,j){var e=!!c[0][2],d=c[0],f=c[c.length-1][1],h=a?[aa.colAZ(d[0]),aa.colAZ(f)]:[cR(d[0]),cR(f)],i=eq(e?(a?"Open columns":"Open rows"):a?"Fold columns":"Fold rows")+" "+(f>d[0]?h.join("\u2013"):h[0]);var g=b("button",{type:"button",cls:"gd-tieb"+(j?" gd-tie"+j:""),tabindex:"-1","data-tie":(a?"col":"row")+":"+c.map(function(a){return a[0]+"-"+a[1];}).join(","),title:i,"aria-label":i,"aria-expanded":String(!e)},[b("span",{},[E.icon(e?["M6 12h12","M12 6v12"]:["M6 12h12"])])]);g.style[a?"top":"left"]=k*bl+"px";return g;}
function fs(a){["row","col"].forEach(function(d){for(var e=a3[d].n?a3[d].n+1:0,c=1;c<=e;c++){var f=d==="col",h=eq(c===e?(f?"Open every group of columns":"Open every group of rows"):c===1?(f?"Fold every group of columns":"Fold every group of rows"):f?"Fold the columns from depth":"Fold the rows from depth")+(c>1&&c<e?" "+c:""),g=b("button",{type:"button",cls:"gd-lv gd-lv-"+d+(c===e?" gd-lvz":""),tabindex:"-1","data-lv":d+":"+c,title:h,"aria-label":h,text:String(c)});g.style[d==="col"?"top":"left"]=(c-1)*bl+"px";a.appendChild(g);}});return a;}
function c1(c,a){if(M){var b=c.reduce(function(b,a){return A.act(b,a);},W);if(b===W)return;W=b;B=R?A.picked(W,R):W;if(ak)ak.set(B,S);aP();bo();ax(true);if(a)a();if(I.folded)I.folded(W);return;}Q(c,{still:true});if(a)a();T();}
function e1(b,c,a){return function(){var g=A.rows(B)-1,d=a[1]+1;while(d<=g&&!H.has(d))d++;if(d>g)for(d=a[0]-1;d>0&&!H.has(d);d--);if(d>0){var h=G.getBoundingClientRect().top+G.clientTop+aC();bK(Math.max(0,a_(d)-(b-h)));}ax(true);N();var e=c(),f=e?e[0].getBoundingClientRect().top-b:0;if(e&&Math.abs(f)>=1){G.scrollTop+=f;ax(true);}};}
function ft(g){var b=g.closest(".gd-tieb"),d=g.closest(".gd-lv"),a;if(!b&&!d)return false;aI();P();if(d){a=d.getAttribute("data-lv").split(":");c1([{k:"fold",what:a[0],level:+a[1]}]);return true;}
a=b.getAttribute("data-tie").split(":");var f=b.getAttribute("aria-expanded")==="true"?1:0,c=a[1].split(",").map(function(b){return{k:"fold",what:a[0],at:b.split("-").map(Number),shut:f};}),e=c.map(function(a){return A.why(B,a);}).filter(Boolean)[0];if(e){aQ(e);return true;}
c1(c,a[0]==="row"?e1(b.getBoundingClientRect().top,function(){var b=L.querySelector('[data-tie="'+a.join(":")+'"]');return b?[b,0]:null;},c[0].at):null);return true;}
function fv(c,b){var a=A.unfolds(B,c,b);if(!a.length)return;c1(a);O.textContent=a.length>1?"The groups it stands in were opened.":"The group it stands in was opened.";}
function d5(a){if(bb[a]===undefined){bb[a]=A.owed(B,a,H.p)>db;if(bb[a]&&!ce)ce=setTimeout(dN,0);}return bb[a];}
function dN(){ce=0;if(!L.isConnected)return;var b=bb.indexOf(true),d=Date.now(),c=false;if(b<0)return;while(!c&&Date.now()-d<12){if(a.ledger)a.ledger.did("sheetFacts");c=A.warm(B,b,H.p,db);}
if(c){bb[b]=false;Array.prototype.forEach.call(G.querySelectorAll('[data-r][data-c="'+b+'"]'),function(a){aO(a);});if(A.values(B).total)Array.prototype.forEach.call(G.querySelectorAll('[data-r="'+(A.rows(B)-1)+'"]'),function(a){aO(a);});ec();if(am()){am();cp();N();}}
if(bb.indexOf(true)>=0)ce=setTimeout(dN,0);}
function ec(){Array.prototype.forEach.call(a5.querySelectorAll("tr.gd-grp"),function(c){var b=+c.getAttribute("data-at"),a=H.row(b);if(a&&typeof a!=="number")a5.replaceChild(dD(a,b),c);});}
function bS(){if(!b6){var b=a.canvas,c=b.tileFace(),d=((a.theme||{}).faces||{})[c.dark?"dark":"light"]||{};b6={P:b.palette(),dark:c.dark,ground:b.hex(d.panel)||c.ground};}return b6;}
function cj(){var c=A.cols(B),d=G.scrollLeft-aq,e=G.clientWidth||1200,a=0,b;if(c<=40)return[0,c];while(a<c&&_[a+1]<=d)a++;b=a;while(b<c&&_[b]<d+e)b++;return[Math.max(0,a-4),Math.min(c,b+4)];}
function eL(d){var c=a.shell&&a.shell.lang&&a.shell.lang.t||String,b=aa.how?aa.how.mend(d):"";return c(aa.why(d))+(b?" "+c(b):"");}
function aO(d,m){var b=aR(d),f=bG(d);if(!(b[0]<A.rows(B)&&b[1]<A.cols(B)))return;var c=R?A.result(Y||W,aK(b[0]),b[1]):A.result(B,b[0],b[1]),e=c&&c.aw?aa.whyAway(c.aw):c&&c.v&&c.v.e&&c.v.why&&aa.whyAway(c.v.why)?aa.whyAway(c.v.why):c&&c.v&&c.v.e&&aa.why?eL(c.v):"";f.classList.toggle("gd-aw",!!(c&&c.aw));if(!e&&aa.whyKept){var h=R?A.cell(Y||W,aK(b[0]),b[1]):A.cell(B,b[0],b[1]);if(h.ff&&typeof h.fm==="string")e=E.kept?E.kept(A.colId(B,b[1]),h.fm):aa.whyKept(h.fm);}
if(!e&&A.otherwise)e=A.otherwise(Y||W,R?aK(b[0]):b[0],b[1]);if(!e&&b[0]&&b[0]===A.footRow(B)){var g=ef();if(g[0]<g[1])e=(E.count||String)(g[0])+" of "+(E.count||String)(g[1])+(g[1]===1?" row":" rows");}
if(!e&&a2){e=a2.say(aK(b[0]),A.colId(B,b[1]));if(e)dj(d,e);}
var i=(c&&c.web)||"";f.classList.toggle("gd-web",!!i);if(i&&!e)e=M?i:(a.shell&&a.shell.lang&&a.shell.lang.t||String)("Press with Ctrl to open")+" "+i;if(d.title!==e)d.title=e;var j=!m&&!ab&&d===bf()&&ch!==b.join();if(m&&d.tagName==="TEXTAREA")d=di(d);var k=cc[b[1]]||b[0]===dc,l=k?"":ay(b[0],b[1])||(c&&c.aw==="rules"?"\u2026":"");if(k||l.indexOf("\n")>=0){c3(f,d,b[0],b[1],j);return;}
if(f._w){f.style.cssText=f._at||"";d.removeAttribute("style");if(f._v)f._v.remove();f._w=f._v=null;f.classList.remove("gd-raw","gd-no","gd-tl","gd-ink");}
if(!j)d.value=l;else if(!K){d.value=aJ(b[0],b[1]);d.select();}
f.classList.toggle("gd-nr",!!b[0]&&cE(b[1],d.value));}
function cE(a,c,b){return bg(aY(a))&&!(bd&&A.holds(B,"r",{c:a}))&&!!A.rules.tfig({t:c,nf:b});}
function fz(){for(var a=0,b=A.rows(B)-1;a<U.length;a++){if(d5(U[a]))return-1;if(!/\S/.test(aJ(b,U[a]))&&!A.tells(B,b,U[a],{rows:H.p?H.p.rows:undefined}).total)return U[a];}return-1;}
var eF="http://www.w3.org/2000/svg";function a6(e,c,d){var a=document.createElementNS(eF,e),b;for(b in c)a.setAttribute(b,c[b]);if(d)d.appendChild(a);return a;}
function cW(a){return a*d/72;}
function ds(b,a){if(a.font)b.style.fontFamily=a.font+", var(--font)";}
function ee(c,e,f){var d=bS(),b=typeof c!=="number"?f.i:c?H.at(c):-1;if(a.ledger)a.ledger.did("sheetLook");return A.draws(B,c,e,{P:d.P,ground:d.ground,dark:d.dark,plan:H.p,hand:!bd,heads:1,late:d5(e),line:b<0?(H.p?H.p.at(0):0):H.line(b),up:b<0?null:b?H.row(b-1):0,down:b+1<H.n?H.row(b+1):null});}
function c3(i,l,j,n,H,f){f=f||ee(j,n);var t=bS(),m=i.style,h=f.K,c=f.f,G=f.line,q=A.values(B),g=f.says,s=g.tick!=null,z=h.fill||h.fill2,p=f.bg,o=null,k,e,u;i._w=1;m.cssText=i._at||"";if(z||bd||i.className.indexOf("gd-mi")>=0)m.background=!z?t.ground:h.fill2?"linear-gradient(180deg,"+p[0]+","+p[1]+")":p[0];if(h.bar){e=A.mixed(h.bar.c,p[0],h.bar.a);k=Math.round(h.bar.v*1000)/10;m.backgroundImage="linear-gradient(90deg,"+e+" 0,"+e+" "+k+"%,transparent "+k+"%)"+(h.fill2?",linear-gradient(180deg,"+p[0]+","+p[1]+")":"");m.backgroundSize="100% 62%"+(h.fill2?",100% 100%":"");m.backgroundPosition="0 50%";m.backgroundRepeat="no-repeat";}
[["b","Bottom",1],["r","Right",1],["t","Top",j===0],["l","Left",n===U[0]]].forEach(function(b){var a=G[b[0]];if(b[2]&&a)m["border"+b[1]]=Math.max(1,Math.round(cW(a.w)))+"px "+(a.d==="dash"?"dashed":a.d==="dot"?"dotted":"solid")+" "+A.mixed(a.c,p[0],a.a);});var r=f.runs&&f.runs.map(function(a){return a.t;}).join("")===g.t?f.runs:null,F=c.dir==="v90"||c.dir==="v270",v=/45$/.test(c.dir),x,C=g.t.indexOf("\n")>=0,E=c.wrap||C||c.list||F||v||c.pt||c.lh||(h.spark&&g.t)||(r&&r.some(function(a){return a.sz;}));var y=j!==0&&cE(n,typeof j==="number"?A.shows(B,j,n):g.t,typeof j==="number"?A.cell(B,j,n).nf:0),w=g.red?A.inkOn(h,t.P.bad?"bad":"strong",t.P):bd||z||c.c?h.ink:"",D=function(b){var a=b.style;a.color=w;a.fontWeight=c.fw?String(c.fw):c.b!=null?(c.b?"700":"400"):bd?(h.bold?"600":"400"):"";a.fontStyle=c.i?"italic":"";a.textDecoration=[c.u?"underline":"",c.s?"line-through":""].join(" ").trim();ds(b,c);if(c.pt)a.fontSize=cW(c.pt)+"px";if(c.lh)a.lineHeight=String(c.lh);if(c["case"])a.textTransform=c["case"]==="upper"?"uppercase":"capitalize";a.textAlign=c.al||(s?"center":f.num||y?"right":"");if(f.num||y)a.fontVariantNumeric="tabular-nums";if(q.cpad)a.padding=q.cpad.map(function(a){return a*d+"px";}).join(" ");if(c.ind){k=a.textAlign==="right"?1:3;a[k>1?"paddingLeft":"paddingRight"]="calc("+(q.cpad?q.cpad[k]*d+"px":"var(--sp-8)")+" + "+c.ind*0.9+"em)";}};if(i._v)i._v.remove();if(l){l.removeAttribute("style");D(l);}if(i._hd){i.classList.toggle("gd-ink",!!w);m.color=w;}
if(!l||r||(f.runs&&f.runs[0])||h.icon||h.spark||s||g.total||g.how||E||c.hl||c.an||g.lr||typeof j!=="number"){o=b("span",{cls:"gd-v","aria-hidden":l?"true":null});e=o.appendChild(b("span",{cls:"gd-vi"+(c.wrap||C?" gd-wr":"")}));D(o);if(c.an)o.style.alignItems=c.an==="t"?"flex-start":c.an==="b"?"flex-end":"";if(F){e.style.writingMode=c.dir==="v90"?"vertical-rl":"sideways-lr";if(!e.style.writingMode)e.style.writingMode="vertical-rl";}
fF(e,f,r||[Object.assign({},f.runs?f.runs[0]:null,{t:g.t})],t);if(g.lr&&!s)a.canvas.laid(e,g.lr,"",!!h.icon);else if(v){a.canvas.laid(e,null,c.dir);o.style.overflow="visible";}if(g.how&&!v){e.style.flexGrow="1";a.howmade.lay(e,g.how,c.al||(f.num||y?"":"left"));}x=l&&i._hd?l.parentNode:i;x.insertBefore(o,x.firstChild);}
i._v=o;i.classList.toggle("gd-tl",!!(o&&E));if(!l)return;k=j===A.rows(B)-1&&j>0&&!!q.total&&fz()===n;l.placeholder=k?"Total":j||bz?"":"Heading";l.classList.toggle("gd-hint",k);u=A.body(B);k=bk[n];e=g.t.trim().toLowerCase();i.classList.toggle("gd-no",!!k&&k.k==="list"&&j>=Math.max(1,u[0])&&j<u[1]&&!!e&&!k.v.some(function(a){return a.trim().toLowerCase()===e;}));e=aJ(j,n);i.classList.toggle("gd-raw",H&&!s&&!!e&&e!==g.t);if(!H)l.value=l.tagName==="TEXTAREA"?g.t:A.flat(g.t);else if(!K){l.value=e;l.select();}
(i._tw||[]).forEach(function(a){c3(a,null,j,n,false,f);});}
function fF(g,i,q,f){var c=i.K,h=i.f,j=g,p=0,o=a.canvas.ink(h.hl,f.P),l=a.canvas.ink("brand",f.P)||f.P.strong,d,e;if(i.says.tick!=null){e=i.says.tick;d=a6("svg",{viewBox:"0 0 16 16","class":"gd-tk"},g);a6("rect",{x:1.5,y:1.5,width:13,height:13,rx:3,fill:e?l:"none",stroke:e?l:A.inkOn(c,"grey",f.P),"stroke-width":1.4},d);if(e)a6("path",{d:"M4.4 8.3l2.4 2.4 4.8-5.2",fill:"none",stroke:"#FFFFFF","stroke-width":1.9,"stroke-linecap":"round","stroke-linejoin":"round"},d);return;}
if(c.icon){d=a6("svg",{viewBox:"0 0 12 12","class":"gd-ic"},g);if(c.icon.s==="dot")a6("circle",{cx:6,cy:6,r:4.2,fill:c.icon.c},d);else a6("path",{d:A.rules.signOf(c.icon.s),fill:c.icon.c,"fill-rule":"evenodd"},d);if(c.icon.say){d.setAttribute("role","img");d.setAttribute("aria-label",c.icon.say);}}
var m=function(){if(h.list)j=g.appendChild(b("span",{cls:"gd-li","data-n":h.list==="number"?++p+".":"\u2022"}));};if(q.some(function(a){return a.t;}))m();q.forEach(function(d){d.t.split("\n").forEach(function(k,l){if(l){if(h.list)m();else j.appendChild(document.createTextNode("\n"));}if(!k)return;var g=j.appendChild(b("span",{text:k,translate:"no"})),e=g.style,i=a.canvas.ink(d.hl,f.P)||o;if(d.b!=null)e.fontWeight=d.b?"700":"400";if(d.i)e.fontStyle="italic";if(d.u||d.s)e.textDecoration=[d.u?"underline":"",d.s?"line-through":""].join(" ").trim();if(d.sup||d.sub){e.verticalAlign=d.sup?"super":"sub";e.fontSize=".7em";}
if(d.w)e.fontWeight=String(d.w);if(d.cs)e.textTransform={upper:"uppercase",title:"capitalize"}[d.cs]||"none";if(d.c)e.color=A.inkOn(c,d.c,f.P);if(i)e.background=i;ds(g,{font:d.f});if(d.sz)e.fontSize=cW(d.sz)+"px";});});if(c.spark){d=a6("svg",{viewBox:"0 0 100 24",preserveAspectRatio:"none","class":"gd-sk"},g);e=c.spark.v;var k=100/e.length,n=22-c.spark.z*20;if(c.spark.s==="bar")e.forEach(function(e,b){var a=22-e*20;a6("rect",{x:b*k+k*0.14,width:k*0.72,y:Math.min(a,n),height:Math.max(0.6,Math.abs(n-a)),fill:c.spark.c},d);});else a6("polyline",{points:e.map(function(b,a){return(e.length>1?a*100/(e.length-1):50)+","+(22-b*20);}).join(" "),fill:"none",stroke:c.spark.c,"stroke-width":1.6,"stroke-linejoin":"round","stroke-linecap":"round","vector-effect":"non-scaling-stroke"},d);}}
function dp(c,b){var a=o(c,b,32767);if(bz&&!c)a.placeholder="";if(ab)a.readOnly=true;if(A.isOwn(B,b))a.classList.add("gd-own");return a;}
function dV(a,d,c){if(M&&(d==="row"||!I.look))return a;var name=d==="col"?"column "+aa.colAZ(c):"row "+(c+1);a.appendChild(b("button",{type:"button",cls:"gd-hm",tabindex:"-1",title:"More","aria-label":"What can be done with "+name},[E.icon(h)]));a.appendChild(b("i",{cls:"gd-rz","aria-hidden":"true"}));return a;}
function dz(a){return b("td",{cls:"gd-gap",colspan:String(a),"aria-hidden":"true"});}
function cM(c){if(a.ledger)a.ledger.did("sheetRows");var d=b("tr",{cls:c===0&&!bz?"gd-eh":"","data-at":c?String(H.at(c)):null},[dV(b("th",{cls:"gd-rn",scope:"row","data-row":String(c)},[b("span",{text:String(cR(c))})]),"row",c)]);er(d.firstChild,false,c);if(a2)d0(d.firstChild,aK(c),null);d.setAttribute("aria-rowindex",String(c?H.at(c)+2:1));if(H.p&&c>1&&H.p.left(c-1)&&(!al.on||(A.values(B).hr||[]).indexOf(c-1)>=0))d.firstChild.classList.add("gd-hid");d.style.height=aZ(c)+"px";cd++;cz(d,c,function(d,b){if(A.merged(B,c,b)){d.className+=" gd-un";return;}var a=dp(c,b);if(c||bz)d.appendChild(a);else dH(d,a,b);aO(a,true);});return d;}
var bN={s:null,f:null,k:[]};function aY(a){if(!M)return dM(a);if(bN.s!==B||bN.f!==E.kinds)bN={s:B,f:E.kinds,k:[]};return bN.k[a]||(bN.k[a]=dM(a));}
function dM(b){var c=E.kinds?E.kinds(A.colId(B,b)):null,e=[],d,k,g=E.kindOf&&A.readAs(B,b);if(g==="text")return E.kindOf(ay(0,b),["a"]);if(!E.kindOf)return c||{is:"text"};if(c&&S.k[b]===undefined)return c;if(S.k[b])return S.k[b];for(d=1,k=Math.min(A.rows(B),i);d<k;d++)e.push(g?g(ay(d,b)):ay(d,b));if(a.ledger)a.ledger.did("sheetKind");if(c&&c.is==="dim"){var f=E.kindOf(ay(0,b),e);return(S.k[b]=f.is==="dim"||E.kinds(A.colId(B,b),ay(0,b)).is===f.is?c:f);}
if(c){var j=e.filter(function(a){return/\S/.test(a);}),h=A.rules;if(j.filter(c.is==="month"?h.monthKey:function(a){return!!h.tnum(a);}).length>=j.length*0.9)return(S.k[b]=c);}
return(S.k[b]=E.kindOf(ay(0,b),e));}
var bO={s:null,k:[]},ey=["M9 20c2 0 2.5-1.5 3-4l1.5-8c.5-2.5 1-4 3-4","M8 11h7"];function dU(b){var c=M&&W?W:aN();if(!E.made)return"";if(bO.s!==c)bO={s:c,k:[]};if(bO.k[b]==null){bO.k[b]=E.made(c,b);if(a.ledger)a.ledger.did("sheetMade");}return bO.k[b];}
function e5(d){var b=aY(d),c=dU(d);return c?{is:b.is,what:c+(b.what?". "+a.shell.lang.t(b.what):""),icon:ey,fx:true}:b;}
function bg(a){return a.is==="sum"||a.is==="avg"||a.is==="num";}
function bE(b){var a=A.values(B);return(a.fr&&a.fl||[]).filter(function(a){return a.c===b;})[0]||null;}
function eR(d){var c=A.colId(B,d),b=bq();for(var a=0;a<b.length;a++)if(b[a][0]===c)return b[a][1];return 0;}
function e6(c){var b=A.colId(B,c),a=bq();return a.length>1?a.map(function(a){return a[0];}).indexOf(b)+1:0;}
function aD(a){return ay(0,a).trim()||"column "+aa.colAZ(a);}
function dG(a){var c=!!J.filters[A.colId(B,a)]||(!M&&!!bE(a)),b=A.bare(W&&M?W:B,a)&&!c;return{label:aD(a),bare:b,k:b?{}:e5(a),dir:eR(a),lv:e6(a),on:c,open:al.c===A.colId(B,a),draw:E.icon,tab:-1};}
function dH(a,e,d){var c=dG(d);c.name=b("span",{cls:"gd-nm"},[e]);a._hd=x(c);a.classList.add("gd-he");a.appendChild(a._hd.el);a.appendChild(dk(d));dE(a,c);}
function dk(d){var a=E.band?E.band(A.colId(B,d)):null,c=b("span",{cls:"gd-b","aria-hidden":a&&a.text?null:"true"});if(a&&a.t){c.setAttribute("data-t",a.t==="found"?"found":"ok");if(a.text){c.title=a.text;c.setAttribute("role","img");c.setAttribute("aria-label",a.text);}}return c;}
function dE(a,b){y(a._hd,b);a.classList.toggle("num",bg(b.k));if(a.tagName==="TD"){a.setAttribute("role","columnheader");a.setAttribute("aria-sort",b.dir?(b.dir>0?"ascending":"descending"):"none");}}
function aE(){Array.prototype.forEach.call(G.querySelectorAll(".gd-he"),function(a){dE(a,dG(aR(a.querySelector("[data-r]"))[1]));});eY();}
var eE={text:["Rows sorted, A to Z","Rows sorted, Z to A"],num:["Rows sorted, the smallest first","Rows sorted, the largest first"],month:["Rows sorted, the oldest first","Rows sorted, the newest first"]};function bq(){if(ab)return J.key>=0?[[J.key,J.dir,J.how||""]].concat(J.then||[]):[];var a=bA.get(B);if(!a)return[];if(a.l)return a.l;for(var b=0;b<A.cols(B)&&A.colId(B,b)!==a.id;b++);return b<A.cols(B)&&A.stood(B,b,a.down)?[[a.id,a.down?-1:1,bs(a.id)?"az":""]]:[];}
function fg(a){return a&&a.l?(/^c:/.test(a.l[0][2])||(a.l[0][2]===""&&bs(a.l[0][0]))?null:{id:a.l[0][0],down:a.l[0][1]<0}):a;}
function bs(a){return E.mine?E.mine(a):null;}
function cJ(d,c){var b={},a;for(a=0;a<A.cols(c);a++)b[A.colId(c,a)]=a;return d.filter(function(a){return b[a[0]]!==undefined;}).map(function(a){return{c:b[a[0]],down:a[1]<0,top:/^c:/.test(a[2])?a[2].slice(2):undefined,hand:a[2]?null:bs(a[0])};});}
function cZ(a){if(!a.length)return"";if(a.length>1)return"Rows sorted by "+a.length+" columns";for(var b=0;b<A.cols(B)&&A.colId(B,b)!==a[0][0];b++);var c=a[0][1]>0;if(/^c:/.test(a[0][2]))return c?"Rows sorted, one colour on top":"Rows sorted, one colour at the end";if(!a[0][2]&&bs(a[0][0]))return c?"Rows sorted in your own order":"Rows sorted in your own order, turned round";return eE[bg(aY(b))?"num":aY(b).is==="month"?"month":"text"][c?0:1];}
var b4=null,eA=JSON.stringify,eD="Merged cells stand in the way. Press again to take them apart, each row with its word, and sort.";function cs(a){var e=Z?aN():B,c,b,d,f;a=a.map(function(a){return[a[0],a[1]<0?-1:1,a[2]||""];}).filter(function(b,c){return cJ([b],e).length&&!a.slice(0,c).some(function(a){return a[0]===b[0];});});c=cJ(a,e);if(ab){b=!a.length?"":Z?A.lineup(e,c):M&&E.whyOrder?E.whyOrder("sort"):"";if(typeof b==="string"&&b){aQ(b);return false;}
J.key=a.length?a[0][0]:-1;J.dir=a.length?a[0][1]:1;J.how=a.length?a[0][2]:"";J.then=a.slice(1);if(M)aS();else{c=cN();if(c)dQ(c);else d9();aQ(cZ(bq()));}return true;}
if(!a.length){bA.delete(B);aE();return true;}d={k:"sort",by:c,head:1};b=A.why(B,d);c={id:a[0][0],down:a[0][1]<0};if(a.length>1||a[0][2]||bs(a[0][0]))c.l=a;f=B;if(b&&A.aparts(B,d)){b=eA(a);if(b4&&b4[0]===B&&b4[1]===b){d.apart=1;b="";}else{b4=[B,b];b=eD;}}
if(b){O.textContent=b;return false;}
if(Q(d,{by:c}))O.textContent=A.stayed(f,d)||cZ(a);else{bA.set(B,c);aE();O.textContent="These rows already stand in that order.";}return true;}
function cY(f,g,h){var b=A.colId(B,f),a=bq(),c=a.map(function(a){return a[0];}).indexOf(b),e=!!bs(b),d=e||!bg(aY(f))||!ab?1:-1;if(g!==undefined){cs([[b,g?-1:1,e?"az":""]]);return;}
if(c>=0){a=a.map(function(a){return a.slice();});a[c][1]=-a[c][1];cs(a);return;}
cs(h?a.concat([[b,d,""]]):[[b,d,""]]);}
function dW(b,f,d){var c=bs(f);if(!c||!Array.isArray(b.list)||b.kind==="num")return b;var e=a.names.sorter(b.list.map(function(a){return String(d(a[0]));}),c);return Object.assign({},b,{list:b.list.slice().sort(function(a,b){return e(String(d(a[0])),String(d(b[0])));})});}
function ew(n,l,b,m,z){var f=a.filters,c=l.kind==="num"?"figure":l.kind==="text"?"word":b.days?"day":"month",k={},d=null,y={top:b.top,now:b.now,day:a.cells.rules.flAsks(null).day},i={},r=n.f,x=n.set,o=l.per&&c==="figure"?100:1;var v=function(a){return a.map(function(a){return f.bare(b.raw(a));});},p=function(a,b){a=Object.assign({},a);["min","max"].forEach(function(c){if(a[c]!==undefined)a[c]=+(a[c]*b).toPrecision(15);});return a;};var B=function(){var a=m();if(!a||a.dye)return null;if(a.r)return c==="figure"?p(a.r,o):a.r;return c==="figure"?p(a,o):a.in&&c==="word"?v(a.in):null;};var s=function(a){a=f.clean(a);if(!a)return null;if(Array.isArray(a)){a=a.map(b.id).filter(function(a){return a!==null;});return a.length?{in:a}:null;}if(c==="figure"){a=p(a,1/o);return a.most||a.over?{r:a}:a;}return{r:a};};var A=function(a){z(s(a));if(d&&d.el.marks)d.el.marks();};var C=function(){var a=m(),e;if(a&&a.dye)return{};a=a&&a.r;if(c==="figure"){a=r();return a.r?{}:a;}if(!a)return r();if(c==="word")return a.in?{in:a.in.map(b.id).filter(function(a){return a!==null;})}:{};e=f.sig(a);if(i.s!==e){var g=f.sieve(a,y),d=[];i={s:e};(l.list||[]).forEach(function(a){if(g(a[0]))d.push(a[0]);else(a[2]||[]).forEach(function(a){if(g(a[0]))d.push(a[0]);});});i.l=d;}
return{in:i.l};};n.f=C;n.set=function(b){var a=m();a=a&&a.r;if(c!=="word"||!(a||k.not)){x(b);if(e)e.paint();return;}
a=Object.assign({},a);if(b&&b.in)a.in=v(b.in);else delete a.in;if(k.not)a.not=1;x(s(a));e.paint();};var e=a.filterways.of({id:au+"-w-",kind:c,still:true,open:true,ends:c==="figure",keep:k,get:B,put:A,months:b.months,now:c==="month"?(b.now||"").slice(0,7):b.now,top:b.top,month:b.month,by:b.by,day:function(b){return a.sources.dayWords(f.dayNo(b));},empties:c==="word"&&b.id("")!==null,root:function(){return L.getRootNode().host?document:L.getRootNode();},focus:function(c){var b=d&&d.el.querySelectorAll(".popfs input"),a=b&&b[c==="max"?1:0];if(a){a.focus({preventScroll:true});a.select();}}});var j=a.dyes&&b.dyes&&b.dyes.length?b.dyes:[],t=function(b){return a.canvas.ink(b,bS().P)||"";},u=function(){var a=m();return a&&a.dye||[];},g=!j.length?null:a.panel.rows([{ctl:"tiles",id:au+"-w-dye",key:"dye",name:"Colours",kind:"acts",cols:4,tall:j.length>8?2:null,opts:j.map(function(b){return[b[0],a.dyes.say(b[0],t,true),function(){return a.dyes.icon(b[0],t);},(E.count?E.count(b[1]):b[1])+(b[1]===1?" row":" rows")];}),on:function(b,a){return u().indexOf(a)>=0;},act:function(e,b){var a=u(),c=a.indexOf(b);a=c<0?a.concat([b]):a.filter(function(a){return a!==b;});z(a.length?{dye:a}:null);if(d&&d.el.marks)d.el.marks();w();}}]),w=function(){e.paint();if(g)g.paint();};var q=a.filterways.lend,h=L.getRootNode();return{days:c==="day",above:q(h,(g?[g.el]:[]).concat(e.above),"gw-a"),below:q(h,e.below,"gw-b"),flush:e.flush,paint:w,stood:function(a){d=a;},shut:function(){e.flush();if(h.host)Array.prototype.forEach.call(h.host.querySelectorAll(':scope > .fw[slot^="gw-"]'),function(a){a.remove();});}};}
function fC(b){if(a.filterways&&a.panel)return true;if(a.late)a.late.ask("shell-filterways",function(){if(L.isConnected)b();});return!a.late;}
function cm(c){L.classList.remove("gd-nofl");if(!fC(function(){cm(c);}))return;if(M){eV(c);return;}var i=A.colId(B,c),g=function(){for(var a=0;a<A.cols(B);a++)if(A.colId(B,a)===i)return a;return-1;},q=function(){var b=aA(0,g()),a=b&&bG(b);return a&&a._hd?a._hd.filt:null;},k=q(),w=A.why(B,{k:"filter",c:c,f:{k:"v",v:[]},head:1}),j=0,n,m;if(w){O.textContent=w;return;}if(!k||k.hidden||!a.ticks)return;if(J.filters[i]){var x=J.filters[i];cL(i);Q({k:"filter",c:g(),head:1,f:bE(g())||Object.assign({},x,{c:g()})},{list:1});c=g();k=q();if(!k)return;}
var h=bE(c),r=aY(c),d=A.offer(B,c,h&&h.k!=="r"&&h.k!=="dye"&&!(h.k==="v"&&r.is==="month")?(h.k==="v"?"text":h.k==="mo"?"month":"num"):bg(r)?"num":r.is==="month"?"month":"text",true),t=h&&!A.filterAs(h)?cn(h):"",o=A.writes(B,c);d=dW(d,i,d.kind==="month"?cQ(o):o);var l=function(c){var a=g();clearTimeout(j);j=0;if(a<0)return;Q({k:"filter",c:a,head:1,f:A.filterOf(a,c)},{burst:"fl"+i,list:1});v();if(b)b.paint();},b=null;var s=a.menu.row({id:au+"-again",ic:["M4 12a8 8 0 1 1 2.6 5.9","M4 19v-5h5"],t:"Apply again",stay:true,title:"The rows as they stand now",fn:function(){Q({k:"filter",again:1},{list:1});}});var v=function(){s.style.display=bE(g())?"":"none";};v();var u={kind:d.kind,label:aD(c),own:true,list:d.list,text:d.kind==="month"?cQ(o):o,lo:d.lo,hi:d.hi,per:d.per,count:E.count,f:function(){if(j)return n||{};var a=bE(g());return A.filterAs(a)||{};},clear:function(){l(null);a.menu.shut(m.el);},set:function(a){if(d.kind!=="num"){l(a);return;}n=a;clearTimeout(j);j=setTimeout(function(){l(n);},180);}},f=p(u);b=E.ways?ew(u,d,Object.assign(E.ways(i,d,B,c),{dyes:A.dyesIn(Z?aN():B,c)}),function(){var a=bE(g());return a?A.filterAs(a):null;},l):null;if(b&&b.days)f.fields=null;f.by=k;f.at=q;f.host=L.getRootNode();f.id=au+"-fl";f.cls="gd-pop"+(b&&b.days?" gd-days":"");f.label=a.shell&&a.shell.lang?a.shell.lang.say("Filter "+e(aD(c)),e(aD(c))):"Filter "+e(aD(c));f.above=(t?[{head:t}]:[]).concat(b?b.above:[]);f.below=(b?b.below:[]).concat(s);f.back=function(){V(C[0],C[1],{keep:true,still:true});};f.shut=function(){if(j)l(n);if(b)b.shut();al.c=null;aE();};al.c=i;m=a.ticks.open(f);if(b)b.stood(m);if(!m)al.c=null;aE();}
function eV(j){var n=E.whyOrder?E.whyOrder("filter"):"";if(n){aQ(n);return;}var f=A.colId(B,j),q=function(){for(var a=0;a<A.cols(B);a++)if(A.colId(B,a)===f)return a;return-1;},m=function(){var b=aA(0,q()),a=b&&bG(b);return a&&a._hd?a._hd.filt:null;},l=m(),b=E.offer?E.offer(f):null,g=0,k,i;if(!l||l.hidden||!a.ticks||!b)return;b=dW(b,f,b.text);var h=function(a){clearTimeout(g);g=0;if(a)J.filters[f]=a;else delete J.filters[f];aS(true);if(d)d.paint();};var o={kind:b.kind,label:aD(j),own:true,list:b.list,text:b.text,lo:b.lo,hi:b.hi,per:b.per,count:E.count,f:function(){return(g?k:J.filters[f])||{};},clear:function(){h(null);a.menu.shut(i.el);},set:function(a){if(b.kind!=="num"){h(a);return;}k=a;clearTimeout(g);g=setTimeout(function(){h(k);},180);}},c=p(o);var d=E.ways?ew(o,b,Object.assign(E.ways(f,b),{dyes:E.dyes?E.dyes(f):[]}),function(){return J.filters[f];},h):null;if(d){c.above=d.above;c.below=d.below;if(d.days)c.fields=null;}
c.by=l;c.at=m;c.host=L.getRootNode();c.id=au+"-fl";c.cls="gd-pop"+(d&&d.days?" gd-days":"");c.label=a.shell&&a.shell.lang?a.shell.lang.say("Filter "+e(aD(j)),e(aD(j))):"Filter "+e(aD(j));c.back=function(){V(C[0],C[1],{keep:true,still:true});};c.shut=function(){if(g)h(k);if(d)d.shut();al.c=null;aE();};al.c=f;i=a.ticks.open(c);if(d)d.stood(i);if(!i)al.c=null;aE();}
function eP(){var f=Object.keys(J.filters).filter(function(a){return J.filters[a];}),g=J.only?String(J.only.text||"Chosen rows"):"",d=[],e=R?ck(R):0,h=E.rows1!=null?E.rows1:A.rows(W)-1,c=!!(f.length||J.only),i=c?JSON.stringify([f,J.filters,g,e]):"",j=E.count||String;if(i===al.key)return;al.key=i;aB.hidden=!c;L.classList.toggle("gd-fon",c);aB.textContent="";if(!c)return;if(J.only)d.push([g,"Remove the filter "+g,function(){J.only=null;aS();if(I.only)I.only();}]);f.forEach(function(c){var b=J.filters[c],a=0;if(b.k)while(a<A.cols(B)-1&&A.colId(B,a)!==+c)a++;var e=b.k?cn(Object.assign({},b,{c:a})):E.chip(+c,b);d.push([e,"Remove the filter "+e,function(){delete J.filters[c];aS();}]);});if(a.kpiHost&&a.kpiHost.chips)aB.appendChild(a.kpiHost.chips({F:{},none:"",clear:function(){J.filters={};J.only=null;aS();if(I.only)I.only();},before:d}));aB.appendChild(b("span",{cls:"gd-fn",id:au+"-fn",role:"status",text:e?j(e)+" of "+j(h)+(h===1?" row":" rows"):"No row passes these filters."}));aB.appendChild(b("small",{cls:"gd-fw",text:"Charts still count every row."}));}
function ck(a){var b=A.footRow(W);return E.counts?E.counts(a):a.length-(b>0&&a[a.length-1]===b?1:0);}
function aS(e,g){bY();var b=E.order?E.order(J,eC):null,f=A.colId(B,C[1]),c=!Array.isArray(D)&&D.by==="cols"&&!ap?[D.a[1],D.b[1]]:null,a,d=S;R=b;B=b?A.picked(W,b):W;if(ak&&d)ak.set(B,d);for(a=0;a<A.cols(B)&&A.colId(B,a)!==f;a++);C=[A.rows(B)>1?1:0,a<A.cols(B)?a:0];D=A.select(B,null,{cell:C});if(c){C=[0,c[0]];D=A.select(B,A.select(B,null,{col:c[0]}),{col:c[1],shift:true});e=true;}
if(!g)ap=!e||ap;L.classList.toggle("gd-jump",!!b);aL.clear();cr.textContent=b&&!ck(b)&&E.none?E.none(J):"";cr.hidden=!cr.textContent;aj.setAttribute("aria-rowcount",String(A.rows(B)+1));co();aP();bo();G.scrollTop=0;aX();if(I.count)I.count(R?ck(R):null,!!(J.q||d_()));}
function d4(a){Y=aN();R=a;B=A.picked(Y,a,true);ai.set(B,{});if(ak&&S)ak.set(B,S);}
function dy(d,e){if(!R||!Z||A.rows(d)===e)return false;var b=A.rows(d),a=A.footRow(d);R=R.filter(function(c){return c<b&&c!==a;});if(a>0)R.push(a);if(aW){var c=new Uint8Array(b);c.set(aW.subarray(0,Math.min(b,aW.length)));if(a>0)c[a]=1;aW=c;}return true;}
function eN(){ev();var a=cN();if(a)d4(a);}
function ev(){var d=aN(),a=[],b,c;for(b=0;b<A.cols(d);b++)if((c=J.filters[A.colId(d,b)]))a.push(Object.assign({},c,{c:b}));aW=a.length?A.order(A.act(d,{k:"filter",c:null,f:null}),{head:1,fl:a,by:[]},{}):null;if(aW){a=new Uint8Array(A.rows(d));aW.forEach(function(b){a[b]=1;});b=A.body(d,1);for(c=b[1];c<a.length;c++)a[c]=1;aW=a;}}
function cN(){var b=aN(),c,a=null,d;for(c=0;c<A.cols(b)&&A.colId(b,c)!==J.key;c++);if(J.key>=0&&c<A.cols(b))a=A.lineup(b,cJ(bq(),b));if(typeof a==="string")a=null;if(!a){J.key=-1;J.then=[];}if(!aW)return a;if(!a)for(a=[],d=1;d<A.rows(b);d++)a.push(d);return a.filter(function(a){return aW[a];});}
function cL(b){P();if(b==null)J.filters={};else delete J.filters[b];ev();var a=cN();if(a){dQ(a);return;}d9();}
function d9(){bc.push({all:true});B=aN();Y=R=null;L.classList.remove("gd-jump");aL.clear();aP();bo();G.scrollTop=0;aX();aE();b3();}
function dQ(a){bc.push({all:true});d4(a);L.classList.add("gd-jump");aL.clear();aP();bo();G.scrollTop=0;aX();aE();b3();}
function d_(){return!!J.only||Object.keys(J.filters).some(function(a){return J.filters[a];});}
function co(){if(!E.foot)return;var b=++c4,a=E.foot(R,M?W:B,function(a){if(b===c4&&L.isConnected){aU=a;bv=false;cF();}});if(a!==null||!aU)aU=a;bv=a===null;cF();}
function cF(){var d,e=!!bF.firstChild;bF.textContent="";if(!aU&&!bv){if(e)a4.draw(true);return;}
d=bF.appendChild(b("tr",{cls:"gd-ft","aria-busy":bv?"true":null},[b("th",{cls:"gd-rn",scope:"row","aria-label":"Total"})]));for(var c=0;c<U.length-1&&aU&&aU[A.colId(B,U[c])]!=null;c++);cz(d,-1,function(e,d){var b=aU?aU[A.colId(B,d)]:"";if(d===U[c]&&aU&&b==null)b=aU.all;e.className+=(bg(aY(d))?" num":"");e.setAttribute("data-c",String(d));e.textContent=bv||b==null?"":b.t===undefined?b:b.t;if(!bv&&b&&b.how)a.howmade.lay(e,b.how);});}
function ef(){var b=M?null:A.runs(B),a=A.body(M?W:aN(),1),c=M&&E.rows1!=null?E.rows1:a[1]-a[0];a=A.body(B,1);return[M?(R?ck(R):c):b?b.rows.length:a[1]-a[0],c];}
function dX(b){return a.cells.rules.MON[+b.slice(5)-1]+" "+b.slice(0,4);}
function cQ(a){return function(b){return/^\d{4}-\d{2}$/.test(b)?dX(b):a(b);};}
function cn(b){if(b.k==="dye")return aD(b.c)+": "+b.v.map(function(b){return a.dyes.say(b,function(b){return a.canvas.ink(b,bS().P)||"";});}).join(", ");var d=A.filterAs(b),f=b.k!=="v"&&b.k!=="mo"&&b.k!=="top"&&A.offer(B,b.c,"num").per,e=function(a){return(f?+(a*100).toPrecision(15):a).toLocaleString("en-US",{maximumFractionDigits:4})+(f?"%":"");},c={label:aD(b.c),kind:b.k==="v"?"text":b.k==="mo"?"month":"num",write:b.k==="v"?(aY(b.c).is==="month"?cQ(A.writes(B,b.c)):A.writes(B,b.c)):b.k==="mo"?dX:e};return b.k==="v"&&!b.v.length?c.label+": none":d?a.grid.chip(c,d,b.k==="r"?A.saidOf(B,b.c,E.count):{count:E.count}):c.label+": "+(b.k==="top"?"the largest "+b.n:(b.k==="gt"?"greater than ":"less than ")+e(b.a));}
function cK(a){P();Q({k:"filter",c:a,f:null});V(C[0],C[1],{keep:true,still:true});T();}
function eY(){if(M){eP();return;}
var h=A.values(B),c=h.fr&&h.fl||[],d=Object.keys(J.filters),e=!!(c.length||d.length),j=ef(),f=j[1],g=j[0],i=e?JSON.stringify([c,c.map(function(a){return aD(a.c);}),g,f,d]):"";if(i===al.key)return;al.key=i;aB.hidden=!e;L.classList.toggle("gd-fon",e);aB.textContent="";if(!e)return;L.classList.remove("gd-nofl");var k=E.count||String;if(a.kpiHost&&a.kpiHost.chips)aB.appendChild(a.kpiHost.chips({F:{},none:"",clear:function(){if(c.length)cK(null);if(d.length)cL();},before:c.map(function(b){var a=cn(b);return[a,"Remove the filter "+a,function(){cK(b.c);}];}).concat(d.map(function(b){for(var a=0;a<A.cols(B)-1&&A.colId(B,a)!==+b;a++);var c=cn(Object.assign({},J.filters[b],{c:a}));return[c,"Remove the filter "+c,function(){cL(b);}];}))}));aB.appendChild(b("span",{cls:"gd-fn",id:au+"-fn",role:"status",text:g?k(g)+" of "+k(f)+(f===1?" row":" rows"):"No row passes these filters."}));aB.appendChild(b("small",{cls:"gd-fw",text:"Charts still count every row."}));}
function cz(f,h,g){var e=[],d=0,a,c;for(c=0;c<U.length;c++){a=U[c];if((a>=ad[0]&&a<ad[1])||a<=ac||(h===C[0]&&a===C[1]))e.push(c);}
e.forEach(function(a){if(a>d)f.appendChild(dz(a-d));var c=f.appendChild(b("td",{cls:U[a]<=ac?"gd-stay"+(U[a]===ac?" gd-stay1":""):""}));if(U[a]<=ac){c._at="left:"+(aq+_[U[a]])+"px";c.style.cssText=c._at;}g(c,U[a]);d=a+1;});if(U.length>d)f.appendChild(dz(U.length-d));}
function dD(c,g){if(a.ledger)a.ledger.did("sheetRows");cd++;var d=b("tr",{cls:"gd-grp","data-at":String(g)},[b("th",{cls:"gd-rn",scope:"row"})]),f=A.values(B).gb.c,e=c.shut?"Open the group":"Shut the group";d.style.height=aV+"px";cz(d,c,function(d,a){c3(d,null,c,a,false,ee(c,a,{i:g}));if(a===f)d._v.firstChild.insertBefore(b("button",{type:"button",cls:"gd-gt"+(c.shut?" shut":""),"data-g":c.key,tabindex:"-1",title:e,"aria-label":e,"aria-expanded":c.shut?"false":"true"},[E.icon(h)]),d._v.firstChild.firstChild);});return d;}
function cp(){var h={},d,m=A.merges(B).length,i=function(c,b){var a=A.merged(B,c,b);if(a)h[a[0]+","+a[1]]=a;};if(m){i(C[0],C[1]);var l=[0];Array.prototype.forEach.call(a5.querySelectorAll("tr[data-at]"),function(b){var a=H.row(+b.getAttribute("data-at"));if(typeof a==="number")l.push(a);});l.forEach(function(c){for(var b=0;b<=ac;b++)i(c,b);for(var a=ad[0];a<ad[1];a++)i(c,a);});}
for(d in a1)if(!h[d]){a1[d].forEach(function(a){a.remove();});delete a1[d];}
for(d in h){var c=h[d],a={r0:c[0],r1:c[0]+c[2]-1,c0:c[1],c1:c[1]+c[3]-1},k=cT(a,true),j=["headL","head","bodyL","body"].filter(function(a){return k[a];}),g=a1[d],name=j.join(),e=[_[a.c0]+aq,a.r0?a_(a.r0):0,_[a.c1+1]-_[a.c0],(a.r0?0:aZ(0))+(a.r1?cl(a.r1)-(a.r0?a_(a.r0):0):0)],f=g;if(!g||g.name!==name){if(g)g.forEach(function(a){a.remove();});f=a1[d]=j.map(function(g,f){var a=b("div",{cls:"gd-mg","data-rc":d},[b("div",{cls:"gd-mi"})]);a0[g][0].appendChild(a);if(!f){var e=dp(c[0],c[1]);if(c[0]||bz)a.firstChild.appendChild(e);else dH(a.firstChild,e,c[1]);}return a;});f.name=name;f[0].firstChild._tw=f.slice(1).map(function(a){return a.firstChild;});aO(f[0].firstChild.querySelector("[data-r]"));}
j.forEach(function(i,g){var b=k[i],d=i.indexOf("head")===0?0:aC()-(a.r0?0:aZ(0))+e[1]+a4.off();f[g].style.cssText="left:"+b.x+"px;top:"+b.y+"px;width:"+b.w+"px;height:"+b.h+"px";var c=f[g].firstChild,h=c._at;c._at="left:"+(e[0]-b.x)+"px;top:"+(d-b.y)+"px;width:"+e[2]+"px;height:"+e[3]+"px";if(h!==c._at)["left","top","width","height"].forEach(function(f,a){c.style[f]=[e[0]-b.x,d-b.y,e[2],e[3]][a]+"px";});});}}
function am(){var a=new Map(),e=false,c,d;Array.prototype.forEach.call(G.querySelectorAll(".gd-tl"),function(c){if(!c._v||!c.contains(c._v))return;var d=c.querySelector("[data-r]"),b=d&&aR(d),e=b&&A.merged(B,b[0],b[1]);if(b&&!(e&&e[2]>1))a.set(b[0],Math.max(a.get(b[0])||0,c._v.firstChild.offsetHeight+(A.values(B).cpad?12:10)));});var b=G.querySelector(".gd-ta");if(b)a.set(aR(b)[0],Math.max(a.get(aR(b)[0])||0,b._h||0));if(!a.size&&!aL.size)return;var g=[top.lastChild].concat(Array.prototype.slice.call(a5.querySelectorAll("tr[data-at]:not(.gd-grp)"))),f=function(a){return a===top.lastChild?0:H.row(+a.getAttribute("data-at"));};c=dP(as());d=as()-bt(c);g.forEach(function(d){var b=f(d),c=a.get(b)||0;if(A.height(B,b))return;c=c>(b?aV:b9)?Math.ceil(c):0;if((aL.get(b)||0)===c)return;if(c)aL.set(b,c);else aL.delete(b);d.style.height=aZ(b)+"px";e=true;});if(!e)return;ei();if(G.scrollTop)bK(bt(c)+d);a4.draw(true);return true;}
function bJ(a,b){cd=a?1:0;a4.draw(a,b);if(!cd&&cv===aC())return;if(am())am();cp();cv=aC();}
function fA(){var a=C[0]>0&&a5.querySelector('tr[data-at="'+H.at(C[0])+'"]');return a||null;}
var a4=z(G,a5,{n:function(){return H.n;},row:function(b){var a=H.row(b);return typeof a==="number"?cM(a):dD(a,b);},span:function(){return U.length+1;},kept:fA,tops:function(){return bt;},pad:function(){return aC()+bU();},rest:function(){bJ(false,true);N();}});function dL(a,c,b){return!!a&&c>=a.r0&&c<=a.r1&&b>=a.c0&&b<=a.c1;}
function an(){return Array.isArray(D)?D:[D];}
function aG(){var a=an();return a[a.length-1];}
function b1(a){D=Array.isArray(D)?D.slice(0,-1).concat([a]):a;}
var b5={};function aM(){if(b5.s!==B||b5.sel!==D)b5={s:B,sel:D,l:an().map(function(b){var a=A.box(B,b);return b.by==="cells"?A.framed(B,a)[0]:a;})};return b5.l;}
function av(){var a=aM();return a[a.length-1];}
function a7(){var a=av(),b=A.merged(B,a.r0,a.c0);return!Array.isArray(D)&&(b?b[0]===a.r0&&b[1]===a.c0&&b[2]===a.r1-a.r0+1&&b[3]===a.c1-a.c0+1:a.r0===a.r1&&a.c0===a.c1);}
function e4(b,a){return aM().some(function(c){return dL(c,b,a);});}
function aC(){return top.offsetHeight;}
function cT(a,i){var g={},f=1200,l=ac>=0&&a.c0<=ac,h=function(c,d){var b=l?(a.c1>ac?[["L",a.c0,ac],["",ac+1,a.c1]]:[["L",a.c0,a.c1]]):[["",a.c0,a.c1]];b.forEach(function(b){var f=aq+_[b[1]],e=aq+_[b[2]+1]-f;if(e>0)g[c+b[0]]=Object.assign({x:f,w:e,l:b[1]===a.c0,r:b[2]===a.c1},d);});};if(a.r0===0)h("head",{y:0,h:aZ(0),t:1,b:a.r1===0});if(a.r1>0){var j=aC(),d=a_(Math.max(1,a.r0)),e=cl(a.r1),m=as()-f,k=as()+G.clientHeight+f,b=i?d:Math.max(d,m),c=i?e:Math.min(e,k);if(c>b)h("body",{y:j+b+a4.off(),h:c-b,t:a.r0>0&&b===d,b:c===e});}
return g;}
function ae(h,g,a,i,f){var c=cT(a),d=A.rows(B)-1,e=A.cols(B)-1;Object.keys(c).forEach(function(m){var k=c[m],l=h+m,j=ar[l];if(!j){j=ar[l]={el:b("div",{}),on:0};a0[m][i?1:2].appendChild(j.el);if(f)f(j.el);}
j.on=1;j.el.className=g+(k.t?" t":"")+(k.b?" b":"")+(k.l?"":" nl")+(k.r?"":" nr")+(a.r1===d?" lb":"")+(a.c1===e?" lr":"");j.el.setAttribute("data-box",[a.r0,a.c0,a.r1,a.c1].join());j.el.style.cssText="left:"+k.x+"px;top:"+k.y+"px;width:"+k.w+"px;height:"+k.h+"px";});}
function e0(a){["t","r","b","l"].forEach(function(c){a.appendChild(b("i",{cls:"gd-mv gd-mv"+c}));});}
function e$(){var d=aM(),b=d[d.length-1],i=d.length>1,j=a7(),c,a,e=K;for(c in ar)ar[c].on=0;a="width:"+aj.style.width+";height:"+(aC()+Math.min(t,bt(H.n)))+"px";if(cw.getAttribute("style")!==a)[cw,c8].forEach(function(b){b.setAttribute("style",a);});eZ();if(a2)fc();if(ah)eK();if(!j)d.forEach(function(b,a){ae("tint"+a,"gd-tint",b,true);});d.forEach(function(b,a){ae("fr"+a,"gd-fr",b,false,e0);});dT.forEach(function(a,b){ae("lit"+b,"gd-lt gd-r"+a.n,a.box,false);});if(az)ae("ask","gd-ak",az,false);if(j&&!af&&!e&&(a=A.spill(aN(),Y?aK(C[0]):C[0],C[1]))&&!Y)ae("fills","gd-fl",a,false);if(!ab&&!i&&!af&&!e&&!at)bi("fh","gd-fh",b.r1,b.c1,1,1);if(at&&!i&&!af&&!e){a=aG().by;if(a==="cols"){bi("ha","gd-knob",0,b.c0,0,0.5);bi("hb","gd-knob",0,b.c1,1,0.5);}else if(a==="rows"){bi("ha","gd-knob",b.r0,0,0.5,0);bi("hb","gd-knob",b.r1,0,0.5,1);}else if(a==="cells"){bi("ha","gd-knob",b.r0,b.c0,0,0);bi("hb","gd-knob",b.r1,b.c1,1,1);}}
if(j&&!ab&&!af&&!e&&cO(C))bi("dd","gd-dd",b.r0,b.c1,1,0.5,function(a){a.title="Choose from the list";a.appendChild(E.icon(h));});if(bD)ae("fill","gd-gh",bD,false);if(F&&F.k==="carry"&&F.to)ae("carry","gd-gh"+(F.copy?" gd-cp":""),F.to,false);if(F&&F.k==="carry"&&F.gap){a=F.gap;var g=a.what==="row",k=g?F.from.c1-F.from.c0:F.from.r1-F.from.r0,l=a.at>=(g?A.rows(B):A.cols(B)),f=l?a.at-1:a.at;ae("gap","gd-in "+(g?"gd-inr":"gd-inc")+(l?" gd-ina":""),g?{r0:f,r1:f,c0:a.to,c1:a.to+k}:{r0:a.to,r1:a.to+k,c0:f,c1:f},false);}
if(X&&X.on&&X.ver===ai.get(B))ae("ants","gd-ants",X.box,false);for(c in ar)if(!ar[c].on){ar[c].el.remove();delete ar[c];}
L.classList.toggle("gd-free",!ab&&!i&&!af&&!e&&!at&&aG().by==="cells");}
function eZ(){(c5||[]).forEach(function(a,b){ae("fin"+b,"gd-fin",a,true);});if(!b8)return;var g=A.rows(B)-1,a=[],c=[],b={},f=as(),d=[[ad[0],ad[1]-1]];if(ac>=0&&ac<ad[0])d.unshift([0,ac]);var e=function(d){var c=A.merged(B,d[0],d[1]),e=a[a.length-1];if(c)b[c.join()]={r0:c[0],r1:c[0]+c[2]-1,c0:c[1],c1:c[1]+c[3]-1};else if(e&&e.r0===d[0]&&e.c1===d[1]-1)e.c1++;else a.push({r0:d[0],r1:d[0],c0:d[1],c1:d[1]});};[[0,0]].concat(g>0?[[Math.max(1,a8(f)),a8(f+G.clientHeight)]]:[]).forEach(function(a){d.forEach(function(b){b8({r0:a[0],r1:a[1],c0:b[0],c1:b[1]}).forEach(e);});});Object.keys(a1).forEach(function(b){var a=aR(a1[b][0].querySelector("[data-r]"));b8({r0:a[0],r1:a[0],c0:a[1],c1:a[1]}).forEach(e);});a.forEach(function(a){var b=c.filter(function(b){return b.r0>0&&a.r0>0&&H.at(b.r1)===H.at(a.r0)-1&&b.c0===a.c0&&b.c1===a.c1;})[0];if(b)b.r1=a.r1;else c.push(a);});c.concat(Object.keys(b).map(function(a){return b[a];})).forEach(function(a,b){ae("found"+b,"gd-found",a,true);});}
function d0(b,d,c){var a=a2.say(d,c,c===null?"row":"col");if(a){dj(b,a);b.title=a;b.classList.add("gd-noted");}}
function dj(c,d){var b=a.shell&&a.shell.lang;if(b&&b.own)b.own(c,function(){return{has:function(a){return a===d;}};});}
function fc(){var d=A.rows(B)-1,f=A.cols(B)-1,g=as(),e=[0],c=[],b,a,h=d>0?a8(g+G.clientHeight):0;for(b=d>0?Math.max(1,a8(g)):1;b<=h;b++)if(H.has(b))e.push(b);for(a=0;a<=f;a++)if(!ag[a]&&(a<=ac||(a>=ad[0]&&a<ad[1])))c.push(a);c.forEach(function(b){var a=a2.col(A.colId(B,b)),c={r0:0,r1:d,c0:b,c1:b};if(!a)return;if(a.cls)ae("nc"+b,"gd-nt "+a.cls,c,true);if(a.out)ae("ncx"+b,"gd-ntx "+a.out,c,false);});e.forEach(function(a){var b=a2.row(aK(a)),d={r0:a,r1:a,c0:0,c1:f};if(!b)return;if(b.cls)ae("nr"+a,"gd-nt "+b.cls,d,true);if(b.out)ae("nrx"+a,"gd-ntx "+b.out,d,false);if(!b.cells)return;c.forEach(function(d){var e=b.cells[A.colId(B,d)],c=e&&A.merged(B,a,d);if(e)ae("n"+a+"_"+d,"gd-nt "+e,c?{r0:c[0],r1:c[0]+c[2]-1,c0:c[1],c1:c[1]+c[3]-1}:{r0:a,r1:a,c0:d,c1:d},true);});});}
function fb(c,d){var a=0,b=c;while(a<A.cols(B)&&A.colId(B,a)!==d)a++;if(d===undefined||a>=A.cols(B))for(a=0;a<A.cols(B)-1&&ag[a];a++);if(R&&c){b=R.indexOf(c)+1;if(!b)return"left";}if(b>=A.rows(B))b=A.rows(B)-1;if(ag[a])return"hidden";ap=false;cB(b,a);return C[0]===b||A.merged(B,b,a)?"":"hidden";}
function dh(c,d){var b=aT.get(c);if(b===undefined){if(a.ledger)a.ledger.did("sheetAim");aT.set(c,b=d());}return b;}
function eK(){if(aT.s!==B){aT.clear();aT.s=B;}var j=A.rows(B)-1,l=as(),e=j>0?Math.max(1,a8(l)):0,g=j>0?a8(l+G.clientHeight):0,d=ah.skip,a=ah.give,b,m=0,c,f;var n=function(a){return!!d&&a>=d.r0&&a<=d.r1&&dh("s"+a,function(){var b=A.trial(B,d.text(a),C[0],C[1]).v;return!(typeof b==="number"&&b);});};ah.use.forEach(function(a){for(b=Math.max(e,a.r0),c=null;b<=Math.min(g,a.r1);b++){if(!H.has(b))continue;f=n(b);if(c&&c.p===f)c.r1=b;else{h(c);c={p:f,r0:b,r1:b,c0:a.c0,c1:a.c1};}}h(c);if(a.r0===0&&a.r1===0)h({r0:0,r1:0,c0:a.c0,c1:a.c1});});function h(a){if(a)ae((a.p?"pale":"use")+m++,a.p?"gd-pale":"gd-use",a,!a.p);}
if(ah.fills)ae("aimfl","gd-fl",{r0:ah.fills.r0,r1:Math.min(ah.fills.r1,A.rows(B)-1),c0:ah.fills.c0,c1:Math.min(ah.fills.c1,A.cols(B)-1)},false);if(ah.fills)(ah.fills.rows||[]).forEach(function(c,b){var a=ah.fills.r0+b;if(a<e||a>g||!H.has(a))return;c.forEach(function(e,d){var c=ah.fills.c0+d;if((b||d)&&c>=ad[0]&&c<ad[1])i(a,c,e);});});if(!a)return;for(b=a.r0===a.r1?a.r0:Math.max(e,a.r0);b<=(a.r0===a.r1?a.r0:Math.min(g,a.r1));b++){if(!H.has(b))continue;var k=dh("g"+b,function(){var c=aa.shift(a.text,b-a.at,0),e=A.cell(B,b,a.c).nf||a.nf;if(aa.home(aJ(b,a.c))===c)return null;var d=A.trial(B,c,b,a.c,e);return!e&&a.r1>a.r0&&typeof d.v!=="string"&&A.asFigures(B,c,a.c)?A.figured(d.t):d.t;});if(k===null)continue;i(b,a.c,k);}
function i(d,b,a){var c="give"+d+"_"+b;ae(c,"gd-give"+(A.rules.tnum(a)?" gd-gn":""),{r0:d,r1:d,c0:b,c1:b},false);["head","body","headL","bodyL"].forEach(function(d){var b=ar[c+d];if(b&&b.t!==a){b.t=a;b.el.textContent=a;b.el.setAttribute("translate","no");}});}}
function bi(g,l,i,e,f,j,k){var h=cT({r0:i,r1:i,c0:e,c1:e}),d=Object.keys(h)[0],c=h[d];if(!c)return;var a=ar[g+d];if(!a){a=ar[g+d]={el:b("i",{"aria-hidden":"true"})};a0[d][2].appendChild(a.el);if(k)k(a.el);}
a.on=1;a.el.className=l+(i===A.rows(B)-1&&j===1?" lb":"")+(e===A.cols(B)-1&&f===1?" lr":"")+(e===0&&f===0?" ll":"");a.el.setAttribute("data-h",g);a.el.style.cssText="left:"+(c.x+c.w*f)+"px;top:"+(c.y+c.h*j)+"px";}
function N(){var e=aM(),b=an(),d=aA(C[0],C[1]),a=d&&bG(d);Array.prototype.forEach.call(G.querySelectorAll(".gd-cur"),function(b){if(b!==a)b.classList.remove("gd-cur");});if(a)a.classList.add("gd-cur");var c=function(g,d,f){var c=false,a=false;e.forEach(function(e,g){if(f<e[d+"0"]||f>e[d+"1"])return;c=true;if(b[g].by==="all"||b[g].by===(d==="c"?"cols":"rows"))a=true;});g.classList.toggle("on",c);g.classList.toggle("all",a);};Array.prototype.forEach.call(aj.querySelectorAll("th[data-col]"),function(a){c(a,"c",+a.getAttribute("data-col"));});Array.prototype.forEach.call(aj.querySelectorAll("th[data-row]"),function(a){c(a,"r",+a.getAttribute("data-row"));});L.classList.toggle("gd-calm",ap);L.classList.toggle("gd-typing",K);if(I.typing)I.typing(K);L.classList.toggle("gd-touch",at);e$();dg();}
var cu=[["sum","Sum"],["avg","Average"],["count","Count"],["lo","Smallest"],["hi","Largest"]],c7=typeof WeakMap==="function"?new WeakMap():null,ez=0;function dg(){var g=c7.get(B);if(!g)c7.set(B,g=++ez);var e=an(),l=A.rows(B),h=aM().map(function(a,b){return l>1&&(e[b].by==="cols"||e[b].by==="all")?Object.assign({},a,{r0:1}):a;}).filter(function(a){return a.r0!==a.r1||a.r0!==A.footRow(B);}),i=g+"|"+JSON.stringify(D.length?e.map(function(a){return[a.by,a.a,a.b];}):[D.by,D.a,D.b]);if(i===be.key)return;be.key=i;be.n++;clearTimeout(be.t);var c=A.says(B,D),k=be.n,d=function(a,d){bj.textContent="";bj.appendChild(b("span",{cls:"gd-tn"},[b("span",{text:c[0]}),c[1]?b("span",{translate:"no",text:c[1]}):null]));if(d){bj.appendChild(b("span",{cls:"gd-tw",text:"Adding up\u2026"}));return;}
if(a)cu.forEach(function(c){if(bZ()[c[0]]===0)return;var d=c[0]==="count"?a.count:a[c[0]];if(d==null)return;bj.appendChild(b("button",{type:"button",cls:"gd-tv",tabindex:"-1","data-k":c[0],"data-v":String(d),title:"Copy"},[b("span",{text:c[1]}),b("b",{translate:"no",text:c[0]==="count"?Number(d).toLocaleString("en-US"):a.say[c[0]]})]));});};clearTimeout(dI);dI=setTimeout(function(){bV.textContent="";if(a7())return;bV.appendChild(b("span",{text:c[0]}));if(c[1]){bV.appendChild(document.createTextNode(" "));bV.appendChild(b("span",{translate:"no",text:c[1]}));}},400);if(a7()||!h.length){d();return;}
if(a.ledger)a.ledger.did("sheetSum");var f=A.totals(B,h),j=function(){if(a.ledger)a.ledger.did("sheetRead");return f.more(20000);};if(j()){d(f.sum());return;}
d(null,true);(function a(){be.t=setTimeout(function(){if(k!==be.n)return;var c=Date.now(),b=false;while(!(b=j())&&Date.now()-c<12);if(b)d(f.sum());else a();},0);})();}
function bZ(b,c){var a={};try{a=JSON.parse(localStorage.getItem("portal.sums")||"{}")||{};if(b){if(c)delete a[b];else a[b]=0;localStorage.setItem("portal.sums",JSON.stringify(a));}}catch(a){}return a;}
bj.addEventListener("contextmenu",function(c){c.preventDefault();if(!a.ticks)return;var b=function(){be.key="";dg();};a.ticks.open({at:{x:c.clientX,y:c.clientY},id:au+"-sums",cls:"gd-pop",label:"What this line says",list:cu.map(function(a){return[a[0],null,a[1]];}),on:function(a){return bZ()[a]!==0;},toggle:function(a){bZ(a,bZ()[a]===0);b();},clear:function(){cu.forEach(function(a){bZ(a[0],true);});b();},back:function(){V(C[0],C[1],{keep:true,still:true});}});});bj.addEventListener("mousedown",function(a){a.preventDefault();});bj.addEventListener("click",function(f){var a=f.target.closest("[data-k]"),d=a&&a.getAttribute("data-v");if(!a)return;var e=function(){O.textContent="";O.appendChild(b("span",{text:"Copied"}));O.appendChild(b("span",{translate:"no",text:": "+d}));},c=function(){O.textContent="This browser did not let the page copy.";};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(d).then(e,c);else c();});function cS(){ec();Array.prototype.forEach.call(G.querySelectorAll("[data-r]"),function(a){aO(a);});fE();if(am())am();cp();aE();N();}
function fE(){var a=A.cols(B);Array.prototype.forEach.call(top.querySelectorAll("th.gd-cl"),function(a){var c=+a.getAttribute("data-col"),b=bR(c)+"px";if(a.style.width!==b)a.style.width=b;});aj.style.width=(aq+_[a])+"px";}
function aX(){var e=A.cols(B),f=b("tr",{cls:"gd-el"},[fs(b("th",{cls:"gd-corner"},[b("button",{type:"button",cls:"gd-all",tabindex:"-1",title:"Select the whole sheet","aria-label":"Select the whole sheet"})]))]),a,c;var g=ad,d;ad=cj();d=al.c!=null&&g.join()===ad.join()&&top.childNodes.length>1?top.lastChild:null;for(a=0;a<e;a++){if(ag[a])continue;c=dV(b("th",{cls:"gd-cl"+(a<=ac?" gd-stay"+(a===ac?" gd-stay1":""):"")+(ag[a-1]&&(A.values(B).hc||[]).indexOf(a-1)>=0?" gd-hid":""),scope:"col","data-col":String(a)},[b("span",{text:aa.colAZ(a)})]),"col",a);er(c,true,a);if(a2)d0(c,-1,A.colId(B,a));c.style.width=bR(a)+"px";if(a<=ac)c.style.left=aq+_[a]+"px";f.appendChild(c);}
aj.style.width=(aq+_[e])+"px";aj.style.minHeight=aj.offsetHeight+"px";top.textContent="";top.appendChild(f);top.appendChild(d||cM(0));if(d){d.style.height=aZ(0)+"px";Array.prototype.forEach.call(d.querySelectorAll("[data-r]"),function(a){aO(a);});}a5.textContent="";if(C[0]>0&&C[0]<A.rows(B)&&H.has(C[0]))a5.appendChild(cM(C[0]));bJ(true);Object.keys(a1).forEach(function(a){aO(a1[a][0].firstChild.querySelector("[data-r]"));});aj.style.minHeight="";aE();N();}
function ax(c){var a=bf(),b=a&&K?[a.selectionStart,a.selectionEnd,a.value]:null;aX();if(a)V(C[0],C[1],{keep:true,caret:b,still:c});}
function b2(d,a){if(!G.clientHeight)return;if(d>0){var c=top.offsetHeight,f=a_(d),g=cl(d),e=G.clientHeight-bU();if(f<as())bK(f);else if(c+g>as()+e)bK(c+g-e);}
if(a<=ac)return;var b=dJ();if(_[a]-b<G.scrollLeft)G.scrollLeft=_[a]-b;else if(aq+_[a+1]>G.scrollLeft+G.clientWidth)G.scrollLeft=Math.min(_[a]-b,aq+_[a+1]-G.clientWidth);}
function dJ(){return ac>=0?_[ac+1]:0;}
function bX(c,b){var a=A.merged(B,c,b);return a?[a[0],a[1]]:[c,b];}
function a9(h,g,e,c){var f=A.rows(B),d=A.cols(B),b=h,a=g;e=e||1;c=c||1;while(b>0&&b<f&&!H.has(b))b+=e;if(b>=f)for(b=h;b>0&&!H.has(b);b--);while(a>=0&&a<d&&ag[a])a+=c;if(a<0||a>=d)for(a=g;ag[a]&&a>=0&&a<d;a-=c);return[b,a];}
function cq(b,a,e,d){var c=A.merged(B,b,a),g=A.rows(B),f=A.cols(B);if(c){b=e>0?c[0]+c[2]-1:e<0?c[0]:b;a=d>0?c[1]+c[3]-1:d<0?c[1]:a;}
b+=e;a+=d;while(e&&b>0&&b<g&&!H.has(b))b+=e;while(d&&a>=0&&a<f&&ag[a])a+=d;return[b,a];}
function em(b,a,c){["data-r","data-c","maxlength","aria-label","placeholder"].forEach(function(c){if(b.hasAttribute(c))a.setAttribute(c,b.getAttribute(c));});a.value=c;b0=true;b.replaceWith(a);b0=false;return a;}
function di(a){return em(a,o(+a.getAttribute("data-r"),+a.getAttribute("data-c"),1),a.value);}
function cA(c,f,d,e){var a=c.tagName==="TEXTAREA"?c:em(c,b("textarea",{cls:"gd-ta",rows:"1"}),f);a.value=f;bW(a);try{a.setSelectionRange(d,e==null?d:e);}catch(a){}dK(a);return a;}
function dK(a){a.style.height="0";a._h=Math.min(a.scrollHeight,160);a.style.height=a._h+"px";if(am()){am();b2(C[0],C[1]);N();}}
function bW(a){b0=true;if(at&&!K)a.setAttribute("inputmode","none");else a.removeAttribute("inputmode");try{a.focus({preventScroll:true});}catch(b){a.focus();}b0=false;}
function V(d,c,a){a=a||{};ch=null;d=Math.max(0,Math.min(A.rows(B)-1,d));c=Math.max(0,Math.min(A.cols(B)-1,c));C=a9(d,c);C=bX(C[0],C[1]);d=C[0];c=C[1];if(!a.still)b2(d,c);var e=cj();if(e[0]!==ad[0]||e[1]!==ad[1])aX();else bJ();var b=aA(d,c);if(!b&&!a.still){aX();b=aA(d,c);}if(!b)return;if(b.tagName==="TEXTAREA"&&!a.caret)b=di(b);bW(b);if(ab){K=false;if(!a.keep)D=A.select(B,null,{cell:[d,c]});N();return;}
if(a.caret){K=true;if(/\n/.test(a.caret[2]))b=cA(b,a.caret[2],a.caret[0],a.caret[1]);else b.value=a.caret[2];try{b.setSelectionRange(a.caret[0],a.caret[1]);}catch(a){}}else{K=false;b.value=aJ(d,c);b.select();}
if(!a.keep)D=A.select(B,null,{cell:[d,c]});N();}
function fd(){if(!Z||F||Array.isArray(D)||D.by!=="cells"||!C[0]||!a7()||A.takes(B,C[1]))return false;D=A.select(B,null,{col:C[1]});return(bx=true);}
var bQ=null;function dZ(b){var e=aA(0,b),d=e&&e.closest(".gd-nm"),f=A.colId(B,b),c;if(!d||!E.name){ao();return;}if(bQ)return;bY();if(ap)ap=false;bQ=a.inplace.edit(d,{was:String(A.shows(B,0,b)),over:d,max:60,id:E.id+"-name",cls:"gd-in",label:"The column\u2019s name",keep:function(a){c=E.name(f,a);for(b=0;b<A.cols(B)-1&&A.colId(B,b)!==f;b++);return!c.why&&Q({k:"put",at:[0,b],t:c.t,name:1});},empty:function(a){c={why:a};},done:function(d,a){bQ=null;if(a)V(0,b,{still:true});if(c&&c.why)aQ(c.why);}});}
function d1(){if(bx&&!Array.isArray(D)&&D.by==="cols")D=A.select(B,null,{cell:C});bx=false;}
function T(b){var a=bw&&b==="key";if(!a){bw=false;bY();}cb=false;bx=bx&&!Array.isArray(D)&&D.by==="cols"&&D.a[1]===C[1]&&D.b[1]===C[1];if(fd()){N();if(!a)aQ(r);}if(ap){ap=false;N();}if(I.select)I.select(b);}
var dx=0;function b3(){if(E.foot){clearTimeout(dx);dx=setTimeout(function(){if(L.isConnected)co();},180);}if(I.change)I.change();}
function bT(){var a=JSON.stringify([C,D]);bo();if(JSON.stringify([C,D])===a||cb)return;cb=true;Promise.resolve().then(function(){if(cb&&L.isConnected)T();});}
function fn(a){var b=a.r0,c=a.c0;while(b<=a.r1&&b&&!H.has(b))b++;while(c<=a.c1&&ag[c])c++;return b<=a.r1&&c<=a.c1;}
function bo(){var e=A.rows(B)-1,d=A.cols(B)-1,a=function(a){return[Math.max(0,Math.min(e,a[0])),Math.max(0,Math.min(d,a[1]))];};var c=function(b){return{by:b.by,a:a(b.a),b:a(b.b)};};D=Array.isArray(D)?D.map(c):c(D);C=a(C);var b=A.runs(B);if(b&&![].concat(A.box(B,D)).some(function(a){return b.many(a.r0,a.r1)>0;}))D=A.select(B,null,{cell:a9(C[0],C[1])});if(![].concat(A.box(B,D)).some(fn))D=A.select(B,null,{cell:a9(C[0],C[1])});C=a9(C[0],C[1]);C=bX(C[0],C[1]);}
function fk(){var a=Z||M||Y?B:A.act(B,{k:"room"});if(a===B)return false;A.asOne(bL||B,a);bc.push({all:true});ai.set(a,{});B=a;return true;}
function cX(){var b=H.p,a=fk();aP();cS();if(a||H.p!==b)requestAnimationFrame(function(){if(L.isConnected){bT();ax(true);}});}
function P(){var a=bC&&bL?A.footTyped(bL,B):"";K=false;if(bC)cX();if(a)O.textContent=a;}
var eG={insert:1,"delete":1,move:1,size:1,paste:1,fill:1,carry:1,lay:1,take:1,merge:1,split:1,hide:1,show:1,group:1,tie:1,untie:1,fold:1,filter:1,sort:1,set:1,once:1,parts:1},eB={insert:1,"delete":1,move:1,sort:1,take:1,once:1,parts:1};function ao(){bw=true;if(!Z&&a.shell.say&&window.innerWidth<=640)g=a.shell.say(E.why?E.why():"");aQ(E.why?E.why():"");if(E.out){O.textContent="";O.appendChild(b("span",{text:E.why()}));O.appendChild(E.out());}if(I.typed)I.typed();return false;}
function d3(a){if(!Z||!C[0]||!A.takes(B,C[1])||!I.formula)return ao();if(a===""||a==="F2"||a==="=")I.formula(a);else aQ(A.why(B,{k:"put",at:C,t:a}));return false;}
function eu(){R=Y=null;J.key=-1;J.then=[];}
var bw=false;var cx=false;function aQ(a){O.textContent=a;cx=true;}function bY(){if(cx){cx=false;O.textContent=E.note||"";}}
function dC(d,a){bw=true;aQ(d);O.textContent="";O.appendChild(b("span",{text:d}));var c=b("button",{type:"button",cls:"ds-out",id:E.id+"-owner",text:"Go to "+aa.addr(a[0],a[1])});c.addEventListener("click",function(){cB(a[0],a[1]);V(a[0],a[1]);});O.appendChild(c);}
function dn(){var a=M||!A.lies(B,C[0],C[1])?null:A.owner(B,{k:"put",at:C,t:"0"});if(!a)return false;dC(A.why(B,{k:"put",at:C,t:"0"}),a);return true;}
var dd={look:1,colour:1,nf:1,border:1,cv:1,clear:1};function fl(){return Z&&an().some(function(a){return a.by==="rows"&&Math.max(a.a[0],a.b[0])>0;});}
function fD(){if(!an().some(function(a){return a.by==="cells"&&Math.max(a.a[0],a.b[0])>0;}))return;var a=an().map(function(a){return a.by==="cells"&&Math.max(a.a[0],a.b[0])>0?A.select(B,A.select(B,null,{col:a.a[1]}),{col:a.b[1],shift:true}):a;});D=Array.isArray(D)?a:a[0];}
function Q(g,c){if(Z&&a.shell&&a.shell.lang&&a.shell.lang.word)g=(Array.isArray(g)?g:[g]).map(function(b){var c=function(b){return a.shell.lang.word(b,a.shell.lang.now());};return b&&b.k==="insert"&&b.what==="col"?Object.assign({},b,{word:c("New column")}):b&&(b.k==="put"||b.k==="edit")?Object.assign({},b,{say:c}):b;});if(M)return ao();c=c||{};var b=Array.isArray(g)?g:[g],f="",d=B,i=false,l=false,h=B,m=br(),e=Y,j;if(fl()&&(f=b.map(function(a){return dd[a.k]&&(a.k!=="clear"||a.what==="look")?A.why(B,Object.assign({},a,{rows:1})):"";}).filter(Boolean)[0])){aQ(f);bw=true;return false;}
if(Y&&b.some(function(a){return A.grows(B,a)==="";})){d=Y;e=null;eu();i=true;}
b.forEach(function(b){var g=A.why(d,b),c=A.act(d,b);f=f||g;if(c===d)return;bc.push(eW(b,d));if(eG[b.k]||A.rows(c)!==A.rows(d)||A.cols(c)!==A.cols(d))i=true;if(eB[b.k])l=true;d=c;if(e)e=A.act(e,b);if(a.ledger)a.ledger.did("sheetAct");});if(d===B){if(f){j=b.map(function(a){return A.owner(B,a);}).filter(Boolean)[0];if(j)dC(f,j);else O.textContent=f;}return false;}bw=false;if(b.length>1){A.asOne(B,d);if(e)A.asOne(Y,e);}
if(X&&!c.clip)X.on=false;if(!c.typed&&!c.clip&&!c.list&&b.every(function(a){return ex[a.k]&&!a.by;}))ca=b;c$(!(c.join||(c.typed&&K&&$.since(bh)>0))&&$.push(m,c.burst?{burst:c.burst}:undefined),!b.every(function(a){return k[a.k];}));B=d;if(e&&dy(e,A.rows(Y)))B=A.picked(e,R,true);Y=e;if(Z&&b.some(function(a){return dd[a.k];}))fD();ej(h,c.by,!b.every(function(a){return k[a.k];}));ai.set(B,l?{}:ai.get(h));if(c.typed)bC=true;else{if(!c.join&&b.every(function(a){return a.k==="insert"&&a.what===b[0].what;}))fp(b);aP();bT();if(i||H.p)ax(c.still);else cS();cf=E.turned?E.turned(h,B,b):"";O.textContent=f||A.footTyped(h,B)||cf||b.map(function(a){return A.copied(h,a);}).filter(Boolean)[0]||E.note;}
b3();return true;}
function fp(d){var c=d[0].what!=="col",f=c?0:1,a=[],b=av(),e=an().every(function(a){return a.by===(c?"rows":"cols");});d.forEach(function(d){var c=Math.max(1,d.n|0),b=+d.at;a.forEach(function(a){if(a[0]>=b){a[0]+=c;a[1]+=c;}});a.push([b,b+c-1]);});a.sort(function(a,b){return a[0]-b[0];});D=a.map(function(a){var f={},g={shift:true};if(e){f[d[0].what]=a[0];g[d[0].what]=a[1];}else{f.cell=c?[a[0],b.c0]:[b.r0,a[0]];g.cell=c?[a[1],b.c1]:[b.r1,a[1]];}return A.select(B,A.select(B,null,f),g);});C=C.slice();C[f]=a[0][0];if(D.length<2)D=D[0];}
var ex={look:1,colour:1,nf:1,border:1,clear:1,edit:1,merge:1,split:1,insert:1,"delete":1,size:1,hide:1},ca=null;function eJ(){if(!ca)return;var a=aM(),b=ca[0],d=function(a){return A.lines(B,D,a).reverse();},c={insert:function(a){return{at:a[0],n:a[1]-a[0]+1};},"delete":function(a){return{from:a[0],to:a[1]};},size:function(a){return{from:a[0],to:a[1]};}}[b.k];if(Q(c?d(b.what).map(function(a){return Object.assign({},b,c(a));}):ca.map(function(b){return Object.assign({},b,{box:a.length>1?a:a[0]});}))){V(C[0],C[1],{keep:true,still:true});T("key");}}
function dR(d,c,b){var a=A.lines(B,D,d).reduce(function(b,a){return b+a[1]-a[0]+1;},0);return a>1?a.toLocaleString("en-US")+" "+b:c;}
var ch=null;function aF(a,b){if(!M)setTimeout(function(){if(!L.isConnected||K||af)return;var a=document.activeElement;while(a&&a.shadowRoot&&a.shadowRoot.activeElement)a=a.shadowRoot.activeElement;if(a&&a!==document.body&&a!==document.documentElement&&(a.closest(".mn,dialog,[role=dialog]")||!b&&(j||L.contains(a)&&a.hasAttribute("data-r")||a.matches("input:not([type=checkbox]):not([type=radio]),textarea,select,[contenteditable]"))))return;V(C[0],C[1],{keep:true,still:true});a=bf();if(a){ch=C.join();aO(a);a.select();}},0);return a;}
function e7(b){var c=an(),d=c.every(function(a){return a.by==="rows";})?"row":c.every(function(a){return a.by==="cols";})?"col":"",e=function(a){if(Q(A.lines(B,D,a).reverse().map(function(c){return b?{k:"insert",what:a,at:c[0],n:c[1]-c[0]+1}:{k:"delete",what:a,from:c[0],to:c[1]};}))){V(C[0],C[1],{keep:true,still:true});T("key");}};if(d){e(d);return;}var f=aA(C[0],C[1]);if(!f)return;a.menu.open({by:f,id:au+"-ask",label:b?"Put in":"Take out",rows:[["row",b?dR("row","Row above","rows above"):"Delete the row"],["col",b?dR("col","Column left","columns left"):"Delete the column"]].map(function(a){return{t:a[1],fn:function(){e(a[0]);}};}),back:function(){V(C[0],C[1],{keep:true,still:true});}});}
function e2(b,a){var c=A.lines(B,D,b),d=b==="col"?A.cols(B):A.rows(B),e=function(a){return b==="col"?{r0:0,r1:A.rows(B)-1,c0:a[0],c1:a[1]}:{r0:a[0],r1:a[1],c0:0,c1:A.cols(B)-1};};if(M){if(b==="col"&&I.look)I.look({k:a?"show":"hide",ids:c.reduce(function(c,e){for(var b=Math.max(0,e[0]-(a?1:0));b<=Math.min(d-1,e[1]+(a?1:0));b++)if(!!ag[b]===!!a)c.push(A.colId(B,b));return c;},[])});else ao();return;}
if(Q(c.map(function(c){return{k:a?"show":"hide",what:b,box:e(a?[Math.max(0,c[0]-1),Math.min(d-1,c[1]+1)]:c),head:1};}))){bT();V(C[0],C[1],{keep:true,still:true});T("key");}}
function fB(b){var d=Array.prototype.filter.call(aj.querySelectorAll("th.gd-hid"),function(c){var a=c.getBoundingClientRect();return c.hasAttribute("data-col")?b.clientY>=a.top&&b.clientY<a.bottom&&b.clientX>=a.left&&b.clientX<a.left+8:b.clientX<a.right&&b.clientY>=a.top&&b.clientY<a.top+7;})[0];if(!d)return false;var c=d.hasAttribute("data-col"),e=+d.getAttribute(c?"data-col":"data-row")-1,a=e,f=[];if(c)while(a>=0&&ag[a]&&(A.values(B).hc||[]).indexOf(a)>=0){f.push(A.colId(B,a));a--;}else while(a>0&&!H.has(a))a--;if(M){if(c&&I.look)I.look({k:"show",ids:f});else ao();return true;}
Q({k:"show",what:c?"col":"row",box:c?{r0:0,r1:A.rows(B)-1,c0:a+1,c1:e}:{r0:a+1,r1:e,c0:0,c1:A.cols(B)-1}});T();return true;}
function dt(){var a=!L.classList.contains("gd-nofl");L.classList.toggle("gd-nofl",a);if(a&&M&&d_()){J.filters={};J.only=null;aS();if(I.only)I.only();}else if(a&&!M&&aB.hidden===false)cK(null);aQ(a?"Filters are off. Ctrl+Shift+L brings them back.":"Filters are on.");}
function eQ(h,c,g,a){var b=g-c+1,i=a<=c?c+b:c,e=A.rows(B)-1,d=A.cols(B)-1,f=function(a){return h==="col"?{r0:0,r1:e,c0:a,c1:a+b-1}:{r0:a,r1:a+b-1,c0:0,c1:d};};if(a>c&&a<=g)a=g+1;if(!Q([{k:"insert",what:h,at:a,n:b},{k:"carry",from:f(i),to:f(a),copy:1}]))return false;D=h==="col"?{by:"cols",a:[0,a],b:[e,a+b-1]}:{by:"rows",a:[a,0],b:[a+b-1,d]};V(D.a[0],D.a[1],{keep:true,still:true});return true;}
function e_(j,a,b){var g=c2(),h=j.clientX-g.l+G.scrollLeft,i=j.clientY-g.t+as(),f=a[0]?i-a_(a[0]):1e6,c=(a[0]?cl(a[0]):0)-i,d=h-_[a[1]],e=_[a[1]+1]-h,m=Math.min(f,Math.abs(c))<=Math.min(d,e),l=A.rows(B),k=A.cols(B);return m?{what:"row",at:Math.max(1,f<c?a[0]:a[0]+1),to:Math.max(0,Math.min(k-1-b.c1+b.c0,a[1]-F.dc))}:{what:"col",at:d<e?a[1]:a[1]+1,to:Math.max(0,Math.min(l-1-b.r1+b.r0,a[0]-F.dr))};}
function fi(d,b,c){var a=A.between(B,d,{what:b.what,at:b.at,to:b.to,copy:c});if(a.why){O.textContent=a.why;return;}if(a.same)return;dl(a.to);ai.set(B,{});ax(true);D={by:"cells",a:[a.box.r0,a.box.c0],b:[a.box.r1,a.box.c1]};V(a.box.r0,a.box.c0,{keep:true});O.textContent=c?"Copied in between.":"Moved in between.";}
var by=null;function fe(c,e){by=null;var b=c.value,d;if(!e||!/^insertText$/.test(e.inputType||"")||e.isComposing||b[0]==="="||c.selectionStart!==b.length)return b;d=!a.grid.guesses()||bg(aY(C[1]))?"":A.wordFor(B,C[0],C[1],b);if(!d)return b;c.value=b+d.slice(b.length);try{c.setSelectionRange(b.length,d.length);}catch(a){}by={v:c.value,w:d};return c.value;}
function en(b){var a=by;by=null;if(a&&K&&b.value===a.v&&a.v!==a.w){b.value=a.w;Q({k:"put",at:C.slice(),t:a.w},{typed:true});}}
function ej(b,a,c){a=a||(c?fg(bA.get(b)):bA.get(b));if(a)bA.set(B,a);}
var ci=[],da=0;function c$(b,a){if(b){da=Date.now();ci.length=Math.max(0,$.size()-1);ci.push(!!a);}else if(a&&$.size())ci[$.size()-1]=true;}
function dl(b,c){P();if(b===B)return false;bc.push({all:true});if(!c)A.asOne(Y||B,b);if(c&&c.length)c.forEach(function(b){var a=Y?null:b.at;$.push({s:b.s,sel:a?A.select(b.s,null,{cell:a}):D,cur:a||C,doc:b.s,ord:null,at:Date.now()});c$(true,true);});else c$($.push(br()),true);ai.set(b,ai.get(B));var d=B;if(Y){Y=b;B=A.picked(b,R,true);}else B=b;ej(d);aP();bT();ax(true);O.textContent=E.note;if(a.ledger)a.ledger.did("sheetAct");b3();return true;}
function cB(b,a){P();if(A.ties(B).r.length||A.ties(B).c.length)fv(b,a);a$=null;C=a9(b,a);C=bX(C[0],C[1]);b=C[0];a=C[1];D=A.select(B,null,{cell:C});b2(b,a);var c=cj();if(c[0]!==ad[0]||c[1]!==ad[1]||!aA(b,a))aX();else bJ();N();T();}
function bB(a){if(!a)return false;if(X)X.on=false;bc.push({all:true});if(Y)dy(a.doc||a.s,A.rows(Y));B=a.s;D=a.sel;C=a.cur;if(Z&&R&&A.growing(a.doc||B).length)eu();if(Z&&a.ord!==R)B=R?A.picked(a.doc||B,R,true):a.doc||B;Y=R?a.doc||a.s:null;K=false;a$=null;aP();bT();ax();O.textContent=E.note;b3();T();return true;}
function ek(){var a=$.top();return I.undone&&I.undone(a?a.at||0:0)?true:bB($.undo(br));}
function el(){var a=$.next(),b=a?a.at||0:0;if(I.redone&&I.redone(b,da))return true;if(a&&I.pushed&&b<=I.pushed()){$.cut();return false;}return bB($.redo(br));}
function br(){return{s:B,sel:D,cur:C,doc:Y,ord:R,at:Date.now()};}
function aI(){var a=L.getRootNode?L.getRootNode():document;[a,document].forEach(function(c){var b=c.activeElement;if(b&&b!==document.body&&b!==a.host&&!L.contains(b)&&b.blur)b.blur();});}
function aw(b){aI();var c=A.select(B,b.shift?aG():null,b),e=A.cols(B)<=40?0:dq(G.scrollLeft);K=false;a$=null;if(b.shift)b1(c);else{D=b.add?an().concat([c]):c;var a=b.cell?c.a:b.col!=null?[0,c.a[1]]:b.row!=null?[c.a[0],e]:[0,e],d;if(b.cell)V(a[0],a[1],{keep:true});else{C=a;d=aA(a[0],a[1]);if(d){bW(d);if(!ab){d.value=aJ(a[0],a[1]);d.select();}}}}
N();if(!F)T();}
var bh=0;function dm(){K=true;ch=null;bL=B;bH=null;by=null;if(X)X.on=false;bh=$.mark();$.calm();}
function cC(d){var a=aA(C[0],C[1]),b=null,c;if(!a||dn())return;if(at)a.blur();dm();if(/\n/.test(aJ(C[0],C[1]))){b=aJ(C[0],C[1]).length;cA(a,aJ(C[0],C[1]),b);N();return;}bW(a);a.value=aJ(C[0],C[1]);b=a.value.length;if(d&&document.caretPositionFromPoint){try{c=document.caretPositionFromPoint(d.clientX,d.clientY,{shadowRoots:[L.getRootNode()]});if(c&&c.offsetNode===a)b=c.offset;}catch(a){}}
try{a.setSelectionRange(b,b);}catch(a){}N();}
function df(d){var a=bf(),b,c;if(!a)return;by=null;b=a.selectionStart;c=a.value.slice(0,b)+d+a.value.slice(a.selectionEnd);a=cA(a,c,b+d.length);bH=null;Q({k:"put",at:C.slice(),t:c,was:bL,hold:1},{typed:true});N();}
var bH=null;function d$(){var a=bf(),d=a&&a.value,c=a&&a.selectionStart,b;if(!K||!a||!/^=/.test(d)||c==null)return null;b={text:d.slice(0,c)+d.slice(a.selectionEnd),caret:c,last:c===a.selectionEnd?bH:null};return aa.insert(b.text,b.caret,"A1",b.last)?b:null;}
function fa(c,d){var a=aa.insert(c.text,c.caret,aa.nameOf(d),c.last),b=bf();if(!a||!b)return;b.value=a.text;b.setSelectionRange(a.caret,a.caret);Q({k:"put",at:C.slice(),t:a.text,hold:1},{typed:true});bH=a.span;}
function bp(a,c){if(!a||!a.closest)return null;var e=a.closest(".gd-mg");if(e)return{cell:e.getAttribute("data-rc").split(",").map(Number)};if(a.closest(".gd-la,.gd-lb,.gd-lh,.gd-lc"))return c?{cell:d7(c.clientX,c.clientY)}:null;var b=a.closest("th[data-col],th[data-row]"),f=a.closest("td"),d=f&&f.querySelector("[data-r]");if(a.closest(".gd-corner"))return{all:true};if(b)return b.hasAttribute("data-col")?{col:+b.getAttribute("data-col"),th:b}:{row:+b.getAttribute("data-row"),th:b};return d?{cell:aR(d)}:null;}
function dq(d){var a=0,c=A.cols(B)-1,b;while(a<c){b=(a+c+1)>>1;if(_[b]<=d)a=b;else c=b-1;}return a;}
function dP(d){var a=0,c=H.n-1,b;while(a<c){b=(a+c+1)>>1;if(bt(b)<=d)a=b;else c=b-1;}return Math.max(0,a);}
function a8(d){var a=dP(d),c=a,b;if(!H.n)return 0;for(;a<H.n;a++)if(typeof(b=H.row(a))==="number")return b;for(;c>=0;c--)if(typeof(b=H.row(c))==="number")return b;return 0;}
function c2(){var b=G.getBoundingClientRect(),a=b.top+G.clientTop,c=b.left+G.clientLeft;return{l:c+aq,r:Math.min(c+G.clientWidth,window.innerWidth),n:a+aC()-aZ(0),t:a+aC(),b:Math.min(a+G.clientHeight-bU(),window.innerHeight)};}
function d7(f,e){var a=c2(),b=Math.max(a.l,Math.min(a.r-1,f))-a.l,c=dq(b<dJ()?b:b+G.scrollLeft);var d=e<a.t?(!G.scrollTop||(F?F.top:e>=a.n)?0:a8(as())):a8(Math.min(a.b-1,e)-a.t+as());return F&&F.k==="heads"?[d,c]:bX(d,c);}
function cH(a){var b=function(c,a,b,d){return an().some(function(f){var e=A.box(B,f);return(f.by===c||f.by==="all")&&a>=e[b]&&a<=e[d];});};aI();if(a.all){if(!an().some(function(a){return a.by==="all";}))aw({all:true});}
else if(a.col!=null){if(!b("cols",a.col,"c0","c1"))aw({col:a.col});}
else if(a.row!=null){if(!b("rows",a.row,"r0","r1"))aw({row:a.row});}
else if(!e4(a.cell[0],a.cell[1]))aw({cell:a.cell});}
function cO(c){var b=bk[c[1]],a=b&&b.k==="list"?A.body(B):null;return a&&c[0]>=Math.max(1,a[0])&&c[0]<a[1]?b:null;}
function fq(a){return!!bk[a[1]]&&bk[a[1]].k==="tick"&&a[0]>0&&A.tells(B,a[0],a[1]).tick!=null;}
function eo(){Q({k:"put",at:C.slice(),t:A.tells(B,C[0],C[1]).tick?"FALSE":"TRUE"});V(C[0],C[1],{keep:true,still:true});T();}
function fo(c){var a=(A.values(B).gb.shut||[]).slice(),b=a.indexOf(c);if(b<0)a.push(c);else a.splice(b,1);if(M){B=W=A.act(W,{k:"group",shut:a.length?a:null});if(ak)ak.set(B,S);aP();bo();ax(true);return;}Q({k:"group",shut:a.length?a:null},{still:true});T();}
function dS(){var b=C.slice(),e=cO(b),c=ar.ddbody||ar.ddbodyL,f=ay(b[0],b[1]).trim().toLowerCase(),d=function(a){return function(){Q({k:"put",at:b,t:a});V(b[0],b[1]);T();};};if(!e||!c)return;a.menu.open({by:c.el,side:"end",cls:"gd-list",label:"Choose from the list",rows:e.v.map(function(a){return{t:a,own:true,on:a.toLowerCase()===f,fn:d(a)};}).concat([null,{t:"Empty the cell",fn:d("")}]),back:function(){V(b[0],b[1],{keep:true,still:true});}});}
function cP(a,b){P();if(I.menu)I.menu({x:a,y:b});}
function eS(a,c,b){var e=c>a.r1?c-a.r1:c<a.r0?a.r0-c:0,d=b>a.c1?b-a.c1:b<a.c0?a.c0-b:0;if(!e&&!d)return null;return e>=d?{r0:Math.min(c,a.r0),r1:Math.max(c,a.r1),c0:a.c0,c1:a.c1}:{r0:a.r0,r1:a.r1,c0:Math.min(b,a.c0),c1:Math.max(b,a.c1)};}
function et(){v(aj);}
function b$(a){return!!(a.metaKey||(a.ctrlKey&&!c9));}
function dw(a){if(!F)return;F.at0={clientX:a.clientX,clientY:a.clientY};F.copy=b$(a);F.put=a.shiftKey;dA();if(!bn)bn=requestAnimationFrame(dr);}
function dr(f){bn=0;var a=F&&F.at0;if(!a||!F.went||(F.k==="ask"&&!F.a))return;var b=c2(),d=F.what==="row"?0:a.clientX<b.l?a.clientX-b.l:Math.max(0,a.clientX-b.r+12),e=F.what==="col"?0:a.clientY<b.t?(F.top?0:a.clientY-b.t):Math.max(0,a.clientY-b.b+10),g=G.scrollLeft,h=G.scrollTop;if(!d&&!e){F.t0=0;return;}F.t0=F.t0||f;var c=function(a){return a?(a<0?-1:1)*Math.min(3000,(5+Math.abs(a)*0.5)*(1+Math.pow((f-F.t0)/500,2))):0;};G.scrollLeft+=c(d);G.scrollTop+=c(e);if(G.scrollLeft!==g||G.scrollTop!==h)dA();bn=requestAnimationFrame(dr);}
function dA(){var b=F.at0,a=d7(b.clientX,b.clientY),d=F.what==="row"?a[0]:a[1],c,e;if(!F.went){if(Math.abs(b.clientX-F.x0)<4&&Math.abs(b.clientY-F.y0)<4)return;F.went=true;}
if(F.k==="cells")b1(A.select(B,aG(),{cell:a,shift:true}));else if(F.k==="heads")b1(A.select(B,aG(),F.what==="col"?{col:d,shift:true}:{row:d,shift:true}));else if(F.k==="fill")bD=eS(F.from,a[0],a[1]);else if(F.k==="ask"){if(!F.a){if(F.all)az=F.all==="col"?Object.assign({},az,{c0:Math.min(F.i,a[1]),c1:Math.max(F.i,a[1])}):Object.assign({},az,{r0:Math.min(F.i,a[0]),r1:Math.max(F.i,a[0])});N();return;}az={r0:Math.min(F.a[0],a[0]),r1:Math.max(F.a[0],a[0]),c0:Math.min(F.a[1],a[1]),c1:Math.max(F.a[1],a[1])};}
else if(F.k==="move"){e=aj.querySelector("th[data-"+F.what+'="'+d+'"]');if(e)F.at=u(aj,e,b,F.what!=="col")?d+1:d;return;}
else if(F.k==="carry"){c=F.from;F.gap=F.put?e_(b,a,c):null;if(F.gap){F.to=null;N();return;}var g=c.r1-c.r0,i=c.c1-c.c0,h=Math.max(0,Math.min(A.rows(B)-1-g,a[0]-F.dr)),f=Math.max(0,Math.min(A.cols(B)-1-i,a[1]-F.dc));F.to={r0:h,r1:h+g,c0:f,c1:f+i};}
N();}
function cV(a,c){var b=[];for(;a<=c;a++)if(!ag[a])b.push(A.colId(B,a));return b;}
function eh(d,a){var b=an().filter(function(a){return a.by==="all"||a.by===(d==="col"?"cols":"rows");}),c=b.length?A.lines(B,b,d):[];return c.some(function(b){return a>=b[0]&&a<=b[1];})?c:[[a,a]];}
function cG(a){return[].concat.apply([],a.map(function(a){return cV(a[0],a[1]);}));}
function dv(b,c){var a=eh(b,c);if(M){if(b==="col")I.look({k:"fit",ids:cG(a)});return;}
if(b==="col")du(a);else{Q(a.map(function(a){return{k:"size",what:b,from:a[0],to:a[1],v:0};}));T();}}
var bm=null;function eg(i,a,b,j){var f=a==="col"?bR(b):aZ(b);F={k:"size"};var c=i.pointerType==="touch",e=c&&bm&&bm.what===a&&bm.i===b&&Date.now()-bm.t<400,g=e?bm.sel:null,h=bm=c&&!e?{what:a,i:b,t:Date.now()}:null;w(i,a!=="col",f,function(b){if(a==="col")j.style.width=b+"px";else j.parentNode.style.height=b+"px";},function(i,k){F=null;if(k){ax(true);return;}if(c&&i!=null&&Math.abs(i-f)<4){i=null;ax(true);}if(i!=null&&i!==f){var j=eh(a,b);bm=null;if(M){I.look({k:"size",ids:cG(j),v:i/d});return;}Q(j.map(function(b){return{k:"size",what:a,from:b[0],to:b[1],v:i/d};}));}else if(e){if(g){D=g;N();}dv(a,b);return;}else if(c){if(h)h.sel=D;aw(a==="col"?{col:b}:{row:b});return;}T();});}
function e8(f,b){var a=av(),e=aG().by,g=e===(f==="col"?"cols":"rows")||e==="all",d=f==="col"?a.c0:a.r0,c=f==="col"?a.c1:a.r1;return g&&b>=d&&b<=c?[d,c]:[b,b];}
function ed(){["mousemove","pointermove"].forEach(function(a){window.removeEventListener(a,dw);});["mouseup","pointerup","pointercancel"].forEach(function(a){window.removeEventListener(a,ct);});window.removeEventListener("keydown",eb,true);if(bn)cancelAnimationFrame(bn);bn=0;}
function ct(b){var a=F,e,f;F=null;ed();if(!a)return;if(a.k==="ask"){var d=az;az=null;N();if(d&&a.nm)fa(a.nm,d);else if(af&&d)af(d);return;}
if(a.k==="fill"){var c=bD;bD=null;if(c&&Q({k:"fill",from:a.from,to:c,flip:b&&b$(b)?1:0}))D={by:"cells",a:[c.r0,c.c0],b:[c.r1,c.c1]};N();}
else if(a.k==="move"){et();if(a.at!=null&&a.copy&&!M)eQ(a.what,a.from,a.to,a.at);else if(a.at==null&&a.add){T();return;}else if(a.at!=null){dY(a.what,a.from,a.to,a.at);if(M)return;}else if(!a.went&&a.to>a.from)aw(a.what==="col"?{col:a.i}:{row:a.i});else if(!a.went&&I.again){I.again();return;}}
else if(a.k==="carry"&&!a.went&&a.shift){aw({cell:a.shift,shift:true});return;}
else if(a.k==="carry"&&a.gap)fi(a.from,a.gap,!!(b&&b$(b)));else if(a.k==="carry"&&a.to){e=a.from;f={k:"carry",from:e,to:a.to,copy:b&&b.type==="mouseup"?b$(b):false};dO([f],f.copy?"Copied.":"Moved.",[C[0]-e.r0,C[1]-e.c0]);}
else if(a.tick&&b&&b.type!=="pointercancel"&&a7()&&C[0]===a.tick[0]&&C[1]===a.tick[1]){eo();return;}
T();}
function eb(a){if(a.key!=="Escape"||!F)return;a.preventDefault();a.stopPropagation();F=null;bD=null;az=null;ed();et();N();T();}
function ba(a,b){F.x0=a.clientX;F.y0=a.clientY;window.addEventListener(b?"pointermove":"mousemove",dw);if(b){window.addEventListener("pointerup",ct);window.addEventListener("pointercancel",ct);}else window.addEventListener("mouseup",ct);window.addEventListener("keydown",eb,true);}
var cf="";function es(){if(cf){O.appendChild(document.createTextNode(" "));O.appendChild(b("span",{text:cf}));}return true;}
function dO(c,j,e,i){var a=c.map(function(a){return A.lands(B,a);}),f=a[a.length-1],g=0,h=a.reduce(function(b,a){return b+(a.r1-a.r0+1)*(a.c1-a.c0+1);},0)<200000,d=function(b){var a=A.totals(B,b);a.more(Infinity);return a.sum().count;};if(h)g=c[0].copy?d(a):d([c[0].from].concat(a))-d(c[0].from);if(!Q(c,{clip:1})){N();return false;}
D=a.map(function(a){return{by:i||"cells",a:[a.r0,a.c0],b:[a.r1,a.c1]};});if(D.length===1)D=D[0];V(f.r0+(e?e[0]:0),f.c0+(e?e[1]:0),{keep:true});O.textContent="";O.appendChild(b("span",{text:j}));if(g>0){O.appendChild(document.createTextNode(" "));O.appendChild(b("span",{text:"What stood there was replaced: Undo gives it back."}));}return es();}
function eT(){var a=av(),b=A.beside(B,a),c=Object.assign({},a,{r1:b});if(b>a.r1&&Q({k:"fill",from:a,to:c})){D={by:"cells",a:[a.r0,a.c0],b:[b,a.c1]};N();T();}}
var bu=null;function du(j){var b=cG(j),g=A.rows(B)>m,c=1,e=0,h=[];if(bu){bu.push.apply(bu,b);return;}
var f=function(b){for(var a=0;a<A.cols(B);a++)if(A.colId(B,a)===b)return a;return-1;},i=function(){bu=null;Q({k:"size",what:"col",by:h.map(function(a){return[f(a[0]),a[1]];})},{burst:"fit"});if(g)O.textContent=E.note;T();};bu=b;(function o(){for(var n=Date.now();b.length;){var j=f(b[0]),l=A.rows(B),k=Math.min(l,c+m);if(j<0){b.shift();c=1;e=0;continue;}
if(a.ledger)a.ledger.did("sheetFitRun");if(c<k)e=Math.max(e,A.letters(B,j,c,k-1));c=k;if(c>=l){h.push([b.shift(),Math.max(A.wide(e),dF(A.letters(B,j,0,0))/d)]);c=1;e=0;}
if(g&&b.length&&Date.now()-n>12){j=f(b[0]);if(!L.isConnected){bu=null;return;}O.textContent="Fitting column "+aa.colAZ(Math.max(0,j))+"\u2026";setTimeout(o,0);return;}}
i();})();}
function dY(f,e,d,a){if(M){if(f==="col"&&I.look)I.look({k:"move",ids:cV(e,d),to:a<A.cols(B)?A.colId(B,a):null});return false;}
if(!Q({k:"move",what:f,from:e,to:d,at:a}))return false;var c=d-e+1,b=a>d?a-c:a,h=A.rows(B)-1,g=A.cols(B)-1;D=f==="col"?{by:"cols",a:[0,b],b:[h,b+c-1]}:{by:"rows",a:[b,0],b:[b+c-1,g]};V(D.a[0],D.a[1],{keep:true,still:true});T();if(!Z&&A.holds(B,"fm"))O.textContent="Moved. The formulas that read these cells follow them.";return true;}
function d2(a){return a.closest(".gd-so,.gd-f");}
G.addEventListener("click",function(a){var c=d2(a.target),d,b=!c&&!af&&!K&&!a.shiftKey&&(M||a.ctrlKey||a.metaKey)?bp(a.target,a):null,e=b&&b.cell?(R?A.result(Y||W,aK(b.cell[0]),b.cell[1]):A.result(B,b.cell[0],b.cell[1])):null;if(e&&e.web){window.open(e.web,"_blank","noopener,noreferrer");return;}if(!c||af||K)return;d=aR(bG(c).querySelector("[data-r]"))[1];if(c.classList.contains("gd-so"))cY(d,undefined,a.shiftKey);else cm(d);});G.addEventListener("mousedown",function(b){bY();var d=b.target,a=bp(d,b),g=b$(b),e,c,h,f;if(d.closest(".gd-hm"))return;if(b.button===0&&d2(d)&&!af&&!d$()){b.preventDefault();aI();P();return;}
if(b.button===2||(b.button===0&&c9&&b.ctrlKey)){if(a)b.preventDefault();return;}
if(b.button!==0)return;var j=af||(a&&a.cell&&a.cell[0]===C[0]&&a.cell[1]===C[1])?null:d$();if(af||j){b.preventDefault();if(!a||a.all)return;var i=A.rows(B)-1,m=A.cols(B)-1;az=a.cell?{r0:a.cell[0],r1:a.cell[0],c0:a.cell[1],c1:a.cell[1]}:a.col!=null?{r0:Math.min(1,i),r1:i,c0:a.col,c1:a.col,all:"col"}:{r0:a.row,r1:a.row,c0:0,c1:m,all:"row"};F={k:"ask",a:a.cell||null,all:az.all,i:a.col!=null?a.col:a.row,nm:j,top:!!a.cell&&a.cell[0]===0};N();ba(b);return;}
if(d.closest(".gd-rz")&&a&&a.th){b.preventDefault();e=a.col!=null?"col":"row";c=e==="col"?a.col:a.row;eg(b,e,c,a.th);return;}
if(d.closest(".gd-knob")){b.preventDefault();return;}
if(d.closest(".gd-fh")){b.preventDefault();aI();P();f=av();F={k:"fill",from:f,top:f.r0===0};ba(b);return;}
if(d.closest(".gd-dd")){b.preventDefault();aI();P();dS();return;}
if(d.closest(".gd-tieb,.gd-lv")){b.preventDefault();ft(d);return;}
if(d.closest(".gd-gt")){b.preventDefault();aI();P();fo(d.closest(".gd-gt").getAttribute("data-g"));return;}
if(!a)return;if(d.closest(".gd-tk")&&!ab&&!b.shiftKey&&!g){b.preventDefault();aI();P();F={k:"cells",top:a.cell[0]===0,tick:a.cell};aw({cell:a.cell});ba(b);return;}
if(a.all){b.preventDefault();P();aw({all:true});return;}
if(a.th){b.preventDefault();aI();P();e=a.col!=null?"col":"row";c=e==="col"?a.col:a.row;h=e8(e,c);if(!b.shiftKey&&(!g||!M)&&!Array.isArray(D)&&D.by===(e==="col"?"cols":"rows")&&c>=h[0]&&c<=h[1]&&dL(av(),e==="col"?0:c,e==="col"?c:0)&&(!M||(e==="col"&&I.look))){F={k:"move",what:e,from:h[0],to:h[1],i:c,at:null,add:g};ba(b);return;}
F={k:"heads",what:e};aw(e==="col"?{col:c,shift:b.shiftKey,add:g}:{row:c,shift:b.shiftKey,add:g});ba(b);return;}
if(M&&!a.cell[0]&&!b.shiftKey&&!g){b.preventDefault();aI();c=a.cell[1];if(b.detail>1){ao();return;}if(!ap&&!Array.isArray(D)&&D.by==="cols"&&D.a[1]===c&&D.b[1]===c){if(I.again)I.again();return;}
F={k:"heads",what:"col"};aw({col:c});ba(b);return;}
if(bQ)bQ._end(true);if(Z&&!a.cell[0]&&(b.detail>1||(at&&a7()&&!C[0]&&C[1]===a.cell[1]))){b.preventDefault();dZ(a.cell[1]);return;}if(Z&&(b.shiftKey||g))d1();var k=C[0]===a.cell[0]&&C[1]===a.cell[1]&&!b.shiftKey&&!g;if(K&&k)return;b.preventDefault();aI();var l=b.detail>1||(Z&&at);if(k&&(b.detail>1||(at&&(a7()||bx)))&&bf()){if(!ab)cC(b);else if(l)d3("");if(!ab||l)return;}
P();if(d.closest(".gd-mv")&&!Z&&!Array.isArray(D)&&(!g||!a7())){f=av();h=[Math.max(f.r0,Math.min(f.r1,a.cell[0])),Math.max(f.c0,Math.min(f.c1,a.cell[1]))];F={k:"carry",from:f,dr:h[0]-f.r0,dc:h[1]-f.c0,top:true,to:null,shift:b.shiftKey?a.cell:null};ba(b);return;}
F={k:"cells",top:(b.shiftKey?aG().a[0]:a.cell[0])===0};aw({cell:a.cell,shift:b.shiftKey,add:g});ba(b);});G.addEventListener("pointerdown",function(a){var h=at;at=a.pointerType==="touch";if(h!==at)N();var g=a.target.closest(".gd-knob"),c=at&&!af&&a.target.closest(".gd-rz")&&bp(a.target);if(c&&c.th){a.preventDefault();clearTimeout(b_);bY();aI();P();try{G.setPointerCapture(a.pointerId);}catch(a){}eg(a,c.col!=null?"col":"row",c.col!=null?c.col:c.row,c.th);return;}if(!g||af)return;a.preventDefault();clearTimeout(b_);P();var d=aG(),b=av(),f=g.getAttribute("data-h")==="ha",e=f?[b.r1,b.c1]:[b.r0,b.c0],i=f?[b.r0,b.c0]:[b.r1,b.c1];b1({by:d.by,a:d.by==="cols"?[0,e[1]]:d.by==="rows"?[e[0],0]:e,b:i});F=d.by==="cells"?{k:"cells",top:e[0]===0}:{k:"heads",what:d.by==="cols"?"col":"row"};try{G.setPointerCapture(a.pointerId);}catch(a){}ba(a,true);});G.addEventListener("dragstart",function(a){a.preventDefault();});G.addEventListener("dblclick",function(b){if(b.target.closest(".gd-fh")){eT();return;}if(fB(b))return;var a=bp(b.target);if(!a||!a.th||!b.target.closest(".gd-rz"))return;dv(a.col!=null?"col":"row",a.col!=null?a.col:a.row);});aj.addEventListener("click",function(d){var a=d.target.closest(".gd-hm"),c=a&&bp(a);if(!c)return;d.stopPropagation();cH(c);var b=a.getBoundingClientRect();cP(b.left,b.bottom+4);});G.addEventListener("contextmenu",function(a){var b=bp(a.target,a);if(!b)return;a.preventDefault();cH(b);cP(a.clientX,a.clientY);});G.addEventListener("touchstart",function(b){var a=b.touches[0];clearTimeout(b_);if(!a||b.touches.length>1||b.target.closest(".gd-knob,.gd-rz")||K)return;var d=a.clientX,e=a.clientY,c=bp(b.target,a);if(!c)return;b_=setTimeout(function(){cH(c);cP(d,e);},550);},{passive:true});["touchmove","touchend","touchcancel"].forEach(function(a){G.addEventListener(a,function(){clearTimeout(b_);},{passive:true});});G.addEventListener("focusin",function(d){var a=d.target;if(b0||!a.hasAttribute||!a.hasAttribute("data-r"))return;var b=aR(a),c=b[0]===C[0]&&b[1]===C[1]&&!a7();C=b;K=false;if(!ab){a.value=aJ(C[0],C[1]);a.select();}if(c)return;a$=null;D=A.select(B,null,{cell:C});N();if(!F)T();});G.addEventListener("focusout",function(b){var a=b.target;if(!a.hasAttribute||!a.hasAttribute("data-r"))return;if(bC)cX();if(a.isConnected)aO(a,true);});G.addEventListener("input",function(b){var a=b.target;if(!a.hasAttribute||!a.hasAttribute("data-r"))return;if(/^history/.test(b.inputType||"")){aO(a,true);if(!ab&&L.isConnected){P();aF(bB(b.inputType==="historyRedo"?$.redo(br):$.undo(br)));}return;}
var c=aR(a);bH=null;if(!K){if(dn()){a.value=aJ(C[0],C[1]);a.select();return;}dm();N();}if(a.tagName==="TEXTAREA")dK(a);Q({k:"put",at:c,t:fe(a,b),was:bL,hold:1},{typed:true});O.textContent=E.note;});function dB(b,c,e){if(!b)G.scrollTop=0;if(!e){V(b,c);T("key");return;}
var a=aG(),d=A.select(B,a,a.by==="cols"?{col:c,shift:true}:a.by==="rows"?{row:b,shift:true}:{cell:[b,c],shift:true});K=false;b1(d);b2(a.by==="cols"?C[0]:b,a.by==="rows"?C[1]:c);bJ();N();T("key");}
function eU(b){var a=an(),d=A.rows(B),c=aM().map(function(b,c){return d>1&&b.r0===0&&(a[c].by==="cols"||a[c].by==="all")?Object.assign({},b,{r0:1}):b;}).map(function(b){var a=A.runs(B);return a?Object.assign({},b,{r0:a.next(b.r0),r1:a.back(b.r1)}):b;}).map(function(c){var a=b?"r0":"c0",f=b?"r1":"c1",e=Object.assign({},c),d=c;if(c[a]===c[f]){if(!c[a])return null;d=Object.assign({},c);if(b)d[a]=(A.runs(B)||{back:Number}).back(c[a]-1);else d[a]--;e=Object.assign({},d);}e[f]=e[a];return{k:"fill",from:e,to:d,copy:true};}).filter(Boolean);if(c.length&&Q(c)){V(C[0],C[1],{keep:true,still:true});T("key");}}
var cg=false;function fx(){var a=new Date(),b=function(a){return(a<10?"0":"")+a;};return b(a.getHours())+":"+b(a.getMinutes());}
function fy(){var a=new Date(),b=A.rules;return b.tdfmt(b.dayNo(a.getFullYear(),a.getMonth(),a.getDate()),"d");}
G.addEventListener("keydown",function(c){var i=c.target;if(!i.hasAttribute||!i.hasAttribute("data-r"))return;var g=C[0],f=C[1],a=c.key,d=(c.ctrlKey||c.metaKey)&&!c.altKey,h=a.length===1?a.toLowerCase():a,j=0,n=0,p=A.rows(B),m=A.cols(B),r=a.indexOf("Arrow")===0,l=aG(),b,e=function(){c.preventDefault();c.stopPropagation();};if(a==="Control"||a==="Meta"||a==="Shift"||a==="Alt"||c.isComposing||c.keyCode===229)return;if(a!=="Tab"&&a!=="Enter"&&(a.length>1||d))a$=null;if(Z){if(c.shiftKey&&(r||a==="Home"||a==="End"||a.indexOf("Page")===0)){d1();l=aG();}
if(a==="F2"&&!g){e();dZ(f);return;}
if(a==="Delete"||a==="Backspace"||a==="F2"||(d&&!c.shiftKey&&/^[drxvh;]$/.test(h))||(a.length===1&&!d&&!(c.altKey&&a!=="=")&&a!==" ")||(a==="Enter"&&c.altKey)){if(!(d&&/^[xv]$/.test(h)))e();if(d||a==="Enter")ao();else d3(a);return;}}
if(M){if(d&&/^[zyf]$/.test(h))return;if(a==="Delete"||a==="Backspace"||a==="F2"||(d&&/^[drxvhbiu;:+=1-]$/.test(h)&&!(h==="="&&!c.shiftKey))||(d&&a==="Enter")||a==="F4"||(a.length===1&&!d&&!c.altKey&&!(a===" "&&c.shiftKey))){if(!(d&&/^[xv]$/.test(h)))e();ao();return;}
if(a==="Enter"&&!g&&!bz&&!c.shiftKey&&!A.bare(W,f)){e();cY(f);b=aA(0,f);C=[0,f];D=A.select(B,null,{cell:C});if(b)bW(b);N();return;}}
if(d&&(h==="z"||h==="y")){e();P();if(h==="y"||c.shiftKey)el();else ek();return;}
if(d&&h==="a"&&!K){e();b=A.block(B,g,f);var s=av(),v=b.r0===0&&b.c0===0&&b.r1===p-1&&b.c1===m-1,x=s.r0===b.r0&&s.r1===b.r1&&s.c0===b.c0&&s.c1===b.c1;if(v||x){D=A.select(B,null,{all:true});}else D={by:"cells",a:[b.r0,b.c0],b:[b.r1,b.c1]};N();T("key");return;}
if(d&&!c.shiftKey&&(h==="f"||h==="h")&&I.find){e();P();I.find(h==="h");return;}
if(!M&&d&&I.keys&&I.keys(c)){e();P();I.keys(c,true);V(C[0],C[1],{keep:true,still:true});return;}
if(d&&!c.shiftKey&&(h==="d"||h==="r")){e();P();eU(h==="d");return;}
if(d&&(a==="9"||a==="0"||c.code==="Digit9"||c.code==="Digit0")){e();P();e2(a==="0"||c.code==="Digit0"?"col":"row",c.shiftKey);return;}
if(d&&h==="l"&&c.shiftKey){e();P();dt();return;}
if(d&&!K&&(a==="+"||a==="-"||(a==="="&&c.shiftKey))){e();e7(a!=="-");return;}
if(a==="F4"&&!c.altKey&&!d){e();var q=K&&aa.hold?aa.hold(i.value,i.selectionStart):null;if(q){i.value=q.text;i.setSelectionRange(q.caret,q.caret);bH=null;Q({k:"put",at:[g,f],t:q.text},{typed:true});}else if(!K)eJ();return;}
if(d&&a==="Enter"){e();if(!K)return;en(i);var w=i.value;if($.since(bh)>0)bB($.back(bh));K=false;Q({k:"edit",box:aM(),t:w});V(g,f,{keep:true,still:true});T("key");return;}
if(a==="Enter"&&!K&&!c.shiftKey&&!c.altKey&&!ab&&X&&X.on&&X.ver===ai.get(B)){e();cU(X.text,false);if(X)X.on=false;N();return;}
if(K&&(a==="Enter"||a==="Tab"))en(i);if(K&&a==="Enter"&&!c.altKey&&!bC&&/^=/.test(i.value)&&!($.since(bh)>0))Q({k:"anew",box:{r0:g,r1:g,c0:f,c1:f}});if(d&&h==="v"&&c.shiftKey){cg=true;return;}cg=false;if(d&&(a===";"||a===":")){e();var u=c.shiftKey||a===":"?fx():fy();if(K){i.setRangeText(u,i.selectionStart,i.selectionEnd,"end");Q({k:"put",at:[g,f],t:i.value},{typed:true});}else{Q({k:"put",at:[g,f],t:u});V(g,f,{keep:true});}return;}
if(a===" "&&!K&&(c.ctrlKey||c.shiftKey)){e();b=av();D=c.ctrlKey&&c.shiftKey?A.select(B,null,{all:true}):c.ctrlKey?A.select(B,A.select(B,null,{col:b.c0}),{col:b.c1,shift:true}):A.select(B,A.select(B,null,{row:b.r0}),{row:b.r1,shift:true});N();T("key");return;}
if(a===" "&&!ab&&!K&&!d&&fq([g,f])){e();eo();return;}
if(c.altKey&&!d&&(a==="="||c.code==="Equal")){e();if(ab){ao();return;}P();if(I.sum)I.sum();return;}
if(a==="ArrowDown"&&c.altKey&&!K&&!g){e();cm(f);return;}
if(a==="ArrowDown"&&c.altKey&&!ab&&!K&&cO([g,f])){e();dS();return;}
if(a==="F2"){e();if(K)K=false;else cC();N();return;}
if(a==="Escape"){if(K){e();if($.since(bh)>0)bB($.back(bh));K=false;V(C[0],C[1],{keep:true});}else if(X&&X.on){e();X.on=false;N();}return;}
if(a==="Enter"&&c.altKey){e();if(!K)cC();if(K)df("\n");return;}
if((a==="Delete"||a==="Backspace")&&!K){e();Q({k:"edit",box:aM(),t:""});return;}
if(K&&(a==="Home"||a==="End"||a==="ArrowLeft"||a==="ArrowRight"||(r&&(d||i.tagName==="TEXTAREA"))))return;var o=c.shiftKey&&a!=="Enter"&&a!=="Tab",k=o&&l.by==="cells"?l.b:o&&l.by==="cols"?[g,l.b[1]]:o&&l.by==="rows"?[l.b[0],f]:[g,f];if(a==="Home"||a==="End"||a==="PageUp"||a==="PageDown"){e();P();var t=Math.max(1,Math.floor((G.clientHeight-aC()-bU())/aV)-1);if(a==="Home")b=d?[0,0]:[k[0],0];else if(a==="End"){if(d)b=A.last(B);else{b=[k[0],m-1];if(!A.stands(B,k[0],m-1))b=A.jump(B,k[0],m-1,0,-1);if(!A.stands(B,b[0],b[1]))b=[k[0],m-1];}}else b=[Math.max(0,Math.min(p-1,k[0]+(a==="PageUp"?-t:t))),k[1]];b=a9(b[0],b[1],a==="PageUp"||(a==="End"&&d)?-1:1,a==="End"?-1:1);dB(b[0],b[1],o);return;}
if(a==="Enter")j=c.shiftKey?-1:1;else if(a==="Tab")n=c.shiftKey?-1:1;else if(a==="ArrowDown")j=1;else if(a==="ArrowUp")j=-1;else if(a==="ArrowLeft")n=-1;else if(a==="ArrowRight")n=1;else return;if(c.altKey&&c.shiftKey&&!d&&!K&&(a==="ArrowRight"||a==="ArrowLeft")){e();if(M){ao();return;}if(I.tie)I.tie(a==="ArrowRight");return;}
if(r&&c.altKey)return;if(r&&(o||d)){e();P();if(o&&(l.by==="all"||(l.by==="cols"&&j)||(l.by==="rows"&&n)))return;b=d?A.jump(B,k[0],k[1],j,n):cq(k[0],k[1],j,n);b=a9(Math.max(0,Math.min(p-1,b[0])),Math.max(0,Math.min(m-1,b[1])),j,n);dB(b[0],b[1],o);return;}
b=cq(g,f,j,n);if(a==="Tab"&&(b[1]<0||b[1]>=m))return;e();var y=K&&$.since(bh)>0;P();if(a==="Tab"&&a$==null)a$=f;if(a==="Enter"&&j>0&&a$!=null){b=cq(g,a$,j,0);a$=null;}
if(ab&&b[0]>=p)return;if(a==="Enter"&&j>0&&b[0]>=p&&A.values(B).total){b=cq(g,f,0,1);if(b[1]>=m)b=a9(g,0);}
if(a==="Enter"&&j>0&&b[0]>=p&&!Q({k:"insert",what:"row",at:p},{join:y}))return;if(b[0]<0||b[0]>=A.rows(B)||b[1]<0||b[1]>=m)return;V(b[0],b[1]);T("key");});function cI(d,g,i){var b=a.grid.paste([],0,0,g,{rows:Infinity,cols:Infinity});if(!b&&i)return false;var f={k:"paste",at:d,text:g},h=A.why(B,f),e=b?A.rowsFrom(B,d[0],b.rows):null;P();if(!Q(f)){c.pasted();return true;}
c.pasted();if(b)D={by:"cells",a:d.slice(),b:[e?e[e.length-1]:Math.min(A.rows(B)-1,d[0]+b.rows-1),Math.min(A.cols(B)-1,d[1]+b.cells[0].length-1)]};if(C[0]!==d[0]||C[1]!==d[1])V(d[0],d[1],{keep:true,still:true});O.textContent=h||(b?b.rows+(b.rows===1?" row":" rows")+" pasted.":E.note);N();T();return true;}
function bI(a){return String(a).replace(/\r\n?/g,"\n").replace(/\n$/,"");}
function c_(d){if(Array.isArray(D)){O.textContent=A.why(B,{k:"carry",from:aM(),to:[0,0]});return null;}
P();var a=av(),b=A.text(B,a);X={text:bI(b),s:B,box:a,by:aG().by,cut:d,ver:ai.get(B),on:true,at:c.next()};N();return b;}
function eO(b){P();var a=c.held(),f=A.brings(B,a.s,a.box,b,E.flat),d=a.box.r1-a.box.r0+1,e=A.rowsFrom(B,b[0],d),g=A.why(B,f[0]);if(!Q(f)){if(g)O.textContent=g;return true;}
D={by:"cells",a:b.slice(),b:[e?e[d-1]:Math.min(A.rows(B)-1,b[0]+d-1),Math.min(A.cols(B)-1,b[1]+a.box.c1-a.box.c0)]};V(b[0],b[1],{keep:true,still:true});O.textContent=d+(d===1?" row":" rows")+" pasted.";T();return true;}
function fh(h,l){var b=X,f=c.held(),d=aM(),e=d[d.length-1],j,g;if(l&&K&&!/\t/.test(bI(h))){var k=bI(h),i=a.grid.paste([],0,0,k,{rows:2,cols:1});if(!/\n/.test(k))return false;df(i&&i.rows===1?i.cells[0][0]:k);return true;}
if(f&&bI(h)===f.text&&!(b&&b.text===f.text&&b.at>f.at))return eO([e.r0,e.c0]);if(!b||b.ver!==ai.get(B)||bI(h)!==b.text)return cI([e.r0,e.c0],h,l);if(b.by==="cols")d=d.map(function(a){return{r0:0,c0:a.c0,r1:b.box.r1,c1:a.c1};});else if(b.by==="rows")d=d.map(function(a){return{r0:a.r0,c0:0,r1:a.r1,c1:b.box.c1};});else if(b.by==="all")d=[b.box];P();g=b.cut?[{k:"carry",from:b.box,to:d[d.length-1]}]:d.map(function(a){return{k:"carry",from:b.box,to:a,copy:1,of:b.s};});e=A.lands(B,g[g.length-1]);j=e.r1-e.r0+1;if(b.cut)b.on=false;if(dO(g,j+(j===1?" row":" rows")+" pasted.",null,b.by)&&b.cut)X=null;N();T();return true;}
function d6(d,e){var b=X,c=av(),h=b&&b.ver===ai.get(B)&&(e==null||bI(e)===b.text),f,g;if(ab)return ao();P();if(!h){if(e!=null&&d!=="look"&&!a.pasteany.takes({text:e},"cell").take){O.textContent=a.pasteany.takes({text:e},"cell").say;return false;}
if(d==="look"||e==null){O.textContent=d==="look"?"Copy cells of this sheet first: their look goes with them.":"Copy cells first.";return false;}if(d==="words")return cI([c.r0,c.c0],e,false);f=a.grid.paste([],0,0,e,{rows:Infinity,cols:Infinity});return cI([c.r0,c.c0],f?f.cells[0].map(function(b,a){return f.cells.slice(0,f.rows).map(function(b){return b[a];}).join("\t");}).join("\n"):e,false);}
g={k:"lay",of:b.s,from:b.box,to:b.by==="cells"?c:[b.by==="cols"?0:c.r0,b.by==="rows"?0:c.c0],only:d==="turn"?undefined:d,turn:d==="turn"?1:0};if(d==="turn"&&b.by!=="cells")g.from=A.block(b.s,b.box.r0,b.box.c0);if(!Q(g,{clip:1}))return false;V(c.r0,c.c0,{keep:true,still:true});O.textContent=d==="words"?(b.cut?"The values are pasted. Copied, not moved.":"The values are pasted."):d==="look"?"The look is pasted.":"Pasted turned.";es();N();T();return true;}
function cU(e,f,c){var b=a.pasteany.takes({text:e,files:c,own:!(c&&c.length)&&!!X&&X.text===""&&X.ver===ai.get(B)},"cell");if(!b.take){O.textContent=b.say;return true;}
var d=fh(e,f);if(d&&I.pasted)I.pasted();return d;}
G.addEventListener("copy",function(a){if(K||!a.clipboardData)return;var b=c_(false);if(b!=null)a.clipboardData.setData("text/plain",b);a.preventDefault();});G.addEventListener("cut",function(a){if(K||!a.clipboardData)return;if(ab){a.preventDefault();ao();return;}var b=c_(true);if(b!=null)a.clipboardData.setData("text/plain",b);a.preventDefault();});G.addEventListener("paste",function(a){var c=a.target;if(!c.hasAttribute||!c.hasAttribute("data-r"))return;if(ab){a.preventDefault();ao();return;}
var d=cg;cg=false;if(d&&!K){a.preventDefault();d6("words",(a.clipboardData||window.clipboardData).getData("text"));return;}
var b=a.clipboardData||window.clipboardData;if(cU(b.getData("text"),true,[].map.call(b.files||[],function(a){return a.type;})))a.preventDefault();});G.addEventListener("scroll",function(){if(c0)return;c0=requestAnimationFrame(function(){c0=0;if(I.rolled)I.rolled();var a=cj();if(a[0]!==ad[0]||a[1]!==ad[1])ax(true);else{bJ();N();}});});var cD=function(){if(!L.isConnected){if(b7)b7.disconnect();if(bP)bP.removeEventListener("change",cD);return;}b6=null;cS();},bP=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,b7=typeof MutationObserver==="function"?new MutationObserver(cD):null;if(b7)b7.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});if(bP&&bP.addEventListener)bP.addEventListener("change",cD);if(E.state)Object.assign(J,E.state);ai.set(B,{});if(Z)eN();aP();bo();if(M)aS(true,true);else{co();aX();}e3.textContent="";e3.appendChild(L);requestAnimationFrame(function(){if(!L.isConnected)return;if(am()){am();N();}cp();cv=aC();});function d8(){var d=aC(),c=as(),e=G.clientHeight-d-bU(),a=C[0],b=a>0?a_(a)-c:-1;if(!(b>=0&&b<e)||ap){a=A.rows(B)>1?a8(c):0;b=a_(Math.max(1,a))-c;}
return{row:aK(a),dy:b,top:!G.scrollTop,x:G.scrollLeft,at:[aK(C[0]),A.colId(B,C[1])],calm:ap,whole:!Array.isArray(D)&&D.by==="cols"?cV(D.a[1],D.b[1]):null};}
function ea(b){if(!b)return;var d=function(b){if(!R||!b)return Math.min(b,A.rows(B)-1);var a=R.indexOf(b);return a<0?-1:a+1;},a=d(b.row),e=d(b.at[0]),c=0;while(c<A.cols(B)&&A.colId(B,c)!==b.at[1])c++;if(e>=0&&c<A.cols(B)){C=bX(e,c);C=a9(C[0],C[1]);D=A.select(B,null,{cell:C});}
if(b.whole){a=b.whole.map(function(b){for(var a=0;a<A.cols(B);a++)if(A.colId(B,a)===b)return a;return-1;}).sort(function(a,b){return a-b;});if(a[0]>=0&&a[a.length-1]-a[0]===a.length-1){C=[0,a[0]];D=A.select(B,A.select(B,null,{col:a[0]}),{col:a[a.length-1],shift:true});}a=d(b.row);}
ap=M&&b.calm;aX();if(a>0&&!b.top){bK(a_(a)-b.dy);a4.draw(true);bK(a_(a)-b.dy);}G.scrollLeft=b.x;ax(true);}
function fm(e,b){b=b||{};var h=d8(),c=S,g=B,d={},a;if(b.hold!=null)c6=b.hold|0;if(b.rows)aV=cy=f[b.rows]||f.normal;L.classList.toggle("gd-low",aV<34);if(c)for(a=0;a<A.cols(g);a++)d[A.colId(g,a)]=a;if(!Y){if(M&&(W.og||b.ties))e=A.tiesLaid(e,W,b.ties);W=e;B=R?A.picked(W,R):W;}if(c){S={n:[],f:[],h:[],k:[]};for(a=0;a<A.cols(B);a++)["n","f","h","k"].forEach(function(b){S[b][a]=c[b][d[A.colId(B,a)]];});if(ak)ak.set(B,S);}
aL.clear();aP();ea(h);cF();}
function ff(h){var c=0,e=0,a,d,g=b("tbody"),f=function(e,c,a){var d=!c?A.shows(B,0,a):cc[a]||!M?A.tells(B,c,a,{rows:H.p?H.p.rows:undefined}).t:ay(c,a);return b(e,{cls:(c?cE(a,A.shows(B,c,a),A.cell(B,c,a).nf):bg(aY(a)))?"num":null,translate:"no",text:d});};for(a=0;a<H.n;a++){d=H.row(a);if(typeof d!=="number"||!d)continue;e++;if(c>=h)continue;c++;g.appendChild(b("tr",{},U.map(function(a){return f("td",d,a);})));}
return{el:b("table",{},[b("thead",{},[b("tr",{},U.map(function(a){return f("th",0,a);}))]),g]),rows:c,rest:e-c};}
function eM(){var c=[0],a,b;for(a=0;a<H.n;a++){b=H.row(a);if(typeof b==="number"&&b>0)c.push(b);}return{rows:c,cols:U.slice()};}
return{el:L,paper:ff,showing:eM,made:function(b){for(var a=0;a<A.cols(B);a++)if(A.colId(B,a)===b)return dU(a);return"";},place:d8,put:ea,set:fm,state:J,work:aS,order:function(){return R;},search:function(a){J.q=String(a==null?"":a).trim();aS();},only:function(a,c,b){J.only=Array.isArray(a)?{rows:a,text:String(c||""),id:b}:null;aS();},heads:function(){Array.prototype.forEach.call(G.querySelectorAll(".gd-he"),function(a){var b=a.querySelector(".gd-b");a.replaceChild(dk(aR(a.querySelector("[data-r]"))[1]),b);});aE();},foot:co,inHand:function(){return!!bf();},cells:function(){return A.said(B);},sheet:function(){return B;},doc:aN,chosen:function(){return{sel:D,box:A.box(B,D),last:av(),cur:C.slice()};},ask:function(a){af=typeof a==="function"?a:null;az=null;L.classList.toggle("gd-asking",!!af);N();},lit:function(c){var b=A.rows(B)-1,a=A.cols(B)-1;dT=(Array.isArray(c)?c:[]).map(function(c){return c.box.r1<=b&&c.box.c1<=a?c:Object.assign({},c,{box:Object.assign({},c.box,{r1:Math.min(c.box.r1,Math.max(b,c.box.r0)),c1:Math.min(c.box.c1,Math.max(a,c.box.c0))})});});N();},aim:function(a){var b=a?JSON.stringify([a.use,a.fills,a.give,a.skip&&[a.skip.r0,a.skip.r1,a.skip.text(a.skip.r0)]]):"";if(!a&&!ah)return;if(!a||aT.k!==b||aT.s!==B){aT=new Map();aT.k=b;aT.s=B;}ah=a;N();},shows:function(b,a){P();return ay(b,a);},act:function(a,b){P();return aF(Q(a,b));},fit:function(a,b){P();du([[a,b]]);aF();},pick:aw,near:function(){b2(0,C[1]);},move:function(d,b,c,a){return aF(dY(d,b,c,a));},choose:cB,became:dl,again:function(){cX();},marks:function(b,a){b8=b||null;c5=a||null;N();},notes:function(a){a2=a||null;aX();},noteGo:fb,stand:function(a){V(C[0],C[1],{keep:true,still:a===true});},typed:function(e){var c=aA(C[0],C[1]);if(!c)return;aO(c);if(e==null){if(am()){am();N();}return;}var a=bG(c),d=a._v;if(e.indexOf("\n")<0){c.value=e;a.classList.add("gd-raw");return;}
if(!d){d=a._v=b("span",{cls:"gd-v","aria-hidden":"true"},[b("span",{cls:"gd-vi"})]);a._w=1;(a._hd?c.parentNode:a).insertBefore(d,(a._hd?c.parentNode:a).firstChild);}d.firstChild.textContent=e;d.firstChild.classList.add("gd-wr");a.classList.add("gd-tl");a.classList.remove("gd-raw");if(am()){am();N();}},filters:function(a){if(a){P();dt();}return!L.classList.contains("gd-nofl");},filter:function(a){P();cm(a);},keys:function(a){aF(null,a);},undo:function(){P();return aF(ek());},redo:function(){P();return aF(el());},can:function(){return $.can();},worded:function(){return ci.slice(0,$.size()).some(Boolean);},sort:function(a,b){P();cY(a,b);aF();},sorted:function(d){var c=A.colId(B,d),a=bq(),b=a.map(function(a){return a[0];}).indexOf(c);return b<0?"":a.length>1?"Level "+(b+1)+" of "+a.length:cZ([a[b]]);},filterTo:function(a,b){P();if(M){var c=A.colId(B,a);if(b)J.filters[c]=b;else delete J.filters[c];aS(true);}else Q({k:"filter",c:a,head:1,f:A.filterOf(a,b)},{list:1});aF();},levels:function(){return bq().map(function(a){return a.slice();});},sortBy:function(b){P();var a=cs(b);aE();return a;},why:function(){return O.textContent;},colours:bS,inches:function(b,a){return(b==="col"?bR(a):aZ(a))/d;},copy:function(b){var a=c_(b===true);aF();return a!=null&&navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(a):Promise.reject(new Error("no clipboard"));},held:function(){return!!X&&X.ver===ai.get(B);},pasteAs:function(b){var a=function(a){aF(d6(b,a));};return navigator.clipboard&&navigator.clipboard.readText?navigator.clipboard.readText().then(a,function(){a(null);}):Promise.resolve(a(null));},paste:function(){return navigator.clipboard&&navigator.clipboard.readText?navigator.clipboard.readText().then(function(a){return a||!navigator.clipboard.read?[]:navigator.clipboard.read().then(function(a){return[].concat.apply([],[].map.call(a,function(a){return a.types;}));},function(){return[];}).then(function(a){return a.filter(function(a){return!/^text\//.test(a);});});}).then(function(a){return navigator.clipboard.readText().then(function(b){aF(cU(b,false,a));});}):Promise.reject(new Error("no clipboard"));}};}
a.grid.sheet=A;a.grid.guesses=function(a){try{if(a===false)localStorage.setItem("portal.offers","0");else if(a)localStorage.removeItem("portal.offers");return localStorage.getItem("portal.offers")!=="0";}catch(b){return a!==false;}};a.shell.lang.more(a.cutGridsheetFrenchSpanish.SHEET_WORDS,a.cutGridsheetFrenchSpanish.SHEET_FRAMES);})();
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
var TCARDS_WORDS = [
["Looking for changes you have not saved\u2026", "Recherche de modifications non enregistr\xE9es\u2026", "Buscando cambios sin guardar\u2026"],
["You have changes that are not saved, from", "Vous avez des modifications non enregistr\xE9es, depuis", "Tiene cambios sin guardar, desde"],
["Go on", "Continuer", "Continuar"],
["Let them go", "Les abandonner", "Descartarlos"],
["A new sheet that is not saved, from", "Une nouvelle feuille n\u2019est pas enregistr\xE9e, depuis", "Una hoja nueva sin guardar, desde"],
["A new sheet that is not saved", "Une nouvelle feuille non enregistr\xE9e", "Una hoja nueva sin guardar"],
["Let it go", "L\u2019abandonner", "Descartarla"],
["Your changes are back. Save keeps them.", "Vos modifications sont revenues. Enregistrer les garde.", "Sus cambios han vuelto. Guardar los conserva."],
["Bringing your changes back\u2026", "Vos modifications reviennent\u2026", "Recuperando sus cambios\u2026"],
["This data source was changed since. What you typed before does not fit it any more:", "Cette source a chang\xE9 depuis. Ce que vous aviez saisi ne lui correspond plus :", "Esta fuente ha cambiado desde entonces. Lo que escribi\xF3 antes ya no encaja en ella:"],
["This data source was changed since. What was changed before does not fit it any more.", "Cette source a chang\xE9 depuis. Ce qui avait \xE9t\xE9 modifi\xE9 ne lui correspond plus.", "Esta fuente ha cambiado desde entonces. Lo que se modific\xF3 antes ya no encaja en ella."],
["This browser had no room for the last thing you typed: it was not kept.", "Ce navigateur n\u2019avait plus de place pour votre derni\xE8re saisie : elle n\u2019a pas \xE9t\xE9 gard\xE9e.", "Este navegador no ten\xEDa sitio para lo \xFAltimo que escribi\xF3: no se ha conservado."],
["This browser has no room to keep what is not saved: press Save.", "Ce navigateur n\u2019a plus de place pour garder ce qui n\u2019est pas enregistr\xE9 : enregistrez.", "Este navegador no tiene sitio para conservar lo que no est\xE1 guardado: guarde."],
["1 cell holds a word that is neither yes nor no: it keeps its word. Press again to put the tick on.", "1 cellule contient un mot qui n\u2019est ni oui ni non : elle garde son mot. Appuyez de nouveau pour mettre la coche.", "1 celda contiene una palabra que no es ni s\xED ni no: conserva su palabra. Pulse de nuevo para poner la marca."],
["more rows are not printed.", "autres lignes ne sont pas imprim\xE9es.", "filas m\xE1s no se imprimen."],
["1 more row is not printed.", "1 autre ligne n\u2019est pas imprim\xE9e.", "1 fila m\xE1s no se imprime."],
["Download writes every row.", "T\xE9l\xE9charger \xE9crit toutes les lignes.", "Descargar escribe todas las filas."],
["Only this value", "Cette valeur seulement", "Solo este valor"],
["Not this value", "Sauf cette valeur", "Este valor no"],
["This column has a filter of another kind: take it off first.", "Cette colonne a un filtre d\u2019un autre genre : retirez-le d\u2019abord.", "Esta columna tiene un filtro de otro tipo: qu\xEDtelo primero."],
["It is the only value of this column.", "C\u2019est la seule valeur de cette colonne.", "Es el \xFAnico valor de esta columna."],
["Clear the words", "Effacer les mots", "Borrar las palabras"],
["Clear the look", "Effacer l\u2019aspect", "Borrar el aspecto"],
["Clear all of it", "Tout effacer", "Borrar todo"],
["More forms\u2026", "Autres formats\u2026", "M\xE1s formatos\u2026"],
["More looks\u2026", "Autres aspects\u2026", "M\xE1s aspectos\u2026"],
["Set the width\u2026", "R\xE9gler la largeur\u2026", "Fijar el ancho\u2026"],
["Set the height\u2026", "R\xE9gler la hauteur\u2026", "Fijar el alto\u2026"],
["Sort and filter", "Trier et filtrer", "Ordenar y filtrar"],
["Format cells\u2026", "Format des cellules\u2026", "Formato de celdas\u2026"],
["Offer words from this column", "Proposer les mots de cette colonne", "Ofrecer palabras de esta columna"],
["Filter this column\u2026", "Filtrer cette colonne\u2026", "Filtrar esta columna\u2026"],
["Filter buttons", "Boutons de filtre", "Botones de filtro"],
["Build a formula\u2026", "Construire une formule\u2026", "Crear una f\xF3rmula\u2026"],
["This column", "Cette colonne", "Esta columna"],
["By a code", "Par un code", "Con un c\xF3digo"],
["Ready codes", "Codes tout pr\xEAts", "C\xF3digos listos"],
["Write it so", "L\u2019\xE9crire ainsi", "Escribirlo as\xED"],
["It shows:", "Il s\u2019affiche :", "Se muestra:"],
["No form here has this part:", "Aucun format d\u2019ici n\u2019a cette partie :", "Ning\xFAn formato de aqu\xED tiene esta parte:"],
["Paste only", "Coller seulement", "Pegar solo"],
["The values", "Les valeurs", "Los valores"],
["Turned", "En tournant", "Girado"],
["Look copied: it stays in hand until Escape.", "Aspect copi\xE9 : il reste en main jusqu\u2019\xE0 \xC9chap.", "Aspecto copiado: sigue en mano hasta Escape."],
["The data is as it was; how the sheet looks is kept.", "Les donn\xE9es n\u2019ont pas chang\xE9 ; l\u2019aspect de la feuille est enregistr\xE9.", "Los datos siguen igual; se guarda el aspecto de la hoja."],
["A column without a heading is now called", "Une colonne sans titre s\u2019appelle d\xE9sormais", "Una columna sin t\xEDtulo se llama ahora"],
["Columns without a heading are now called", "Des colonnes sans titre s\u2019appellent d\xE9sormais", "Unas columnas sin t\xEDtulo se llaman ahora"],
["This is the total row: a figure typed here is no row of the data.", "C\u2019est la ligne de total : un chiffre saisi ici n\u2019est pas une ligne des donn\xE9es.", "Esta es la fila de total: una cifra escrita aqu\xED no es una fila de los datos."],
["The total row stays the last row.", "La ligne de total reste la derni\xE8re ligne.", "La fila de total sigue siendo la \xFAltima."],
["There is nothing to paste. Nothing was changed.", "Il n\u2019y a rien \xE0 coller. Rien n\u2019a \xE9t\xE9 modifi\xE9.", "No hay nada que pegar. No se ha cambiado nada."],
["The values are pasted. Copied, not moved.", "Les valeurs sont coll\xE9es. Copi\xE9es, non d\xE9plac\xE9es.", "Los valores est\xE1n pegados. Copiados, no movidos."],
["A picture cannot stand in a cell yet. Nothing was changed.", "Une image ne peut pas encore se placer dans une cellule. Rien n\u2019a \xE9t\xE9 modifi\xE9.", "Una imagen a\xFAn no puede ponerse en una celda. No se ha cambiado nada."],
["Group", "Grouper", "Agrupar"],
["Ungroup", "D\xE9grouper", "Desagrupar"],
["Group the rows", "Grouper les lignes", "Agrupar las filas"],
["Group the columns", "Grouper les colonnes", "Agrupar las columnas"],
["Ungroup the rows", "D\xE9grouper les lignes", "Desagrupar las filas"],
["Ungroup the columns", "D\xE9grouper les colonnes", "Desagrupar las columnas"],
["Chosen lines", "La s\xE9lection", "La selecci\xF3n"],
["Every group", "Tous les groupes", "Todos los grupos"],
["The other columns are folded away: open a group first.", "Les autres colonnes sont repli\xE9es : d\xE9pliez d\u2019abord un groupe.", "Las dem\xE1s columnas est\xE1n plegadas: abra antes un grupo."],
["It holds every column that shows: show another one first.", "Il contient toutes les colonnes affich\xE9es : affichez-en d\u2019abord une autre.", "Contiene todas las columnas visibles: muestre antes otra."],
["Group rows or columns first.", "Groupez d\u2019abord des lignes ou des colonnes.", "Agrupe primero filas o columnas."],
["No group is chosen.", "Aucun groupe n\u2019est choisi.", "No hay ning\xFAn grupo elegido."],
["These are a group already.", "C\u2019est d\xE9j\xE0 un groupe.", "Ya son un grupo."],
["Merged cells stand in the way. Press again to take them apart, each row with its word, and group.", "Des cellules fusionn\xE9es g\xEAnent. Appuyez encore pour les s\xE9parer, chaque ligne avec son mot, et grouper.", "Hay celdas combinadas en medio. Pulse otra vez para separarlas, cada fila con su palabra, y agrupar."],
["The merged cells are taken apart too, each row with its word.", "Les cellules fusionn\xE9es sont s\xE9par\xE9es aussi, chaque ligne avec son mot.", "Las celdas combinadas tambi\xE9n se separan, cada fila con su palabra."],
["Choose rows under the headings to group them.", "Choisissez des lignes sous les titres pour les grouper.", "Elija filas bajo los t\xEDtulos para agruparlas."],
["These would cut through a group that stands there: ungroup it first.", "Elles couperaient un groupe d\xE9j\xE0 en place : d\xE9groupez-le d\u2019abord.", "Cortar\xEDan un grupo que ya est\xE1 ah\xED: desagr\xFApelo primero."],
["Groups stand seven deep at the most.", "Sept groupes au plus s\u2019embo\xEEtent.", "Como m\xE1ximo, siete grupos uno dentro de otro."],
["A merged cell stands half in it: split it first, or choose all of it.", "Une cellule fusionn\xE9e n\u2019y est qu\u2019\xE0 moiti\xE9 : scindez-la d\u2019abord, ou choisissez-la en entier.", "Una celda combinada queda a medias: sep\xE1rela primero o el\xEDjala entera."],
["The rows are grouped by a column: take that off first.", "Les lignes sont group\xE9es par une colonne : retirez d\u2019abord ce groupement.", "Las filas est\xE1n agrupadas por una columna: quite eso primero."],
["Rows grouped by hand keep their places: ungroup them first.", "Les lignes group\xE9es \xE0 la main gardent leur place : d\xE9groupez-les d\u2019abord.", "Las filas agrupadas a mano conservan su lugar: desagr\xFApelas primero."],
["The rows are grouped by a column. Press again to take that off and group these rows.", "Les lignes sont group\xE9es par une colonne. Appuyez encore pour retirer ce groupement et grouper ces lignes.", "Las filas est\xE1n agrupadas por una columna. Pulse otra vez para quitarlo y agrupar estas filas."],
["Rows are grouped by hand. Press again to take those groups off and group by the column.", "Des lignes sont group\xE9es \xE0 la main. Appuyez encore pour retirer ces groupes et grouper par la colonne.", "Hay filas agrupadas a mano. Pulse otra vez para quitar esos grupos y agrupar por la columna."],
["The groups of rows went with the rows of the older file.", "Les groupes de lignes sont partis avec les lignes de l\u2019ancien fichier.", "Los grupos de filas se fueron con las filas del archivo anterior."],
["Fold rows", "Replier les lignes", "Plegar filas"],
["Open rows", "D\xE9plier les lignes", "Abrir filas"],
["Fold columns", "Replier les colonnes", "Plegar columnas"],
["Open columns", "D\xE9plier les colonnes", "Abrir columnas"],
["Fold every group of rows", "Replier tous les groupes de lignes", "Plegar todos los grupos de filas"],
["Open every group of rows", "D\xE9plier tous les groupes de lignes", "Abrir todos los grupos de filas"],
["Fold every group of columns", "Replier tous les groupes de colonnes", "Plegar todos los grupos de columnas"],
["Open every group of columns", "D\xE9plier tous les groupes de colonnes", "Abrir todos los grupos de columnas"],
["Fold the rows from depth", "Replier les lignes \xE0 partir du niveau", "Plegar las filas desde el nivel"],
["Fold the columns from depth", "Replier les colonnes \xE0 partir du niveau", "Plegar las columnas desde el nivel"],
["The group it stands in was opened.", "Le groupe o\xF9 elle se trouve a \xE9t\xE9 d\xE9pli\xE9.", "Se abri\xF3 el grupo en el que est\xE1."],
["The groups it stands in were opened.", "Les groupes o\xF9 elle se trouve ont \xE9t\xE9 d\xE9pli\xE9s.", "Se abrieron los grupos en los que est\xE1."],
["It stands first already.", "C\u2019est d\xE9j\xE0 la premi\xE8re place.", "Ya est\xE1 en primer lugar."],
["It stands last already.", "C\u2019est d\xE9j\xE0 la derni\xE8re place.", "Ya est\xE1 en \xFAltimo lugar."],
["Choose two cells or more to merge them.", "Choisissez au moins deux cellules \xE0 fusionner.", "Elija al menos dos celdas para combinarlas."],
["A file\u2019s rows hold a value in every cell: only a sheet made by hand merges cells.", "Les lignes d\u2019un fichier ont une valeur par cellule : seule une feuille faite \xE0 la main fusionne des cellules.", "Las filas de un archivo tienen un valor en cada celda: solo una hoja hecha a mano combina celdas."],
["No merged cell is chosen.", "Aucune cellule fusionn\xE9e n\u2019est choisie.", "No hay ninguna celda combinada elegida."],
["Nothing is hidden.", "Rien n\u2019est masqu\xE9.", "No hay nada oculto."],
["Choose two columns or more.", "Choisissez au moins deux colonnes.", "Elija al menos dos columnas."],
["Choose two rows or more.", "Choisissez au moins deux lignes.", "Elija al menos dos filas."],
["All of it is chosen: choose the rows or the columns to take out.", "Tout est choisi : choisissez les lignes ou les colonnes \xE0 supprimer.", "Todo est\xE1 elegido: elija las filas o las columnas que quiere quitar."],
["Row below", "Ligne en dessous", "Fila debajo"],
["Column left", "Colonne \xE0 gauche", "Columna izquierda"],
["Column right", "Colonne \xE0 droite", "Columna derecha"],
["Fit width", "Ajuster la largeur", "Ajustar ancho"],
["Fit height", "Ajuster la hauteur", "Ajustar alto"],
["Even columns", "Colonnes \xE9gales", "Columnas iguales"],
["Even rows", "Lignes \xE9gales", "Filas iguales"],
["Set all", "Tout remplir", "Poner en todas"],
["Sort A to Z", "Trier de A \xE0 Z", "Ordenar de A a Z"],
["Sort Z to A", "Trier de Z \xE0 A", "Ordenar de Z a A"],
["Hide the row", "Masquer la ligne", "Ocultar la fila"],
["Hide the column", "Masquer la colonne", "Ocultar la columna"],
["A rule", "Une r\xE8gle", "Una regla"],
["Small chart", "Petit graphique", "Gr\xE1fico peque\xF1o"],
["They differ", "Ils diff\xE8rent", "Son distintos"],
["Accounting", "Comptable", "Contable"],
["Scientific", "Scientifique", "Cient\xEDfico"],
["Fraction", "Fraction", "Fracci\xF3n"],
["Duration", "Dur\xE9e", "Duraci\xF3n"],
["Your own", "Le v\xF4tre", "El suyo"],
["Weekday", "Jour nomm\xE9", "D\xEDa escrito"],
["Full month", "Mois entier", "Mes entero"],
["Seconds", "Secondes", "Segundos"],
["Minutes", "Minutes", "Minutos"],
["Halves", "Demis", "Medios"],
["Quarters", "Quarts", "Cuartos"],
["Eighths", "Huiti\xE8mes", "Octavos"],
["Tenths", "Dixi\xE8mes", "D\xE9cimos"],
["Up to two digits", "Jusqu\u2019\xE0 deux chiffres", "Hasta dos cifras"],
["Fraction as", "Fraction en", "Fracci\xF3n en"],
["Duration as", "Dur\xE9e en", "Duraci\xF3n en"],
["Words before", "Mots avant", "Palabras antes"],
["Words after", "Mots apr\xE8s", "Palabras despu\xE9s"],
["A space typed here shows.", "Une espace tap\xE9e ici se voit.", "Un espacio escrito aqu\xED se ve."],
["At an angle, upward", "En biais, vers le haut", "En \xE1ngulo, hacia arriba"],
["At an angle, downward", "En biais, vers le bas", "En \xE1ngulo, hacia abajo"],
["Cell style", "Style de cellule", "Estilo de celda"],
["Good", "Bon", "Bueno"],
["Bad", "Mauvais", "Malo"],
["Input", "Saisie", "Entrada"],
["No sign", "Sans symbole", "Sin s\xEDmbolo"],
["The app\u2019s own", "Celui de l\u2019application", "El de la aplicaci\xF3n"],
["Another\u2026", "Un autre\u2026", "Otro\u2026"],
["Wrap and borders", "Renvoi et bordures", "Ajuste y bordes"],
["Wrap", "Retour \xE0 la ligne", "Ajustar texto"],
["Under", "En dessous", "Debajo"],
["Left edge", "Bord gauche", "Borde izquierdo"],
["Right edge", "Bord droit", "Borde derecho"],
["Fill colour", "Couleur de fond", "Color de relleno"],
["Line colour", "Couleur du trait", "Color de l\xEDnea"],
["Line width", "\xC9paisseur du trait", "Grosor de l\xEDnea"],
["The look", "L\u2019aspect", "El aspecto"],
["Copy look", "Copier l\u2019aspect", "Copiar aspecto"],
["Clear look", "Effacer l\u2019aspect", "Borrar aspecto"],
["Money\u2019s sign", "Symbole mon\xE9taire", "S\xEDmbolo monetario"],
["Three letters", "Trois lettres", "Tres letras"],
["Where it is", "Quand c\u2019est", "Cuando es"],
["Parts of the table", "Parties du tableau", "Partes de la tabla"],
["By column", "Par colonne", "Por columna"],
["Open all", "Tout ouvrir", "Abrir todo"],
["Shut all", "Tout fermer", "Cerrar todo"],
["Group the rows by a column first.", "Groupez d\u2019abord les lignes par une colonne.", "Agrupe primero las filas por una columna."],
["A to Z", "De A \xE0 Z", "De A a Z"],
["Z to A", "De Z \xE0 A", "De Z a A"],
["To the left", "Vers la gauche", "Hacia la izquierda"],
["To the right", "Vers la droite", "Hacia la derecha"],
["Further up", "Plus haut", "M\xE1s arriba"],
["Further down", "Plus bas", "M\xE1s abajo"],
["Cut: paste it here or into any spreadsheet program.", "Coup\xE9 : collez-le ici ou dans un tableur.", "Cortado: p\xE9guelo aqu\xED o en cualquier hoja de c\xE1lculo."],
["This browser did not let the page copy: press Ctrl+X.", "Ce navigateur n\u2019a pas laiss\xE9 la page copier : appuyez sur Ctrl+X.", "Este navegador no dej\xF3 copiar a la p\xE1gina: pulse Ctrl+X."],
["Look\u2026", "Aspect\u2026", "Aspecto\u2026"],
["Number\u2026", "Nombre\u2026", "N\xFAmero\u2026"],
["Colour by value\u2026", "Couleur par valeur\u2026", "Color por valor\u2026"],
["Set all\u2026", "Tout remplir\u2026", "Poner en todas\u2026"],
["1 figure", "1 chiffre", "1 cifra"],
["Strike", "Barr\xE9", "Tachado"],
["Colour of the words", "Couleur des mots", "Color de las palabras"],
["Each word", "Chaque mot", "Cada palabra"],
["Slant up", "Biais haut", "Sesgo arriba"],
["Slant down", "Biais bas", "Sesgo abajo"],
["Apart", "S\xE9par\xE9s", "Separados"],
["Thousands", "Milliers", "Miles"],
["Red brackets", "Parenth. rouges", "Par\xE9nt. rojos"],
["Choose a style", "Choisir un style", "Elegir un estilo"],
["Colour the figures by", "Colorer les chiffres par", "Colorear las cifras por"],
["Holds", "Contient", "Contiene"],
["Copy and paste", "Copier et coller", "Copiar y pegar"],
["Find and fill", "Trouver, remplir", "Buscar y rellenar"],
["Move and hide", "D\xE9placer et masquer", "Mover y ocultar"],
["Light\u2060", "Maigre", "Fina"],
["Left\u2060", "\xC0 gauche", "Izquierda"],
["Brackets\u2060", "Parenth\xE8se", "Par\xE9ntesis"],
["Capitals\u2060", "Majuscules", "May\xFAsculas"],
["Regular", "Normal", "Normal"],
["Semi-bold", "Demi-gras", "Semi-negrita"],
["Add up where", "Total si", "Sumar si"],
["Count where", "Compter si", "Contar si"],
["Average where", "Moyenne si", "Promedio si"],
["Two digits", "Deux chiffres", "Dos cifras"],
["Top, bottom", "Hauts, bas", "Altos, bajos"],
["Lower case", "Minuscules", "Min\xFAsculas"],
["Look up\u2060", "Rechercher", "Buscar"],
["In one press", "En un clic", "Con un clic"],
["Largest where", "Maximum si", "M\xE1ximo si"],
["Smallest where", "Minimum si", "M\xEDnimo si"],
["What to tidy", "Quoi ranger", "Qu\xE9 ordenar"],
["Fill these too", "Remplir aussi", "Rellenar tambi\xE9n"],
["n/a, unknown", "n/a, inconnu", "n/a, desconocido"],
["Sentence", "Phrase", "Frase"],
["A part", "Une partie", "Una parte"],
["Another cell", "Autre cellule", "Otra celda"],
["More than", "Plus de", "M\xE1s de"],
["Equal to", "\xC9gal \xE0", "Igual a"],
["Is not", "Diff\xE9rent", "Distinto"],
["No decimal", "Sans d\xE9cimale", "Sin decimal"],
["1 decimal", "1 d\xE9cimale", "1 decimal"],
["2 decimals", "2 d\xE9cimales", "2 decimales"],
["The list", "La liste", "La lista"],
["A newer file keeps the look of a column, not of a row: choose columns, or the row of headings.", "Un fichier plus r\xE9cent garde l\u2019aspect d\u2019une colonne, pas d\u2019une ligne : choisissez des colonnes, ou la ligne des titres.", "Un archivo m\xE1s nuevo conserva el aspecto de una columna, no el de una fila: elija columnas, o la fila de encabezados."],
["A small chart needs two columns of figures beside it.", "Un petit graphique a besoin de deux colonnes de chiffres \xE0 c\xF4t\xE9 de lui.", "Un gr\xE1fico peque\xF1o necesita dos columnas de cifras a su lado."],
["Look is open: here a look goes on whole columns.", "Aspect est ouvert : ici, un aspect s\u2019applique \xE0 des colonnes enti\xE8res.", "Aspecto est\xE1 abierto: aqu\xED un aspecto se aplica a columnas enteras."],
["A dashboard draws on it now, so its data is kept. These words can be copied:", "Un tableau de bord y puise maintenant, ses donn\xE9es sont donc conserv\xE9es. Ces mots peuvent \xEAtre copi\xE9s :", "Un panel la usa ahora, por eso sus datos se conservan. Estas palabras se pueden copiar:"],
["A chart draws on it now, so its data is kept. These words can be copied:", "Un graphique y puise maintenant, ses donn\xE9es sont donc conserv\xE9es. Ces mots peuvent \xEAtre copi\xE9s :", "Un gr\xE1fico la usa ahora, por eso sus datos se conservan. Estas palabras se pueden copiar:"],
["Copy them", "Les copier", "Copiarlas"],
["Its look can be changed.", "Son aspect peut \xEAtre modifi\xE9.", "Su aspecto se puede cambiar."],
["Its data is kept as it was brought in.", "Ses donn\xE9es restent telles qu\u2019elles ont \xE9t\xE9 import\xE9es.", "Sus datos se conservan tal como se trajeron."],
["Its data is kept as it was brought in, because a chart on a slide or another page reads it.", "Ses donn\xE9es restent telles qu\u2019elles ont \xE9t\xE9 import\xE9es, car un graphique d\u2019une diapositive ou d\u2019une autre page les lit.", "Sus datos se conservan tal como se trajeron, porque los lee un gr\xE1fico de una diapositiva o de otra p\xE1gina."],
["Its data is kept as it was brought in, because charts on slides or other pages read it.", "Ses donn\xE9es restent telles qu\u2019elles ont \xE9t\xE9 import\xE9es, car des graphiques de diapositives ou d\u2019autres pages les lisent.", "Sus datos se conservan tal como se trajeron, porque los leen gr\xE1ficos de diapositivas o de otras p\xE1ginas."],
["To change it, copy this data source or correct the file.", "Pour les modifier, copiez cette source de donn\xE9es ou corrigez le fichier.", "Para cambiarlos, copie esta fuente de datos o corrija el archivo."],
["To change it, correct the file and bring it in again.", "Pour les modifier, corrigez le fichier et importez-le de nouveau.", "Para cambiarlos, corrija el archivo y vuelva a traerlo."],
["Copy this data source", "Copier cette source de donn\xE9es", "Copiar esta fuente de datos"],
["Save the look", "Enregistrer l\u2019aspect", "Guardar el aspecto"],
["The look is kept: this data source shows it from now on.", "L\u2019aspect est enregistr\xE9 : cette source de donn\xE9es le montre d\xE9sormais.", "El aspecto se ha guardado: esta fuente de datos lo muestra desde ahora."],
["Here a look goes on the whole column: a newer file keeps it by its column, and could not keep that of one cell.", "Ici, un aspect s\u2019applique \xE0 toute la colonne : un fichier plus r\xE9cent le garde par sa colonne et ne pourrait pas garder celui d\u2019une seule cellule.", "Aqu\xED un aspecto se aplica a toda la columna: un archivo m\xE1s nuevo lo conserva por su columna y no podr\xEDa conservar el de una sola celda."],
["Here a look goes on whole columns: a newer file could not keep that of one row.", "Ici, un aspect s\u2019applique \xE0 des colonnes enti\xE8res : un fichier plus r\xE9cent ne pourrait pas garder celui d\u2019une seule ligne.", "Aqu\xED un aspecto se aplica a columnas enteras: un archivo m\xE1s nuevo no podr\xEDa conservar el de una sola fila."],
["A formula", "Une formule", "Una f\xF3rmula"],
["A column is made here: the cells of the data source stay as they are.", "Une colonne se fait ici : les cellules de la source de donn\xE9es restent telles quelles.", "Aqu\xED se hace una columna: las celdas de la fuente de datos quedan como est\xE1n."],
["A column is made here, so the cells stay as they are. To change them, press Save or Cancel, then Edit.", "Une colonne se fait ici, les cellules restent donc telles quelles. Pour les modifier, appuyez sur Enregistrer ou Annuler, puis sur Modifier.", "Aqu\xED se hace una columna, as\xED que las celdas quedan como est\xE1n. Para cambiarlas, pulse Guardar o Cancelar y luego Editar."],
["Its table as the app reads it. A column is made here: the sheet itself stays as it is.", "Son tableau tel que l\u2019application le lit. Une colonne se fait ici : la feuille elle-m\xEAme reste telle quelle.", "Su tabla tal como la lee la aplicaci\xF3n. Aqu\xED se hace una columna: la hoja misma queda como est\xE1."],
["This sheet is not one table from its first row on. Press Add a column, then Calculate: the column is made on its table.", "Cette feuille n\u2019est pas un seul tableau d\xE8s sa premi\xE8re ligne. Appuyez sur Ajouter une colonne, puis Calculer : la colonne se fait sur son tableau.", "Esta hoja no es una sola tabla desde su primera fila. Pulse A\xF1adir una columna y luego Calcular: la columna se hace en su tabla."],
["Here a column is made: the look of the others is changed in Edit.", "Ici se fait une colonne : l\u2019aspect des autres se change dans Modifier.", "Aqu\xED se hace una columna: el aspecto de las dem\xE1s se cambia en Editar."],
["The column is kept: it is worked out again when the figures change.", "La colonne est enregistr\xE9e : elle est recalcul\xE9e quand les chiffres changent.", "La columna se ha guardado: se vuelve a calcular cuando cambian las cifras."],
["Its look can be changed, and columns added.", "Son aspect peut \xEAtre modifi\xE9 et des colonnes ajout\xE9es.", "Su aspecto se puede cambiar y se pueden a\xF1adir columnas."],
["Add a column worked out by a formula", "Ajouter une colonne calcul\xE9e par une formule", "A\xF1adir una columna calculada con una f\xF3rmula"],
["The formula of this column", "La formule de cette colonne", "La f\xF3rmula de esta columna"],
["Working out the new figures\u2026", "Calcul des nouveaux chiffres\u2026", "Calculando las nuevas cifras\u2026"],
["The column is kept: a newer file works it out again.", "La colonne est enregistr\xE9e : un fichier plus r\xE9cent la recalcule.", "La columna se ha guardado: un archivo m\xE1s nuevo la vuelve a calcular."],
["A column without a formula was left out.", "Une colonne sans formule a \xE9t\xE9 laiss\xE9e de c\xF4t\xE9.", "Una columna sin f\xF3rmula se ha dejado fuera."],
["Save the new column first: its formula reads the rows in the order of the data source.", "Enregistrez d\u2019abord la nouvelle colonne : sa formule lit les lignes dans l\u2019ordre de la source de donn\xE9es.", "Guarde antes la columna nueva: su f\xF3rmula lee las filas en el orden de la fuente de datos."],
["A data source holds up to twelve columns of your own. Remove one first.", "Une source de donn\xE9es contient jusqu\u2019\xE0 douze colonnes \xE0 vous. Retirez-en une d\u2019abord.", "Una fuente de datos admite hasta doce columnas propias. Quite una antes."],
["This column is worked out by its formula: a value is not typed in it. Change the formula, and every row follows.", "Cette colonne est calcul\xE9e par sa formule : on n\u2019y saisit pas de valeur. Modifiez la formule et chaque ligne suit.", "Esta columna se calcula con su f\xF3rmula: no se escribe un valor en ella. Cambie la f\xF3rmula y todas las filas la siguen."],
["A formula here reads columns, not one cell: a newer file has another value there. Type the figure itself, or use the whole column.", "Ici, une formule lit des colonnes, pas une seule cellule : un fichier plus r\xE9cent y a une autre valeur. Saisissez le chiffre lui-m\xEAme ou utilisez toute la colonne.", "Aqu\xED una f\xF3rmula lee columnas, no una sola celda: un archivo m\xE1s nuevo tiene ah\xED otro valor. Escriba la cifra misma o use toda la columna."],
["A formula cannot read its own column.", "Une formule ne peut pas lire sa propre colonne.", "Una f\xF3rmula no puede leer su propia columna."],
["A formula here reads the columns of this data source. To use another one, join the two by a column they both have.", "Ici, une formule lit les colonnes de cette source de donn\xE9es. Pour en utiliser une autre, joignez les deux par une colonne commune.", "Aqu\xED una f\xF3rmula lee las columnas de esta fuente de datos. Para usar otra, una las dos por una columna que ambas tengan."],
["This formula cannot be read: look at its quotes and brackets.", "Cette formule est illisible : v\xE9rifiez ses guillemets et ses parenth\xE8ses.", "Esta f\xF3rmula no se puede leer: revise sus comillas y par\xE9ntesis."],
["This formula reads a column that is not there.", "Cette formule lit une colonne qui n\u2019existe pas.", "Esta f\xF3rmula lee una columna que no est\xE1."],
["Worked out for every row:", "Calcul\xE9 pour chaque ligne :", "Calculado para cada fila:"],
[", every row", ", toutes les lignes", ", todas las filas"],
[", the row above", ", la ligne au-dessus", ", la fila de arriba"],
[", so far", ", jusqu\u2019ici", ", hasta aqu\xED"],
["This formula gives words now.", "Cette formule donne maintenant des mots.", "Esta f\xF3rmula da ahora palabras."],
["This formula gives figures now.", "Cette formule donne maintenant des chiffres.", "Esta f\xF3rmula da ahora cifras."]
];
var TCARDS_FRAMES = [
[/^Its data is kept as it was brought in, because (.+), (.+) and (\d+) more read it\.$/, ["Ses donn\xE9es restent telles qu\u2019elles ont \xE9t\xE9 import\xE9es, car $1, $2 et $3 de plus les lisent.", "Sus datos se conservan tal como se trajeron, porque los leen $1, $2 y $3 m\xE1s."], "own"],
[/^Its data is kept as it was brought in, because (.+) and (.+) read it\.$/, ["Ses donn\xE9es restent telles qu\u2019elles ont \xE9t\xE9 import\xE9es, car $1 et $2 les lisent.", "Sus datos se conservan tal como se trajeron, porque los leen $1 y $2."], "own"],
[/^Its data is kept as it was brought in, because (.+) reads it\.$/, ["Ses donn\xE9es restent telles qu\u2019elles ont \xE9t\xE9 import\xE9es, car $1 les lit.", "Sus datos se conservan tal como se trajeron, porque los lee $1."], "own"]
];
var names = { cutTcardsFrenchSpanishWords: { TCARDS_WORDS, TCARDS_FRAMES } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/tcards-french-spanish-words.ts", "carried": ["cutTcardsFrenchSpanishWords"], "dropped": [], "where": [] });
})();
PORTAL.tcards=(function(){"use strict";var g=20000,r=2000,u="http://www.w3.org/2000/svg";var d={held:"Copy cells of this sheet first: their look goes with them.",first:"It stands first already.",last:"It stands last already.",two:"Choose two cells or more to merge them.",flat:"A file\u2019s rows hold a value in every cell: only a sheet made by hand merges cells.",one:"No merged cell is chosen.",kind:"This column has a filter of another kind: take it off first.",lone:"It is the only value of this column.",shown:"Nothing is hidden.",cols:"Choose two columns or more.",rows:"Choose two rows or more.",all:"All of it is chosen: choose the rows or the columns to take out."};var a={pasteas:["M9 4h6v3H9z","M15 5h3v15H6V5h3","M9.5 12h5","M9.5 16h5"],pturn:["M4 4h6v6H4z","M14 7h3a3 3 0 0 1 3 3v3","M17.5 11l2.5 2.5 2.5-2.5","M4 14h6v6H4z"],b:["M7 5h6a3.5 3.5 0 0 1 0 7H7z","M7 12h7a3.5 3.5 0 0 1 0 7H7z"],i:["M10 5h7","M7 19h7","M14 5l-4 14"],u:["M7 4v7a5 5 0 0 0 10 0V4","M5 20h14"],s:["M4 12h16","M16.5 7.5C16 5.8 14.3 5 12 5c-2.6 0-4.5 1.2-4.5 3.2 0 1.3.8 2.2 2.2 2.8","M7 16c.6 1.9 2.5 3 5 3 2.7 0 4.7-1.3 4.7-3.3 0-.6-.2-1.2-.5-1.7"],left:["M4 6h16","M4 12h10","M4 18h13"],center:["M4 6h16","M7 12h10","M5.5 18h13"],right:["M4 6h16","M10 12h10","M7 18h13"],t:["M4 4h16","M12 20V9","M8.5 12.5L12 9l3.5 3.5"],m:["M4 12h16","M12 3v5.5","M9.5 6L12 8.5 14.5 6","M12 21v-5.5","M9.5 18l2.5-2.5 2.5 2.5"],bo:["M4 20h16","M12 4v11","M8.5 11.5L12 15l3.5-3.5"],wrap:["M4 6h16","M4 12h12.5a3 3 0 0 1 0 6H12","M14 15.8L11.8 18l2.2 2.2","M4 18h4"],ball:["M4 4h16v16H4z","M12 4v16","M4 12h16"],bout:["M4 4h16v16H4z","M12 8.5h.01","M12 15.5h.01","M8.5 12h.01","M15.5 12h.01","M12 12h.01"],bin:["M12 4v16","M4 12h16","M4 4h.01","M20 4h.01","M4 20h.01","M20 20h.01"],bnone:["M4 4h.01","M12 4h.01","M20 4h.01","M4 12h.01","M12 12h.01","M20 12h.01","M4 20h.01","M12 20h.01","M20 20h.01"],bt:["M4 4h16","M4 12h.01","M12 12h.01","M20 12h.01","M4 20h.01","M12 20h.01","M20 20h.01"],bb:["M4 20h16","M4 12h.01","M12 12h.01","M20 12h.01","M4 4h.01","M12 4h.01","M20 4h.01"],bl:["M4 4v16","M12 4h.01","M12 12h.01","M12 20h.01","M20 4h.01","M20 12h.01","M20 20h.01"],br:["M20 4v16","M12 4h.01","M12 12h.01","M12 20h.01","M4 4h.01","M4 12h.01","M4 20h.01"],solid:["M4 12h16"],dash:["M4 12h4","M10 12h4","M16 12h4"],dot:["M5 12h.01","M9.7 12h.01","M14.3 12h.01","M19 12h.01"],brush:["M5 4h12v5H5z","M17 6.5h3v5h-8V14","M10.5 14h3v6h-3z"],wipe:["M5 19h14","M7 15l8-8 3 3-8 8H7z"],more:["M4 7h9","M17 7h3","M15 5v4","M4 17h3","M11 17h9","M9 15v4"],irow:["M4 13h16v7H4z","M12 4v6","M9 7h6"],irowb:["M4 4h16v7H4z","M12 14v6","M9 17h6"],icol:["M13 4h7v16h-7z","M4 12h6","M7 9v6"],icolr:["M4 4h7v16H4z","M14 12h6","M17 9v6"],del:["M4 7h16","M10 11v6","M14 11v6","M6 7l1 13h10l1-13","M9 7V4h6v3"],move:["M12 3v18","M3 12h18","M9.5 5.5L12 3l2.5 2.5","M9.5 18.5L12 21l2.5-2.5","M5.5 9.5L3 12l2.5 2.5","M18.5 9.5L21 12l-2.5 2.5"],hide:["M3 3l18 18","M10.6 6.2A9.6 9.6 0 0 1 12 6c5 0 9 6 9 6a15 15 0 0 1-3 3.4","M6.3 7.7A15 15 0 0 0 3 12s4 6 9 6c1.2 0 2.3-.3 3.3-.8"],show:["M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z","M12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z"],fitw:["M4 5v14","M20 5v14","M8 12h8","M10.5 9.5L8 12l2.5 2.5","M13.5 9.5L16 12l-2.5 2.5"],fith:["M5 4h14","M5 20h14","M12 8v8","M9.5 10.5L12 8l2.5 2.5","M9.5 13.5L12 16l2.5-2.5"],evenc:["M4 5h16v14H4z","M9.33 5v14","M14.67 5v14"],evenr:["M4 5h16v14H4z","M4 9.67h16","M4 14.33h16"],fzr:["M4 4h16v16H4z","M4 9h16","M4 9.6h16"],fzc:["M4 4h16v16H4z","M9 4v16","M9.6 4v16"],group:["M4 5h16","M8 10h12","M8 14h12","M4 19h16","M4 9v6"],tie:["M10 6h10","M10 12h10","M10 18h10","M6 6H4v12h2"],untie:["M10 6h10","M10 12h10","M10 18h10","M4 9.5l3 5","M7 9.5l-3 5"],open:["M6 9l6 6 6-6"],shut:["M9 6l6 6-6 6"],copy:["M9 9h11v11H9z","M5 15V4h11"],cut:["M6 6.5m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0","M6 17.5m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0","M8 8l12 9","M8 16l12-9"],paste:["M8 5h8v3H8z","M6 6H5v15h14V6h-1"],find:["M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z","M15.5 15.5L20 20"],mass:["M4 7h16","M4 12h16","M4 17h9"],merge:["M4 6h16v12H4z","M7 12h3.5","M8.75 10.25L10.5 12l-1.75 1.75","M17 12h-3.5","M15.25 10.25L13.5 12l1.75 1.75"],split:["M4 6h16v12H4z","M12 6v2.4","M12 10.8v2.4","M12 15.6V18"],up:["M6 5v14","M3 16l3 3 3-3","M13 7h3","M13 12h5","M13 17h8"],down:["M6 5v14","M3 16l3 3 3-3","M13 7h8","M13 12h5","M13 17h3"],only:["M4 5h16l-6 7.5V19l-4-2v-4.5z"],not:["M4 5h16l-6 7.5V19l-4-2v-4.5z","M3 21L21 3"],list:["M4 6h16v12H4z","M14 10.5l2 2 2-2"],tick:["M4 4h16v16H4z","M8 12.5l3 3 5-6"],head:["M4 5h16v14H4z","M4 10h16","M4 7.5h16"],total:["M4 5h16v14H4z","M4 14h16","M4 16.5h16"],band:["M4 5h16v14H4z","M4 9.7h16","M4 14.3h16","M4 12h16"],bcol:["M4 5h16v14H4z","M9.3 5v14","M14.7 5v14","M12 5v14"],fcol:["M4 5h16v14H4z","M10 5v14","M7 5v14"],lcol:["M4 5h16v14H4z","M14 5v14","M17 5v14"],drop:["M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"],num:["M9 4L7 20","M17 4l-2 16","M4 9h16","M4 15h16"],h:["M4 12h15","M15 8l4 4-4 4"],v90:["M12 4v15","M8 15l4 4 4-4"],v270:["M12 20V5","M8 9l4-4 4 4"],u45:["M5 19L18 6","M11 6h7v7"],d45:["M5 5l13 13","M18 11v7h-7"],none:["M5 12h14"],bullet:["M5 7h.01","M5 12h.01","M5 17h.01","M9 7h11","M9 12h11","M9 17h11"],number:["M4.5 6L6 5v4","M4.5 15H7l-2.5 4H7","M11 7h9","M11 17h9"],plain:["M5 5h14v14H5z"],look:["M6 17l6-12 6 12","M8.3 12.5h7.4","M4 21h16"],cst:["M4 5h16v6H4z","M4 15h7","M15 13.5l1.2 2.4 2.6.4-1.9 1.9.4 2.6-2.3-1.2-2.3 1.2.4-2.6-1.9-1.9 2.6-.4z"],grid:["M4 5h16v14H4z","M4 12h16","M12 5v14"],lin:["M5 5h14v14H5z","M5 9h14","M5 12h14","M5 14.5h14","M5 16.5h14"],back:["M4 12a8 8 0 1 0 2.4-5.7","M4 4v4h4"]};var c={irow:["Row above",a.irow],irowb:["Row below",a.irowb],icol:["Column left",a.icol],icolr:["Column right",a.icolr],del:["Delete",a.del],move:["Move",a.move],hide:["Hide",a.hide],show:["Show all",a.show],fitw:["Fit width",a.fitw],fith:["Fit height",a.fith],evenc:["Even columns",a.evenc],evenr:["Even rows",a.evenr],copy:["Copy",a.copy],cut:["Cut",a.cut],paste:["Paste",a.paste],pasteas:["Paste only",a.pasteas],pwords:["The values",a.pasteas],plook:["The look",a.brush],pturn:["Turned",a.pturn],clear:["Clear",a.wipe],find:["Find",a.find],mass:["Set all",a.mass],sum:["Sum",["M17 6V5H6l6 7-6 7h11v-1"]],avg:["Average"],count:["Count"],max:["Largest"],min:["Smallest"],merge:["Merge",a.merge],split:["Split",a.split],tie:["Group",a.tie],untie:["Ungroup",a.untie],trow:["Group the rows",a.tie],tcol:["Group the columns",a.tie],urow:["Ungroup the rows",a.untie],ucol:["Ungroup the columns",a.untie],up:["Sort A to Z",a.up],down:["Sort Z to A",a.down],drow:["Delete the row",a.del],dcol:["Delete the column",a.del],hrow:["Hide the row",a.hide],hcol:["Hide the column",a.hide],ml:["To the left"],mr:["To the right"],mu:["Further up"],md:["Further down"]};c.mergec=["Merge and centre",a.merge];var E={up:"A to Z",down:"Z to A"};c.levels=["By several",["M6 5v14","M3 16l3 3 3-3","M12 6h9","M12 12h6","M12 18h3"]];var h={"f.case":"typed","f.list":"none","f.grad":"none","nf.ng":"m","cv.k":"none"};var w={sum:1,avg:1,count:1,max:1,min:1};var i={irow:" rows above",irowb:" rows below",icol:" columns left",icolr:" columns right"};var s={drow:"Delete the rows",dcol:"Delete the columns",hrow:"Hide the rows",hcol:"Hide the columns"};var m=[["typed","As typed"],["num","Number"],["cur","Money"],["acc","Accounting"],["pct","Per cent"],["short","Short"],["date","Date"],["text","Text"],["sci","Scientific"],["frac","Fraction"],["dur","Duration"],["own","Your own"]],A=[["d","Day"],["w","Weekday"],["l","Full month"],["n","Figures"],["m","Month"],["q","Quarter"],["t","Time"],["s","Seconds"],["dt","Day and time"]];var D=[["2","Halves"],["4","Quarters"],["8","Eighths"],["10","Tenths"],["99","Two digits","Up to two digits"]],C=[["m","Minutes"],["s","Seconds"]];var e=[["title","Title",{b:1,pt:16,c:"strong"}],["total","Total",{b:1},{what:"t",c:"strong",w:1.5},{k:"num"}],["good","Good",{fill:["ok",0,.13],c:["ok",1,.62]}],["bad","Bad",{fill:["bad",0,.13],c:["bad",1,.72]}],["note","Note",{i:1,c:"tx2"}],["input","Input",{fill:["warn",0,.13]},{what:"all",c:"grey",w:.75}]],v=["b","i","pt","c","fill","fill2"];var p=[["#,##0","No decimal"],["#,##0.00","2 decimals"],["#,##0.00;[Red](#,##0.00)","Red brackets"],["0.0%","Per cent"],["dd/mm/yyyy","Date"],["[h]:mm","Duration"]];var t={irow:{k:"insert",what:"row",at:1},irowb:{k:"insert",what:"row",at:1},icol:{k:"insert",what:"col",at:1},icolr:{k:"insert",what:"col",at:1},del:{k:"delete",what:"row"},drow:{k:"delete",what:"row"},dcol:{k:"delete",what:"col"},mu:{k:"move",what:"row",from:1,to:1,at:1},md:{k:"move",what:"row",from:1,to:1,at:1},cut:{k:"edit"},paste:{k:"paste",at:[1,0]},clear:{k:"edit"},mass:{k:"edit"},pwords:{k:"paste",at:[1,0]},pturn:{k:"paste",at:[1,0]},merge:{k:"merge"},split:{k:"split"},group:{k:"group",by:0},sum:{k:"edit"},avg:{k:"edit"},count:{k:"edit"},max:{k:"edit"},min:{k:"edit"}};var n={num:{k:"num",d:2},cur:{k:"cur",d:2},pct:{k:"pct",d:0},date:{k:"date",p:"d"},sci:{k:"sci",d:2}};var x=[["none","None"],["scale","Colour scale"],["bars","Data bars"],["icons","Arrows"],["hi","A rule"],["top","Top, bottom"],["dup","Duplicates"],["spark","Small chart"],["goal","By goal"]];var k=[["head","Header",a.head],["total","Total",a.total],["band","Banded rows",a.band],["bcol","Banded columns",a.bcol],["fcol","First column",a.fcol],["lcol","Last column",a.lcol]];var j=[["strong","Titles and figures"],["brand","Brand"],["ink","Small coloured text"],["deep","Dark background"],["dark","The house's text"],["grey","Quiet text"],["white","White"]];function f(e,c,d){var b=document.createElement(e),a;for(a in c||{}){if(c[a]==null)continue;if(a==="text")b.textContent=c[a];else if(a==="cls")b.className=c[a];else b.setAttribute(a,c[a]);}
(d||[]).forEach(function(a){if(a)b.appendChild(a);});return b;}
function y(d,b,c){var a=document.createElementNS(u,"svg");a.setAttribute("viewBox","0 0 "+d+" "+b);a.setAttribute("aria-hidden","true");c.forEach(function(d){var c=document.createElementNS(u,d[0]),b;if(!d[1].stroke)c.style.stroke="none";for(b in d[1])if(b==="fill"||b==="stroke")c.style[b]=d[1][b];else c.setAttribute(b,d[1][b]);a.appendChild(c);});return a;}
function b(b,a){return function(){var c=f("span",{cls:"pn-gl","aria-hidden":"true",translate:"no",text:b});if(a)c.style.cssText=a;return c;};}
var q="portal.lately",B=24,F=5,o=/^(f\.(b|i|u|s|al|an|font|pt|wrap|ind|fill|c|hl|fw|case|dir|list|lh)|nf\.(k|p|d|cur|th|ng)|cv\.k|cs|bd)$/,z={"f.fill":"Fill","f.c":"Words","f.hl":"Highlight"};function l(b){var a=null;try{a=JSON.parse(localStorage.getItem(q)||"null");}catch(a){}
a=(Array.isArray(a)?a:[]).filter(function(a){return Array.isArray(a)&&a.length===2&&o.test(a[0])&&(typeof a[1]==="number"?isFinite(a[1]):typeof a[1]==="string"&&a[1].length<=80);});if(b){a=[b].concat(a.filter(function(a){return a[0]!==b[0]||(a[1]!==b[1]&&!/^(f\.(pt|ind|lh)|nf\.d)$/.test(a[0]));})).filter(function(c,a,b){return a<B||!b.slice(0,a).some(function(a){return a[0]===c[0];});});try{localStorage.setItem(q,JSON.stringify(a));}catch(a){}}
return a;}
function G(q){var ai=q.t||function(a){return a;},H=q.id,G=q.key+".",u=PORTAL.cells,ap=PORTAL.canvas,W=null,aD=0,U=false;var B={more:false,borders:false,mass:null,text:"",code:"",sign:false,sure:"",brush:null,pen:{c:"grey",w:1,d:"solid"}},ac={},ao="";function I(){var e=q.sheet(),d=q.chosen(),h=JSON.stringify(d.sel);if(W&&W.s===e&&W.key===h)return W;W={s:e,key:h,ch:d,w:u.worn(e,d.box),t:u.totals(e,d.box),W:null,n:null,sm:{},fig:undefined};var i=++aD,a=W;var c=a.w.more(g),b=a.t.more(g),f=function(){a.W=a.w.now();if(b)a.n=a.t.sum();};f();if(!c||!b)(function d(){setTimeout(function(){if(i!==aD)return;var e=Date.now();while(!(c&&b)&&Date.now()-e<12){if(!c)c=a.w.more(g);else b=a.t.more(g);}
if(!(c&&b)){d();return;}f();q.paint();},0);})();return W;}
function J(a){return I().W[a];}
function _(b){var a=[];u.lines(q.sheet(),I().ch.sel,b).forEach(function(c){for(var b=c[0];b<=c[1];b++)a.push(b);});return a;}
function P(a){return[].concat(I().ch.sel).every(function(b){return b.by===a;});}
function V(i,h){var g=u.values(q.sheet())[i]||[],c=_("col"),e,f;for(var a=0;a<c.length;a++){var b=g.filter(function(b){return b.c===c[a];})[0]||null,d=!b?"":h?b.k:JSON.stringify(Object.assign({},b,{c:0}));if(a&&d!==f)return undefined;e=b;f=d;}return e;}
function aM(){var a=I();if(a.fig!==undefined)return a.fig;var h=u.rules,g=null,j=r,f=[].concat(a.ch.box),i=u.runs(a.s);for(var d=0;d<f.length;d++)for(var b=f[d].r0;b<=f[d].r1;b++)for(var c=f[d].c0;c<=f[d].c1;c++){if(i&&!i.has(b))break;if(!j--)return(a.fig=g);var e=u.shows(a.s,b,c);if(!/\d/.test(e))continue;if(h.tnum(e)||h.tfig({t:e,nf:u.cell(a.s,b,c).nf}))return(a.fig={t:e,nf:u.cell(a.s,b,c).nf});if(!g&&h.tdate(e))g={t:e,nf:u.cell(a.s,b,c).nf};}return(a.fig=g);}
function a2(){var a=aM(),b=a&&/\.(\d+)/.exec([].concat(aa(a.nf||{k:"typed"})).join(" "));return b?b[1].length-1:0;}
function aa(d,f){var b=I(),c=JSON.stringify(d)+(f?"b":"");if(b.sm[c]!==undefined)return b.sm[c];var e=aM()||{t:{date:"2026-12-15",dur:"26:30",text:"00123"}[d&&d.k]||"1234.5"},g=u.sheet({pc:1,rows:[[{t:e.t,nf:f?undefined:e.nf}]]}),a;a=u.tells(u.act(g,{k:"nf",box:{r0:0,c0:0},nf:d}),0,0,{});return(b.sm[c]=a.lr?a.lr.slice(0,2):a.t);}
function aL(a){return[].concat(aa(a?{k:"date",p:a}:{k:"date"})).map(function(a){return(q.lang||ai)(String(a));});}
function aO(a){return Array.isArray(a)?u.mixed(T()[a[0]]||T().strong,a[1]?"#000000":"#FFFFFF",a[2]):a;}
function aY(a,c,e){var d={},b;v.forEach(function(b){d[b]=a[2][b]===undefined?"":aO(a[2][b]);});b=[{k:"look",box:c,f:d},{k:"border",box:c,what:"back"}];if(a[3])b.push({k:"border",box:c,what:a[3].what,line:{c:a[3].c,w:a[3].w}});if(a[4]&&e)b.push({k:"nf",box:c,nf:a[4]});return b;}
function an(a){return v.every(function(c){var d=J("f."+c),b=a[2][c];return c==="b"?!!d===!!b:(d||"")===(b?aO(b):"");})&&(!a[3]||!!J("bd."+(a[3].what==="all"?"l":"t")));}
function aA(d){var c=q.colours(),e=u.sheet({pc:1,rows:[[{t:d[4]?"1234":"Abc"}]]}),a,b;aY(d,{r0:0,c0:0},true).forEach(function(a){e=u.act(e,a);});a=u.draws(e,0,0,{P:c.P,ground:c.ground,dark:c.dark,line:0,up:null,down:null,hand:true});b=f("span",{translate:"no",text:a.says.t});b.style.cssText="display:flex;align-items:center;justify-content:center;width:48px;height:24px;border-radius:"+(d[3]&&d[3].what==="t"?0:"var(--rd-6)")+";background:"+a.bg[0]+";color:"+a.K.ink+";font-family:var(--font);font-size:"+(a.f.pt?16:13)+"px;font-weight:"+(a.f.b?700:400)+(a.f.i?";font-style:italic":"");[["t","Top"],["r","Right"],["b","Bottom"],["l","Left"]].forEach(function(d){var c=a.line[d[0]];if(c)b.style["border"+d[1]]=Math.max(1,c.w)+"px solid "+c.c;});return b;}
function T(){return q.colours().P;}
function ae(a){return a&&a!=="none"?ap.ink(a,T())||"":"";}
function ag(d){var a=String(d||"").toUpperCase(),b=T(),c=j.filter(function(c){return c[0]===d||(/^#/.test(a)&&String(b[c[0]]||"").toUpperCase()===a);})[0];return c;}
function bi(d){var a=String(d||"").toUpperCase(),c=T(),b=String(c.brand||"").toUpperCase()===a?["brand"]:ag(a);return b?b[0]:a;}
function bf(){var a=T();return j.filter(function(b){return a[b[0]];}).map(function(b){return[a[b[0]],b[1]];});}
function ab(a,c,d,b,e){return{ctl:"colour",key:G+a,id:H+"-"+a.replace(/^f\./,"").replace(".","-"),label:c,when:e||null,theme:bf,def:function(){return{hex:b(),words:"None"};},show:function(){var a=d(),b=ae(a);return a===undefined?{hex:"",words:"They differ",mixed:true}:{hex:b,words:b?(ag(a)||[0,"Your colour"])[1]:"None"};}};}
function ad(){return q.colours().ground;}
function aK(){var b=ad(),a=T().dark;return ap.legible(a,{a:b})?a:"#FFFFFF";}
function M(a){if(a==="mergec")return M("merge");if(t[a]&&u.looks(q.sheet()))return u.why(q.sheet(),t[a]);var r=I(),b=r.s,c=r.ch,i=c.last,m=u.rows(b),k=u.cols(b),l=Array.isArray(c.sel),j=function(a){return u.lines(b,c.sel,a).reduce(function(b,a){return b+a[1]-a[0]+1;},0);},n=function(){return u.why(b,{k:"carry",from:c.box,to:[0,0]});};if(a==="del")return P("rows")?M("drow"):P("cols")?M("dcol"):M("drow")&&M("dcol")?d.all:"";if(a==="drow")return j("row")>=m?u.why(b,{k:"delete",what:"row",from:0,to:m-1}):"";if(a==="dcol")return j("col")>=k?u.why(b,{k:"delete",what:"col",from:0,to:k-1}):"";if(a==="hide")return P("rows")?M("hrow"):P("cols")?M("hcol"):M("hrow")&&M("hcol")?M("hcol"):"";if(a==="hrow"||a==="hcol")return u.why(b,aN(a));if(a==="show"){var o=u.values(b);return o.hr||o.hc?"":d.shown;}
if(a==="move")return l?n():["ml","mr","mu","md"].every(M)?M("ml"):"";if(a==="ml"||a==="mr"||a==="mu"||a==="md"){var e=a==="ml"||a==="mr",s=a==="ml"||a==="mu",f=e?i.c0:i.r0,h=e?i.c1:i.r1;if(l)return n();return s?(f===0?d.first:u.why(b,{k:"move",what:e?"col":"row",from:f,to:h,at:am(b,e,f,h,false)})):h>=(e?k:m)-1?d.last:u.why(b,{k:"move",what:e?"col":"row",from:f,to:h,at:am(b,e,f,h,true)});}
if(a==="plook")return q.held()?"":d.held;if(a==="copy"||a==="cut")return l?n():"";if(w[a])return u.summed(b,{box:c.box,head:q.head,free:!!(q.asIs&&q.asIs())},a).why||"";if(a==="evenc")return j("col")<2?d.cols:"";if(a==="evenr")return j("row")<2?d.rows:"";var p=u.merges(b).filter(function(a){return[].concat(c.box).some(function(b){return a[0]<=b.r1&&a[0]+a[2]>b.r0&&a[1]<=b.c1&&a[1]+a[3]>b.c0;});});if(a==="split")return p.length?"":d.one;if(a==="merge")return q.flat&&q.flat()?d.flat:[].concat(c.box).some(function(a){return(a.r1>a.r0||a.c1>a.c0)&&!p.some(function(b){return b[0]===a.r0&&b[1]===a.c0&&b[2]===a.r1-a.r0+1&&b[3]===a.c1-a.c0+1;});})?"":d.two;if(a==="tie"||a==="untie"){var g=a==="tie"?"t":"u";return P("rows")?M(g+"row"):P("cols")?M(g+"col"):M(g+"row")&&M(g+"col")?M(g+"row"):"";}
if(a==="trow"&&u.values(b).gb)return"";if(/^[tu](row|col)$/.test(a))return u.why(b,aE(a));if(a==="up"||a==="down"||a==="levels")return u.why(b,a7(a));if(a==="group")return u.values(b).gb?"":u.why(b,{k:"group",by:c.cur[1],head:q.head?1:0,apart:1});return"";}
function a7(a){return{k:"sort",by:[{c:I().ch.cur[1],down:a==="down"}],head:q.head?1:0,apart:1};}
function aC(b){var a=q.ties?u.ties(q.sheet()):null;return!!a&&(a.r.length>0||(!b&&a.c.length>0));}
function aE(a){return{k:a.charAt(0)==="t"?"tie":"untie",what:a.slice(1),box:I().ch.box};}
function aN(a){return{k:"hide",what:a.slice(1),box:I().ch.box,head:q.head?1:0};}
function L(b,c){var a=q.act(b,c);q.paint();return a;}
function aW(b,a){return L(u.lines(q.sheet(),I().ch.sel,b).reverse().map(a));}
function at(a,e,d){var b=a==="move"?(P("cols")?["ml","mr"]:P("rows")?["mu","md"]:["ml","mr","mu","md"]):a==="del"?["drow","dcol"]:a==="tie"?["trow","tcol"]:a==="untie"?["urow","ucol"]:a==="pasteas"?["pwords","plook","pturn"]:["hrow","hcol"];PORTAL.menu.open({by:e,at:d||undefined,id:H+"-ask",label:c[a][0],rows:b.map(aQ)});}
function ar(c){var b=c==="col"?1:0,a=I().ch.cur[b];return P(b?"rows":"cols")?[[a,a]]:u.lines(q.sheet(),I().ch.sel,c);}
function a$(a){var e=/row/.test(a)?"row":"col",b=i[a]?ar(e):s[a]?u.lines(q.sheet(),I().ch.sel,e):[],d=i[a]?b.reduce(function(b,a){return b+a[1]-a[0]+1;},0):0;if(d)return d>1?d.toLocaleString("en-US")+i[a]:c[a][0];return b.length>1||(b[0]&&b[0][0]<b[0][1])?s[a]:c[a][0];}
function aQ(a){var b=M(a);return{id:H.replace(/-s$/,"")+"-m-"+a,ic:c[a][1],t:a$(a),dim:!!b,title:b||null,fn:function(e,d,c){if(b)q.say(b);else Z(a,null,c);}};}
function Z(a,e,i){var o=M(a),j=I(),d=j.s,b=j.ch,c=b.last;if(o){q.say(o);return false;}
if(a==="levels"){q.sorts(e);return true;}
if(a==="mergec")return L([{k:"merge",box:b.box},{k:"look",box:b.box,f:{al:"center"}}]);if(a==="irow"||a==="icol")return L(ar(a.slice(1)).reverse().map(function(b){return{k:"insert",what:a.slice(1),at:b[0],n:b[1]-b[0]+1};}));if(a==="irowb"||a==="icolr")return L(ar(a==="irowb"?"row":"col").reverse().map(function(b){return{k:"insert",what:a==="irowb"?"row":"col",at:b[1]+1,n:b[1]-b[0]+1};}));if(a==="del"||a==="hide"){var n=P("rows")?"row":P("cols")?"col":"";if(n)return Z(a.charAt(0)+n);at(a,e,i);return true;}
if(a==="move"||a==="pasteas"){at(a,e,i);return true;}if(a==="pwords"||a==="plook"||a==="pturn"){a={pwords:"words",plook:"look",pturn:"turn"}[a];if(q.pasteAs)q.pasteAs(a);else a5(a);return true;}
if(a==="drow"||a==="dcol")return aW(a.slice(1),function(b){return{k:"delete",what:a.slice(1),from:b[0],to:b[1]};});if(a==="hrow"||a==="hcol")return L(aN(a));if(a==="show")return L({k:"show"});if(a==="ml"||a==="mr")return aS("col",c.c0,c.c1,am(d,true,c.c0,c.c1,a==="mr"));if(a==="mu"||a==="md")return aS("row",c.r0,c.r1,am(d,false,c.r0,c.r1,a==="md"));if(a==="fitw"){u.lines(d,b.sel,"col").forEach(function(a){q.fit(a[0],a[1]);});q.paint();return true;}if(a==="fith")return aW("row",function(a){return{k:"size",what:"row",from:a[0],to:a[1],v:0};});if(a==="evenc"||a==="evenr"){var h=a==="evenc"?"col":"row",l=u.lines(d,b.sel,h),f=0,m=0;l.forEach(function(b){for(var a=b[0];a<=b[1]&&f<r;a++){m+=q.inches(h,a);f++;}});return L(l.map(function(a){return{k:"size",what:h,from:a[0],to:a[1],v:Math.round(m/f*100)/100};}));}
if(a==="tie"||a==="untie"){var k=P("rows")?"row":P("cols")?"col":"";if(k)return Z(a.charAt(0)+k);at(a,e||(q.at&&q.at()),i);return true;}
if(a==="trow"&&u.values(d).gb)return aB("tie","The rows are grouped by a column. Press again to take that off and group these rows.",function(){return L([{k:"group",by:null},aE(a)]);});if(/^[tu](row|col)$/.test(a))return L(aE(a));if(a==="clear")return L({k:"edit",box:b.box,t:""});if(a==="merge"||a==="split")return L({k:a,box:b.box});if(a==="up"||a==="down"){q.sort(b.cur[1],a==="down");q.paint();return true;}
if(a==="copy"||a==="cut"||a==="paste"||a==="find"){q[a]();return true;}
if(a==="mass"){B.mass=B.mass?null:1;q.paint();return true;}
if(w[a]){var g=u.summed(d,{box:b.box,head:q.head,free:!!(q.asIs&&q.asIs())},a);if(!L(g.acts))return false;q.go(g.at[0],g.at[1]);return true;}
return false;}
function aB(a,c,b){if(B.sure===a+I().key){B.sure=null;return b();}B.sure=a+I().key;q.say(c);q.paint();return false;}
function am(e,d,a,c,b){return u.stepTo?u.stepTo(e,d?"col":"row",a,c,b):b?c+2:a-1;}
function aS(d,b,e,c){var a=q.move(d,b,e,c);q.paint();return a;}
function a5(d){var a=q.held(),f=d==="words",e=function(){q.say("Copy cells first.");},c=function(){var i=q.sheet(),c=I().ch.last,m=ap.LIMITS,b=Object.assign({},a.box),e=d==="turn",h=[m.rows-c.r0,m.cols-c.c0],n=b.r1-b.r0+1,o=b.c1-b.c0+1,f=Math.min(n,e?h[1]:h[0]),j=Math.min(o,e?h[0]:h[1]),l=c.r0+(e?j:f)-u.rows(i),k=c.c0+(e?f:j)-u.cols(i),g=[];b.r1=b.r0+f-1;b.c1=b.c0+j-1;if(l>0)g.push({k:"insert",what:"row",at:u.rows(i),n:l});if(k>0)g.push({k:"insert",what:"col",at:u.cols(i),n:k});g.push({k:"lay",of:a.s,from:b,to:l>0||k>0?[c.r0,c.c0]:c,only:e?undefined:d,turn:e?1:0});if(L(g)&&(f<n||j<o))q.say("A table holds up to 60 rows and 12 columns: what is beyond was left out.");};if(!a){if(f)q.paste();else e();return;}var b=typeof navigator==="undefined"?null:navigator.clipboard;if(b&&b.readText)b.readText().then(function(b){if(String(b).replace(/\r\n?/g,"\n").replace(/\n$/,"")===a.text)c();else if(f)q.paste();else e();},c);else c();}
function a8(){if(B.brush&&!B.brush.stay&&Date.now()-B.brush.t<600){B.brush.stay=1;q.say("Look copied: it stays in hand until Escape.");return;}
if(B.brush){aj();q.paint();return;}
var c=I(),a=u.cell(c.s,c.ch.cur[0],c.ch.cur[1]),b={};u.rules.CELL_F.forEach(function(c){b[c]=a.f&&a.f[c]!==undefined?a.f[c]:"";});if(a.f&&a.f.fw)delete b.b;else delete b.fw;B.brush={f:b,nf:a.nf||null,t:Date.now()};document.addEventListener("keydown",ax,true);q.ask(function(b){var a=B.brush;if(!a||!a.stay)aj();if(a){L([{k:"look",box:b,f:a.f},{k:"nf",box:b,nf:a.nf}]);if(!a.stay)q.say("The look is given.");}});q.say("Look copied: press a cell, or drag over cells, to give it.");q.paint();}
function aj(){if(B.brush){B.brush=null;document.removeEventListener("keydown",ax,true);q.ask(null);}}
function ax(a){if(a.key!=="Escape")return;a.preventDefault();a.stopPropagation();aj();q.paint();}
function bj(d){var b=q.sheet(),a=u.rows(b),c=[];if(q.head&&q.kind){L(d?u.totalled(b,q.kind):u.looks(b)?{k:"set",v:{total:0}}:{k:"delete",what:"row",from:a-1,to:a-1});return;}
if(d&&u.last(b)[0]===a-1)c.push({k:"insert",what:"row",at:a});c.push({k:"set",v:{total:d?1:0}});L(c);}
function K(a){var b,c;if(a.slice(0,3)==="is."){b=u.values(q.sheet());return a==="is.group"?!!b.gb:!!b[a.slice(3)];}
if(a==="st"){b=u.values(q.sheet());return u.asTable(q.sheet())?b.st||u.rules.TSTYLES[0][0]:"";}
if(a==="f.wrap")return J(a)==="on";if(/^f\.[bius]$/.test(a))return!!J(a);if(a==="f.an"||a==="f.dir"){b=J(a);return b===""?(a==="f.an"?"m":"h"):b;}
if(a==="f.font"){b=J(a);return b===undefined?"":b||aG();}
if(a==="nf.cur")return J(a)||"";if(a==="nf.k"){b=J(a);return b===""?"typed":b;}if(a==="nf.p")return J("nf.k")==="date"?J(a)||"d":J(a)||(J("nf.k")==="dur"&&J(a)===""?"m":J(a));if(a==="nf.th")return J(a)===0?"joined":"apart";if(h[a]&&a!=="cv.k"){b=a==="f.grad"?J("f.fill2"):J(a);return b===""?h[a]:b&&a==="f.grad"?"lin":b;}if(a==="f.ind")return J(a)||0;if(/^(f|nf)\./.test(a)){b=J(a);return b===""&&/\.(pt|lh|d)$/.test(a)?null:b;}
if(a==="bd")return B.borders;if(a.slice(0,4)==="pen.")return B.pen[a.slice(4)];if(a==="cv.k"){c=V("cv",true);return c===undefined?undefined:c?c.k:"";}
if(a==="cv.from"){c=V("cv");return!c?undefined:c.f!=null?"col":"type";}
if(a==="cv.g0"||a==="cv.g1"){c=V("cv");return c?PORTAL.goal.borders(c.g)[+a.slice(4)]:undefined;}
if(a.slice(0,3)==="cv."){c=V("cv");if(!c)return undefined;a=a.slice(3);b=c[a];return a==="low"?(b?1:0):a==="f"?(b==null?null:b+1):a==="col"?b||"brand":(a==="a"||a==="b")&&b!=null&&aU()?u.rules.hundred(b):b;}
if(a==="kd"){var e=aP(),d=e?_("col").map(e.of):[];return d.length&&d.every(function(a){return a===d[0];})?d[0]:undefined;}
if(a==="dv.v"){c=V("dv");return c&&c.v?c.v.join(", "):"";}if(a.slice(0,3)==="dv."){c=V("dv",true);return!!c&&c.k===a.slice(3);}
if(a==="w"||a==="hgt"){var f=I().ch.last,g=a==="w"?u.width(q.sheet(),f.c0):u.height(q.sheet(),f.r0);return g>0?g:null;}
return a==="text"?B.text:a==="code"?B.code:"";}
function aG(){return(((PORTAL.theme||{}).fonts||{}).reading||{}).family||"";}
function aU(){return u.percent(q.sheet(),I().ch.cur[1]);}
function S(b,a,m){m=m||{};var n,o=h[b]===a?a:"";if(o)a="";var d=I().ch.box,f=_("col"),e=!!m.live,c=null,k=/^(f\.(fill2?|c|hl)|cv\.col|pen\.c)$/.test(b);if(k){if(m.cancel){if(b==="pen.c"){if(U)B.pen.c=U;}else if(U)q.undo();U=false;q.paint();return;}
var s=!a||(b==="f.fill"||b==="f.hl"||b==="f.fill2"?String(a).toUpperCase()===String(ad()).toUpperCase():b==="f.c"&&String(a).toUpperCase()===String(aK()).toUpperCase());a=s?"":bi(a);}
if(b.slice(0,4)==="pen."){if(b==="pen.c"){a=a||"grey";U=e&&(U||B.pen.c);}B.pen[b.slice(4)]=a;if(!e)q.paint();return;}
if(b==="bd"){B.borders=!!a;q.paint();return;}if(b==="text"){B.text=String(a==null?"":a);q.paint();return;}if(b==="code"||b==="codes"){B.code=String(a==null?"":a).trim();q.paint();return;}if(b==="nf.k")B.code="";if(b==="is.total"){bj(a);return;}
var l=b==="is.group"&&a&&u.aparts(q.sheet(),{k:"group",by:I().ch.cur[1],head:q.head?1:0});if(l&&B.sure!=="apart"+I().key){aB("apart","Merged cells stand in the way. Press again to take them apart, each row with its word, and group.",String);return;}if(l)B.sure=null;if(b==="is.group")c=a?(q.head?[{k:"set",v:{head:1}}]:[]).concat([{k:"group",by:I().ch.cur[1],apart:l?1:0}]):{k:"group",by:null};else if(b.slice(0,3)==="is.")c={k:"set",v:X(b.slice(3),a?1:0)};else if(b==="st")c={k:"set",v:K("st")===a?{st:0,head:0}:{st:a,head:u.values(q.sheet()).head||q.head?1:0}};else if(b==="f.grad")c={k:"look",box:d,at:I().ch.cur,f:{fill2:a?J("f.fill2")||"white":""}};else if(/^f\.(al|an)$/.test(b))c={k:"look",box:d,f:X(b.slice(2),K(b)===a?"":a)};else if(b==="f.wrap")c={k:"look",box:d,f:{wrap:a?"on":""}};else if(b==="f.dir")c={k:"look",box:d,f:{dir:a==="h"?"":a}};else if(b==="f.font")c={k:"look",box:d,f:{font:a===aG()?"":a}};else if(/^f\.[bius]$/.test(b))c={k:"look",box:d,f:X(b.slice(2),a?1:0)};else if(b.slice(0,2)==="f.")c={k:"look",box:d,at:I().ch.cur,f:X(b.slice(2),a==null?"":a)};else if(b==="nf.th")c={k:"nf",box:d,nf:{th:a==="joined"?0:""}};else if(b==="nf.pre"||b==="nf.suf"){if(!e&&String(J(b)||"").trim()===a){q.paint();return;}c={k:"nf",box:d,nf:X(b.slice(3),a)};}
else if(b==="nf.k")c={k:"nf",box:d,nf:a==="typed"?null:{k:a}};else if(b==="nf.d"&&J("nf.k")==="")c={k:"nf",box:d,nf:{k:"num",d:a}};else if(b==="nf.cur"){a=String(a||"").trim().toUpperCase();if(e&&!/^[A-Z]{3}$/.test(a))return;c={k:"nf",box:d,nf:{cur:a}};}
else if(b.slice(0,3)==="nf.")c={k:"nf",box:d,nf:X(b.slice(3),a)};else if(b==="cv.k")c={k:"cv",cols:f,at:I().ch.cur,rule:!a||K("cv.k")===a?null:{k:a}};else if(b==="cv.from"){if((K("cv.from")==="col")===(a==="col")){q.paint();return;}c={k:"cv",cols:f,at:I().ch.cur,rule:a==="col"?{f:aw()[0],a:null}:{f:null}};}
else if(b==="cv.g0"||b==="cv.g1"){var j=PORTAL.goal.borders((V("cv")||{}).g);if(!(a>0)||(b==="cv.g0"?a<j[1]:a>j[0])){q.say("Green starts at or above amber.");q.paint();return;}j[b==="cv.g0"?0:1]=a;c={k:"cv",cols:f,at:I().ch.cur,rule:{g:j}};}
else if(b.slice(0,3)==="cv."){var i=b.slice(3),g=a;if(i==="f")g=a==null?null:Math.round(a)-1;else if((i==="a"||i==="b")&&aU())g=+(a/100).toPrecision(15);else if(i==="w"){g=String(a||"").replace(/\s+/g," ");if(!g.trim())return;}
c={k:"cv",cols:f,at:I().ch.cur,rule:X(i,g===""?null:g)};}else if(b==="dv.v"){if(e)return;c={k:"dv",cols:f,rule:{k:"list",v:String(a||"").split(",").map(function(a){return a.trim();})}};}
else if(b==="dv.tick"&&a&&q.head&&B.sure!==I().key&&(n=u.wordy(q.sheet(),f))){B.sure=I().key;q.say(n===1?"1 cell holds a word that is neither yes nor no: it keeps its word. Press again to put the tick on.":n.toLocaleString("en-US")+" cells hold words that are neither yes nor no: they keep their word. Press again to put the tick on.");q.paint();return;}
else if(b.slice(0,3)==="dv.")c={k:"dv",cols:f,head:q.head?1:0,rule:a?{k:b.slice(3)}:null};else if(b==="kd"){if(K("kd")===a){q.paint();return;}c={k:"kd",cols:f,kind:a};}
else if(b==="w"||b==="hgt")c=u.lines(q.sheet(),I().ch.sel,b==="w"?"col":"row").map(function(c){return{k:"size",what:b==="w"?"col":"row",from:c[0],to:c[1],v:a==null?0:a};});B.sure="";if(!c)return;var r=Array.isArray(c)?"":u.why(q.sheet(),c);if(r){if(!e){q.say(r);q.paint();}return;}
var p=q.act(c,e||k||/^(f\.(pt|lh|ind)|nf\.(d|pre|suf)|cv\.[abnwf]|w|hgt)$/.test(b)?{burst:b}:undefined);if(k)U=e&&(U||p);if(b==="dv.tick"&&p&&q.head)q.say("");if(!e)ah(b,o||a);if(!e||/^nf\.(pre|suf)$/.test(b))q.paint();}
function X(b,c){var a={};a[b]=c;return a;}
function as(a){ah("bd",a);L({k:"border",box:I().ch.box,what:a,line:{c:B.pen.c,w:B.pen.w,d:B.pen.d}});}
function av(b){var a=I();if(b==="all")return["t","r","b","l"].every(function(b){return!!a.W["bd."+b];});if(b==="none")return["t","r","b","l"].every(function(b){return a.W["bd."+b]===0;});if(b==="in")return false;if(b==="out")return["t","r","b","l"].every(av);if(Array.isArray(a.ch.sel))return false;a.e=a.e||{};if(a.e[b]!==undefined)return a.e[b];var c=Object.assign({},a.ch.last);if(b==="t")c.r1=c.r0;else if(b==="b")c.r0=c.r1;else if(b==="l")c.c1=c.c0;else c.c0=c.c1;var d=u.worn(a.s,c);return(a.e[b]=d.more(g)&&!!d.now()["bd."+b]);}
function ah(b,a){if(!o.test(b)||a==null||a===""||a===false||(a===0&&b!=="nf.d"))return;if(/^nf\.(p|cur|th|ng)$/.test(b)){var c=J("nf.k");if(!c)return;a=c+"/"+a;}
l([b,a===true?1:a]);}
var aF=null;function aV(){return aF||(aF=aX().reduce(function(a,b){return a.concat(b.rows);},[]));}
function a_(o){if(/^(bd none|nf\.k (own|typed)|nf\.th .*apart|f\.dir h)$/.test(o.join(" ")))return null;var c=o[0],n=o[1],f=/^nf\.(p|cur|th|ng)$/.test(c)&&String(n).split("/"),k=f&&f[0],a=f?f[1]:n,v=c==="cs"||c==="bd",p=v?H+"-"+c:G+c,d=null,b,r,u,i,t=null,g;if(f&&!(a&&m.some(function(a){return a[0]===k;})))return null;var s=function(b){return(b.opts||[]).filter(function(c){return String(c[0])===(b.kind==="many"?p:String(a));})[0];};b=aV().filter(function(a){return v?a.id===p:a.kind==="many"?!!s(a):a.key===(c==="nf.cur"?G+"sign":p)&&(c!=="nf.p"||(a.when.need[0][1][0]===k&&!!s(a)));})[0];if(!b)return null;if(b.ctl==="tiles"||b.ctl==="samples"){d=s(b);if(!d||(b.kind==="many"&&n!==1)||h[c]===a)return null;i=[[d[1]]];g=[b.label,d[3]||d[1]];}
else if(b.ctl==="colour"){if(!/^#[0-9A-F]{6}$/.test(a)&&a!=="brand"&&!j.some(function(b){return b[0]===a;}))return null;t=ae(a);i=[[z[c]]];g=[b.label,(ag(a)||[0,"Your colour"])[1]];}
else if(b.ctl==="num"){if(typeof a!=="number"||a<b.min||a>b.max)return null;i=[[b.label],[String(a),true]];g=[b.label,String(a)+(b.unit?" "+b.unit:"")];}
else if(b.ctl==="font"){if(typeof a!=="string"||/["\\;<>{}]/.test(a))return null;i=[[a,true]];g=[b.label,a];}
else{if(!/^[A-Z]{3}$/.test(a))return null;d=(PORTAL.SIGNS||{})[a];i=[[(d?String(d).trim()+" ":"")+a,true]];g=[b.label,a];}
r=function(){if(f)return J("nf.k")===k&&String(K(c))===a;if(c==="cs")return an(e.filter(function(b){return b[0]===a;})[0]);return c==="bd"?av(a):b.ctl==="colour"?J(c)===a:b.kind==="many"?!!K(c):K(c)===a;};u=function(){if(r()){q.say("The chosen cells wear it already.");return;}
if(f){L({k:"nf",box:I().ch.box,nf:Object.assign({k:k},X(c.slice(3),c==="nf.th"?0:a))});l(o);q.paint();}else if(c==="cs")az(a);else if(c==="bd")as(a);else S(c,b.ctl==="colour"?ae(a):b.kind==="many"?true:d?d[0]:a);};return{id:H+"-lt-"+(c+"-"+n).replace(/[^A-Za-z0-9]+/g,"-"),t:i,say:g,dot:t,on:r(),fn:u};}
function a0(){var d=[],a,c,b;if(q.allowed&&!q.allowed())return null;for(b=l(),a=0;a<b.length&&d.length<F;a++){c=a_(b[a]);if(c)d.push(c);}return d;}
function az(a){ah("cs",a);L(aY(e.filter(function(b){return b[0]===a;})[0],I().ch.box,J("nf.k")===""));}
function a9(d){var e=function(a){return"var("+a+")";},h=e("--acc"),g=e("--line-firm"),c=function(c,b,a){return["rect",{x:1,y:c,width:b,height:5,rx:1.2,fill:h,opacity:a}];},b=function(a){return["rect",{x:1,y:a,width:30,height:5,rx:1.2,fill:g}];},a;if(d==="none")a=[b(1),b(7.5),b(14)];else if(d==="scale")a=[c(1,30,.95),c(7.5,30,.55),c(14,30,.22)];else if(d==="bars")a=[b(1),c(1,27,.8),b(7.5),c(7.5,17,.8),b(14),c(14,9,.8)];else if(d==="icons")a=[["path",{d:"M6 6l4.5 8h-9z",fill:ae("ok")}],["path",{d:"M20 10l-8-4.5v9z",fill:e("--warn")}],["path",{d:"M26 14l-4.5-8h9z",fill:e("--bad")}]];else if(d==="goal")a=[["circle",{cx:6,cy:3.5,r:3,fill:ae("ok")}],["path",{d:"M6 6.6l3.4 3.4L6 13.4 2.6 10z",fill:e("--warn")}],["path",{d:"M6 13.5l3.4 6H2.6z",fill:e("--bad")}]].concat([1,7.5,14].map(function(a){return["rect",{x:13,y:a,width:18,height:5,rx:1.2,fill:g}];}));else if(d==="hi")a=[b(1),c(7.5,30,.8),b(14)];else if(d==="dup")a=[c(1,30,.7),b(7.5),c(14,30,.7)];else if(d==="top")a=[["rect",{x:3,y:9,width:5,height:10,rx:1.2,fill:g}],["rect",{x:10,y:1,width:5,height:18,rx:1.2,fill:h}],["rect",{x:17,y:12,width:5,height:7,rx:1.2,fill:g}],["rect",{x:24,y:6,width:5,height:13,rx:1.2,fill:g}]];else a=[["polyline",{points:"2,15 9,8 15,11 22,4 30,7",fill:"none",stroke:h,"stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"}],["circle",{cx:22,cy:4,r:2.2,fill:h}]];return function(){return f("span",{cls:"tc-pic"},[y(32,20,a)]);};}
function be(a){return function(){ao="";return(ac[a]=f("span",{cls:"tc-th"}));};}
function aZ(r){var d=q.colours(),n=u.values(q.sheet()),l={pc:1,rows:[],st:r,head:1},c=14,b=7,e={},m=[],a,f;for(a=0;a<5;a++)l.rows.push([{t:""},{t:""},{t:""},{t:""}]);k.slice(1).forEach(function(a){if(n[a[0]])l[a[0]]=1;});var h=function(b,c){var a=JSON.stringify(b);if(!e[a]){e[a]=Object.assign({d:""},b);m.push(a);}if(e[a].d.indexOf(c)<0)e[a].d+=c;},j=function(c,d,a,b){return"M"+c+" "+d+"h"+a+"v"+b+"h-"+a+"z";};var p=u.sheet(l),o={P:d.P,ground:d.ground,dark:d.dark},g=[],i=function(a,b){if(a)h({stroke:a.c,"stroke-width":Math.max(.7,Math.min(1.6,a.w)),"stroke-opacity":a.a,fill:"none"},b);};for(a=0;a<5;a++)for(f=0;f<4;f++)g.push([f*c,a*b,u.draws(p,a,f,Object.assign({line:a},o))]);h({fill:d.ground},j(0,0,4*c,5*b));g.forEach(function(a){if(a[2].bg[0]!==d.ground)h({fill:a[2].bg[0]},j(a[0],a[1],c,b));});g.forEach(function(a){h({fill:a[2].K.ink||d.P.dark,opacity:a[2].K.bold?.85:.4},j(a[0]+3,a[1]+2.8,a[0]?6:8,1.4));});g.forEach(function(f){var d=f[0],e=f[1],a=f[2].line;i(a.t,"M"+d+" "+e+"h"+c);i(a.b,"M"+d+" "+(e+b)+"h"+c);i(a.l,"M"+d+" "+e+"v"+b);i(a.r,"M"+(d+c)+" "+e+"v"+b);});return y(4*c,5*b,m.map(function(a){return["path",e[a]];}));}
function bg(){var a=q.colours(),c=u.values(q.sheet()),b=JSON.stringify([a.P,a.ground,k.map(function(a){return a[0]!=="head"&&!!c[a[0]];})]);if(b===ao)return;ao=b;Object.keys(ac).forEach(function(a){ac[a].textContent="";ac[a].appendChild(aZ(a));});}
var aq={},aJ="";function aI(){var a=q.colours(),b=JSON.stringify([a.P,a.ground,a.dark]);e.forEach(function(c){var a=aq[c[0]];if(!a||(b===aJ&&a.firstChild))return;a.textContent="";a.appendChild(aA(c));});aJ=b;}
function bh(a){var b=E[a]||c[a][0];if(i[a]){b=function(){return a$(a);};b.plain=c[a][0];}return[a,b,c[a][1]];}
function Y(b,c,d,a){return{ctl:"tiles",id:H+"-"+b,label:c,kind:"acts",half:a,opts:d.map(bh),act:function(c,b,a){Z(b,a);},off:function(b,a){return M(a);}};}
function Q(c,b,d,e,f,a){return{ctl:"tiles",kind:"one",key:G+c,id:H+"-"+b,label:d,opts:e,when:f||null,half:a};}
function af(b,c,d,a){return{ctl:"tiles",kind:"many",id:H+"-"+b,label:c,opts:d.map(function(a){return[G+a[0]].concat(a.slice(1));}),half:a};}
function N(b,a){a.find=b;return a;}
function $(b){var a=[].slice.call(arguments,1);return O(function(){var c=K(b);return a.indexOf(c)>=0;},[[G+b,a]]);}
function O(a,b,c){a.need=b||null;a.open=c||null;return a;}
function R(a){return $("cv.k",a);}
function aP(){var a=I();return!q.kinds?null:a.kinds||(a.kinds=q.kinds());}
function a3(){var a=I(),b=_("col");return a.fgs!==undefined?a.fgs:(a.fgs=b.length>0&&b.every(function(b){return u.figd(a.s,b);}));}
function a4(){return N("total sum average added up averaged",{ctl:"tiles",kind:"one",key:G+"kd",id:H+"-kd",label:"What it is",opts:PORTAL.sources.KINDS.filter(function(a){return a[0]==="sum"||a[0]==="avg";}),when:O(a3),off:function(){var b=aP(),a=_("col").map(b.why).filter(Boolean);return a[0]||"";}});}
function aw(){var b=I(),c=[];if(b.gcols)return b.gcols;var d=_("col");for(var a=0;a<u.cols(b.s);a++)if(d.indexOf(a)<0&&u.figd(b.s,a))c.push(a);return(b.gcols=c);}
function aT(b){var a=q.sheet(),c=(q.head||u.values(a).head)&&b<u.cols(a)?String(u.shows(a,0,b)).trim():"";return c||"Column "+PORTAL.formula.colAZ(b);}
function bc(){var a=PORTAL.SIGNS||{},b=K("nf.cur"),c=J("nf.k")==="short"?"No sign":"The app\u2019s own";return[{id:H+"-cur-own",t:c,s:J("nf.k")==="short"?null:String(PORTAL.sign()).trim(),key:true,on:b==="",fn:function(){B.sign=false;S("nf.cur","");}},null].concat(Object.keys(a).map(function(c){return{id:H+"-cur-"+c,t:String(a[c]).trim(),own:true,s:c,key:true,on:b===c,fn:function(){B.sign=false;S("nf.cur",c);}};}),[null,{id:H+"-cur-any",t:"Another\u2026",fn:function(){B.sign=true;q.paint();var a=document.getElementById(H+"-ncur");if(a)a.focus();}}]);}
function ak(){return u.looks(q.sheet())&&[].concat(q.chosen().sel).some(function(a){return a.by==="rows"&&Math.max(a.a[0],a.b[0])>0;})?u.why(q.sheet(),{k:"look",rows:1}):"";}
function a1(a){a.forEach(function(a){if(["-look","-number","-cst","-value"].indexOf(a.id.slice(H.length))>=0)a.rows.forEach(function(b){var a=b.off;b.off=function(c,b){return ak()||(a?a(c,b):"");};});});return a;}
function bd(){var a=I();if(a.spark===undefined)a.spark=_("col").every(function(b){return u.sparks(a.s,b)<2;})?"A small chart needs two columns of figures beside it.":"";return K("cv.k")==="spark"?"":a.spark;}
function aX(){var d=function(){return!q.allowed||q.allowed();},j=$,i=[G+"cv.k",["hi"]],l="color:"+"var(--bad)",o=O(function(){return!/^(date|text|frac|dur)$/.test(J("nf.k"));},[[G+"nf.k",["num","cur","pct"]]]),n=O(function(){var a=J("nf.k");return!!a&&!/^(date|text|acc)$/.test(a);},[[G+"nf.k",["num","cur","pct"]]]);var c=O(function(){return B.more;},null,function(){B.more=true;}),g=O(function(){return B.borders;},null,function(){B.borders=true;}),r=function(a){return function(){return B.pen[a];};},h=O(function(){return J("nf.k")==="own"||!!B.code;},[[G+"nf.k",["own"]]]);return a1([{id:H+"-look",title:"Look",form:"top",icon:a.look,when:d,fold:true,open:true,summary:function(){return"";},rows:[af("flags","Style",[["f.b","Bold",a.b],["f.i","Italic",a.i],["f.u","Underline",a.u],["f.s","Strike",a.s,"Strikethrough"]]),N("centre middle",Q("f.al","al","Align",[["left","Left\u2060",a.left],["center","Centre",a.center],["right","Right",a.right]])),Q("f.an","an","Up and down",[["t","Top",a.t],["m","Middle",a.m],["b","Bottom",a.bo]]),N("typeface",{ctl:"font",key:G+"f.font",id:H+"-font",label:"Font",half:true,list:q.fonts.list,stack:q.fonts.stack}),{ctl:"num",key:G+"f.pt",id:H+"-pt",label:"Size",half:true,unit:"pt",min:6,max:96,step:1,dec:1,place:"Auto",start:11,none:true,under:function(){return J("f.pt")===undefined?"They differ":"";}},N("frame edge line",af("wrap","Wrap and borders",[["f.wrap","Wrap",a.wrap],["bd","Borders",a.ball]],true)),{ctl:"num",key:G+"f.ind",id:H+"-ind",label:"Indent",half:true,min:0,max:4,step:1,dec:0},N("frame edge",{ctl:"tiles",id:H+"-bd",label:"Borders",kind:"acts",when:g,opts:[["all","All",a.ball],["out","Outside",a.bout],["in","Inside",a.bin],["none","None",a.bnone],["t","Above",a.bt],["b","Under",a.bb],["l","Left edge",a.bl],["r","Right edge",a.br]],act:function(b,a){as(a);},on:function(b,a){return av(a);}}),Q("pen.d","pen-d","Line style",[["solid","Solid",a.solid],["dash","Dashed",a.dash],["dot","Dotted",a.dot]],g),ab("pen.c","Line colour",r("c"),function(){return T().grey;},g),{ctl:"num",key:G+"pen.w",id:H+"-pen-w",label:"Line width",half:true,unit:"pt",min:.25,max:6,step:.25,dec:2,when:g},N("background shade",ab("f.fill","Fill colour",function(){return J("f.fill");},ad)),N("text font colour",ab("f.c","Colour of the words",function(){return J("f.c");},aK)),N("marker",ab("f.hl","Highlight",function(){return J("f.hl");},ad)),N("format painter",{ctl:"tiles",id:H+"-lk",label:"The look",kind:"acts",opts:[["copy","Copy look",a.brush],["clear","Clear look",a.back],["more","More",a.more]],on:function(b,a){return a==="copy"?!!B.brush:a==="more"?B.more:null;},act:function(b,a){if(a==="copy")a8();else if(a==="clear")L({k:"clear",box:I().ch.box,what:"look"});else{B.more=!B.more;q.paint();}}}),Q("f.fw","fw","Weight",[[300,"Light text","Light\u2060"],[400,"Regular text","Regular"],[500,"Medium text","Medium"],[600,"Semibold text","Semi-bold"],[700,"Bold text","Bold"]].map(function(a){return[a[0],a[2],b("Aa","font-weight:"+a[0]),a[1]];}),c),Q("f.case","case","Case",[["typed","As typed",b("ab")],["title","Each word",b("Aa"),"Each word capitalised"],["upper","Capitals\u2060",b("AA")]],c),Q("f.dir","dir","Direction",[["h","Across",a.h],["u45","Slant up",a.u45,"At an angle, upward"],["d45","Slant down",a.d45,"At an angle, downward"],["v270","Upward",a.v270],["v90","Downward",a.v90]],c),Q("f.list","list","Bullets",[["none","No list",a.none],["bullet","Bullets",a.bullet],["number","Numbers",a.number]],c),Q("f.grad","grad","Gradient",[["none","Solid",a.plain],["lin","Linear",a.lin]],c,true),{ctl:"num",key:G+"f.lh",id:H+"-lh",label:"Line height",half:true,unit:"\u00d7",min:.7,max:3,step:.05,dec:2,place:"Auto",start:1.2,none:true,when:c},ab("f.fill2","Second colour",function(){return J("f.fill2");},ad,O(function(){return B.more&&!!J("f.fill2");},[[G+"f.grad",["lin"]]],c.open))]},{id:H+"-number",title:"Number",form:"top",icon:a.num,when:d,fold:true,open:true,summary:function(){var b=K("nf.k"),a=m.filter(function(a){return a[0]===b;})[0];return a?a[1]:"";},rows:[N("currency euro dollar percent",{ctl:"samples",key:G+"nf.k",id:H+"-nf",label:"Format",opts:m,sample:function(b,a){return a==="date"?aL():aa(a==="typed"?null:a==="own"?{k:a,pre:J("nf.pre")||"",suf:J("nf.suf")||""}:{k:a});}}),{ctl:"samples",key:G+"nf.p",id:H+"-nfr",label:"Fraction as",when:j("nf.k","frac"),opts:D,sample:function(b,a){return J("nf.k")==="frac"?aa({k:"frac",p:a}):"";}},{ctl:"samples",key:G+"nf.p",id:H+"-ndu",label:"Duration as",when:j("nf.k","dur"),opts:C,sample:function(b,a){return J("nf.k")==="dur"?aa({k:"dur",p:a}):"";}},{ctl:"samples",key:G+"nf.p",id:H+"-np",label:"Date as",when:j("nf.k","date"),opts:A,sample:function(b,a){return J("nf.k")==="date"?aL(a):"";}},N("#,##0.00 custom",{ctl:"text",key:G+"code",id:H+"-code",label:"By a code",max:120,place:"#,##0.00",when:h,line:function(){var a=au();return!B.code?"":a.lost?ai("No form here has this part:")+" "+a.lost:ai("It shows:")+" "+[].concat(aa(a.nf,true)).join(" ");},enter:aH}),{ctl:"button",key:G+"codego",id:H+"-codego",label:"",words:function(){return"Write it so";},when:O(function(){return h()&&!!B.code;},null,function(){}),off:function(){return!!au().lost;},act:aH},{ctl:"samples",key:G+"codes",id:H+"-codes",label:"Ready codes",opts:p,when:h,on:function(b,a){return B.code===a;},sample:function(b,a){return h()?aa(PORTAL.canvas.nfCode(a),true):"";}},{ctl:"text",key:G+"nf.pre",id:H+"-npre",label:"Words before",half:true,max:20,place:"Q",when:$("nf.k","own")},{ctl:"text",key:G+"nf.suf",id:H+"-nsuf",label:"Words after",half:true,max:20,place:"kg",line:"A space typed here shows.",when:$("nf.k","own")},N("round places",{ctl:"num",key:G+"nf.d",id:H+"-nd",label:"Decimals",half:true,min:0,max:6,step:1,dec:0,place:"Auto",start:2,fewer:a2,none:true,when:o,under:function(){return J("nf.d")===undefined?"They differ":"";}}),Q("nf.th","nth","Thousands",[["apart","Apart",b("1,234")],["joined","Together",b("1234")]],$("nf.k","num","cur","acc","own"),true),N("currency euro dollar pound",{ctl:"button",key:G+"sign",id:H+"-cur",label:"Money\u2019s sign",half:true,when:$("nf.k","cur","short","acc"),words:function(){var a=K("nf.cur"),b=(PORTAL.SIGNS||{})[a];return a?(b?String(b).trim()+" ":"")+a:J("nf.k")==="short"?"No sign":"The app\u2019s own";},act:function(b,a){PORTAL.menu.open({by:a,id:H+"-cur-list",label:"Money\u2019s sign",rows:bc(),side:"end"});}}),{ctl:"text",key:G+"nf.cur",id:H+"-ncur",label:"Three letters",half:true,max:3,place:"USD",when:O(function(){var a=K("nf.cur");return $("nf.k","cur","short","acc")()&&(B.sign||(!!a&&!(PORTAL.SIGNS||{})[a]));},[[G+"nf.k",["cur","short","acc"]]],function(){B.sign=true;})},N("negative",Q("nf.ng","ng","Below zero",[["m","Minus",b("\u221212")],["r","In red",b("\u221212",l)],["b","Brackets\u2060",b("(12)")],["rb","Red brackets",b("(12)",l)]],n))]},{id:H+"-cst",title:"Cell style",form:"top",icon:a.cst,when:d,fold:true,summary:function(){var a=e.filter(an)[0];return a?a[1]:"";},rows:[{ctl:"tiles",id:H+"-cs",label:"Choose a style",kind:"acts",opts:e.map(function(a){return[a[0],a[1],function(){return(aq[a[0]]=f("span",{cls:"tc-th"}));}];}),on:function(b,a){aI();return an(e.filter(function(b){return b[0]===a;})[0]);},act:function(b,a){az(a);}}]},{id:H+"-value",title:"Colour by value",form:"top",icon:a.drop,when:d,fold:true,summary:function(){var b=K("cv.k"),a=b&&x.filter(function(a){return a[0]===b;})[0];return a?a[1]:"";},rows:[N("conditional heat map",{ctl:"tiles",key:G+"cv.k",id:H+"-cv",label:"Colour the figures by",kind:"one",opts:x.map(function(a){return[a[0],a[1],a9(a[0])];}),on:function(b,a){return K("cv.k")===(a==="none"?"":a);},off:function(b,a){return a==="spark"?bd():"";}}),Q("cv.op","cvop","Where it is",[["gt","Above",b(">")],["lt","Below",b("<")],["bt","Between",b("\u2194")],["has","Holds",b("Abc"),"Holds the words"]],R("hi")),{ctl:"num",key:G+"cv.a",id:H+"-cva",label:"Figure",big:"typed",half:true,step:1,dec:4,min:-1e15,max:1e15,when:O(function(){return R("hi")()&&K("cv.op")!=="has";},[i,[G+"cv.op",["gt","lt","bt"]]])},{ctl:"num",key:G+"cv.b",id:H+"-cvb",label:"And",big:"typed",half:true,step:1,dec:4,min:-1e15,max:1e15,when:O(function(){return R("hi")()&&K("cv.op")==="bt";},[i,[G+"cv.op",["bt"]]])},{ctl:"text",key:G+"cv.w",id:H+"-cvw",label:"Words",max:60,place:"The words it holds",when:O(function(){return R("hi")()&&K("cv.op")==="has";},[i,[G+"cv.op",["has"]]])},Q("cv.s","cvs","Shown as",[["arrows","Arrows",b("\u2191\u2193")],["dots","Dots",b("\u25cf")]],R("icons")),Q("cv.s","cvsp","Shown as",[["line","Line",["M3 17l5-6 4 3 5-7 4 4"],"A small line"],["bar","Bars",["M5 20v-6","M10 20V9","M15 20v-4","M20 20V4"],"Small bars"]],R("spark"),true),{ctl:"num",key:G+"cv.f",id:H+"-cvf",label:"From column",half:true,min:1,max:9999,step:1,dec:0,place:"Auto",none:true,when:R("spark")},Q("cv.low","cvlow","Which",[[0,"Largest",b("\u2191")],[1,"Smallest",b("\u2193")]],R("top"),true),{ctl:"num",key:G+"cv.n",id:H+"-cvn",label:"How many",half:true,min:1,max:9999,step:1,dec:0,when:R("top")},{ctl:"tiles",kind:"one",key:G+"cv.from",id:H+"-cvfrom",label:"The goal",half:true,opts:[["type","Type it",["M4 20l1-4L16 5l3 3L8 19z"]],["col","A column",["M5 4h14v16H5z","M12 4v16"]]],when:R("goal"),off:function(b,a){return a==="col"&&!aw().length?"There is no other column of figures.":"";}},Q("cv.low","cvbetter","Better",[[0,"Higher",b("\u2191")],[1,"Lower",b("\u2193")]],R("goal"),true),{ctl:"num",key:G+"cv.a",id:H+"-cvgoal",label:"Goal",big:true,place:"Type a goal",step:1,dec:4,min:-1e15,max:1e15,when:O(function(){return R("goal")()&&K("cv.from")==="type";},[[G+"cv.k",["goal"]],[G+"cv.from",["type"]]])},{ctl:"button",key:G+"cv.gc",id:H+"-cvgc",label:"Column",when:O(function(){return R("goal")()&&K("cv.from")==="col";},[[G+"cv.k",["goal"]],[G+"cv.from",["col"]]]),words:function(){var a=V("cv");return a&&a.f!=null?aT(a.f):"";},act:function(c,b){var a=V("cv");PORTAL.menu.open({by:b,id:H+"-gcs",label:"Column",rows:aw().map(function(b){return{id:H+"-gc-"+b,t:aT(b),own:true,on:!!a&&a.f===b,fn:function(){S("cv.f",b+1);}};})});}},{ctl:"num",key:G+"cv.g0",id:H+"-cvg0",label:"Green from, in %",late:true,min:1,max:1000,step:1,dec:1,when:R("goal")},{ctl:"num",key:G+"cv.g1",id:H+"-cvg1",label:"Amber from, in %",late:true,min:1,max:1000,step:1,dec:1,when:R("goal")},ab("cv.col","Its colour",function(){return K("cv.col");},function(){return T().brand;},O(function(){return!!K("cv.k")&&K("cv.k")!=="icons"&&K("cv.k")!=="goal";},[[G+"cv.k",["scale","bars","hi","top"]]]))]},{id:H+"-style",title:"Table style",form:"top",icon:a.head,when:d,fold:true,summary:function(){var b=K("st"),a=u.rules.TSTYLES.filter(function(a){return a[0]===b;})[0];return a?a[1]:"";},rows:[N("banded theme",{ctl:"tiles",key:G+"st",id:H+"-st",label:"Choose a style",kind:"acts",opts:u.rules.TSTYLES.map(function(a){return[a[0],a[1],be(a[0])];}),on:function(b,a){bg();return K("st")===a;},act:function(b,a){S("st",a);}}),af("is","Parts of the table",k.map(function(a){return["is."+a[0],a[1],a[2]];}))]},{id:H+"-lines",title:"Rows and columns",form:"top",icon:a.grid,fold:true,summary:function(){var a=u.values(q.sheet()),b=(a.hr||[]).length+(a.hc||[]).length;return b?b.toLocaleString("en-US")+" hidden":"";},rows:[N("add new",Y("in","Insert",["irow","irowb","icol","icolr"])),N("remove",Y("do","Move and hide",["del","move","hide","show"])),Y("fit","Fit",["fitw","fith","evenc","evenr"]),{ctl:"num",key:G+"w",id:H+"-w",label:"Column width",half:true,unit:"in",min:.4,max:6,step:.1,dec:2,place:"Auto",none:true},{ctl:"num",key:G+"hgt",id:H+"-h",label:"Row height",half:true,unit:"in",min:.25,max:6,step:.05,dec:2,place:"Auto",none:true},N("pin lock",af("fz","Freeze",[["is.fzr","Headings",a.fzr],["is.fzc","First column",a.fzc]])),!q.ties?null:{ctl:"tiles",id:H+"-tie",label:"Group",kind:"acts",opts:[["tie","Chosen lines",a.tie],["untie","Ungroup",a.untie]],off:function(b,a){return M(a);},act:function(c,b,a){Z(b,a);}},{ctl:"tiles",id:H+"-grp",label:q.ties?"Every group":"Group",kind:"acts",opts:[["on","By column",a.group],["open","Open all",a.open],["shut","Shut all",a.shut]],on:function(b,a){return a==="on"?K("is.group"):null;},off:function(b,a){return a==="on"?(aC("r")?"":M("group")):K("is.group")||aC()?"":q.ties?"Group rows or columns first.":"Group the rows by a column first.";},act:function(b,a){if(a==="on"&&aC("r"))aB("by","Rows are grouped by hand. Press again to take those groups off and group by the column.",function(){return L([{k:"untie",what:"row",all:1},{k:"set",v:{head:1}},{k:"group",by:I().ch.cur[1]}]);});else if(a==="on")S("is.group",!K("is.group"));else L(K("is.group")?{k:"group",shut:a==="shut"?"all":null}:{k:"fold",shut:a==="shut"?1:0});}}].filter(Boolean)},{id:H+"-cells",title:"Cells",form:"top",icon:a.copy,fold:true,summary:false,rows:[Y("cl","Copy and paste",["copy","cut","paste","pasteas","clear"]),N("search replace",Y("cf","Find and fill",["find","mass"],true)),N("join",Y("mg","Merge",["merge","split"],true)),{ctl:"text",key:G+"text",id:H+"-mass",label:"Set all to",max:400,place:"Words, a figure or a formula",when:O(function(){return!!B.mass;},null,function(){B.mass=1;}),enter:aR},{ctl:"button",key:G+"massgo",id:H+"-massgo",label:"",words:function(){return I().n&&I().n.cells===1?"Set the cell":"Set the cells";},when:function(){return!!B.mass;},off:function(){return!B.text;},act:aR},N(q.sorts?"order levels":"order",Y("sort","Sort",q.sorts?["up","down","levels"]:["up","down"],!q.sorts)),N("checkbox drop-down",Object.assign(af("dv","In cells",[["dv.list","A list",a.list],["dv.tick","A tick",a.tick]],true),{off:function(){return u.looks(q.sheet())&&u.why(q.sheet(),{k:"dv"});}})),{ctl:"text",key:G+"dv.v",id:H+"-dvv",label:"Its values",max:600,place:"Values, with commas between them",when:O(function(){return K("dv.list");},[[G+"dv.list",[true]]])}].filter(Boolean)}]);}
function au(){var a=PORTAL.canvas.nfCode(B.code,true);return!a?{lost:B.code}:a.lost?a:{nf:a};}
function aH(){var a=B.code?au():{lost:1};if(a.lost){if(B.code)q.say(ai("No form here has this part:")+" "+a.lost);return;}if(L([{k:"nf",box:I().ch.box,nf:null},{k:"nf",box:I().ch.box,nf:a.nf}]))ah("nf.k",a.nf.k);B.code="";q.paint();}
function aR(){if(B.text)L({k:"edit",box:I().ch.box,t:B.text});}
function ay(){var i=function(b,name,a){a=a.filter(function(a){return c[a];});return{id:b,name:name,at:H+"-cells",opts:a.map(function(a){return[a,c[a][0],c[a][1]];}),off:M,go:function(b,a){Z(b,a);}};},d=/Mac|iP(hone|ad|od)/.test(navigator.platform||"")?"\u2318":"Ctrl+",g=d==="Ctrl+"?"Ctrl+Shift+":"\u21e7\u2318",h=function(a){return b("A","font-size:"+a+"px");};var j=function(b){if(!o.test(b))return undefined;var c=l().filter(function(a){return a[0]===b;})[0],a=c?c[1]:null;if(a!=null&&/^nf\.(p|cur|th|ng)$/.test(b))a=String(a).split("/")[1];return a!=null&&/^f\.(fill|c|hl)$/.test(b)?(ag(a)||[0,a])[1]:a;};return{key:G,last:j,groups:[i("mergec","Merge",["mergec","merge","split"]),i("sum","Sum",["sum","avg","count","max","min"])].filter(function(a){return a.opts.length;}),skip:["lk:more","merge","split",G+"bd",G+"text",G+"massgo",G+"nf.cur",G+"code",G+"codego"].concat(p.map(function(a){return G+"codes:"+a[0];})),to:{mass:function(){B.mass=1;return H+"-mass";}},signs:{"nf.k:typed":"1a","nf.k:num":"1,2","nf.k:cur":String(PORTAL.sign()).trim(),"nf.k:acc":["M5 4h14v16H5z","M8 9h.01","M12 9h4","M8 13h.01","M12 13h4","M8 16.5h8"],"nf.k:pct":"%","nf.k:short":"K","nf.k:date":["M4 6h16v14H4z","M4 10h16","M8 3.5v4","M16 3.5v4"],"nf.k:text":"T","nf.k:sci":"E+","nf.k:frac":"\u00bd","nf.k:dur":["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z","M12 8v4.5l3 2"],"nf.k:own":"#","nf.p:2":"/2","nf.p:4":"/4","nf.p:8":"/8","nf.p:10":"/10","nf.p:99":"/99","nf.p:m":"h:m","nf.p:s":"m:s","nf.p:d":"D","nf.p:w":"W","nf.p:l":"MMM","nf.p:n":"1/2","nf.p:m:np":"M","nf.p:q":"Q1","nf.p:t":["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z","M12 8v4.5l3 2"],"nf.p:s:np":":s","nf.p:dt":"D:h","nf.pre":"Q1","nf.suf":"1kg",sign:"\u00a4","nf.th:apart":"1,0","nf.th:joined":"10","nf.ng:b":"(1)","nf.ng:rb":b("(1)","color:"+"var(--bad)"),"cv.w":"abc","dv.v":"a,b","cv.op:has":"abc","f.ind":["M4 6h16","M11 12h9","M11 18h9","M4 10l3 3-3 3"],"pen.w":["M4 7h16","M4 12h16","M4 12.8h16","M4 17h16","M4 17.8h16","M4 18.6h16"],"f.lh":["M11 6h9","M11 12h9","M11 18h9","M6 5v14","M4 7l2-2 2 2","M4 17l2 2 2-2"],w:a.fitw,hgt:a.fith,"cv.a":"x","cv.b":"y","cv.f":"c","cv.n":"n","cv.a:cvgoal":["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z","M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z"],"cv.gc":["M5 4h14v16H5z","M12 4v16"],"cv.g0":["M5 12.5l4.5 4.5L19 7.5"],"cv.g1":["M12 4l8 8-8 8-8-8z"],"mergec:mergec":["M4 5h16v14H4z","M8 9.8h8","M9.8 14.2h4.4"],"sum:avg":["M4 12h16","M8 6v3","M16 15v3"],"sum:count":a.num,"sum:max":["M12 20V7","M7 12l5-5 5 5","M5 4h14"],"sum:min":["M12 4v13","M7 12l5 5 5-5","M5 20h14"]},pics:{st:function(a){return f("span",{cls:"tc-pic"},[aZ(a)]);},cs:function(a){return f("span",{cls:"tc-chip"},[aA(e.filter(function(b){return b[0]===a;})[0])]);}},worn:function(){var a=q.colours(),b=u.values(q.sheet());return JSON.stringify([a.P,a.ground,a.dark,k.map(function(a){return!!b[a[0]];})]);},first:{"f.al":"center","f.an":"m","cv.k":"scale","f.list":"bullet","f.grad":"lin"},inks:{"f.c":"A","f.hl":"ab"},drop:a.drop,pairs:{"f.pt":[["Smaller words",h(12)],["Larger words",h(17)]],"nf.d":[["One decimal fewer",".0"],["One decimal more",".00"]]},named:/^(is\.fz|grp:|tie:)/,keys:{copy:d+"C",cut:d+"X",paste:d+"V",find:d+"F","sum:sum":"Alt+=","f.b":d+"B","f.i":d+"I","f.u":d+"U","f.s":d+"5","nf.k:num":g+"1","nf.k:date":g+"3","nf.k:cur":g+"4","nf.k:pct":g+"5","nf.k:sci":g+"6","bd:out":g+"7","bd:none":g+"\u2212"},unfolded:function(c){var b=B.more,a=B.borders;B.more=B.borders=true;try{return c();}finally{B.more=b;B.borders=a;}}};}
function a6(b){b=b||{};var w=H.replace(/-s$/,"")+"-m-",g=P("all")?"all":P("rows")?"rows":P("cols")?"cols":"cells",l=ay().keys,p=!q.allowed||q.allowed(),n=I().ch.cur[1],z=!M("show");var h=function(a){var b=aQ(a);if(l[a]||l[a+":"+a]){b.s=l[a]||l[a+":"+a];b.key=true;}return b;},t=function(a){return a.filter(function(a){return!M(a);}).map(h);};var i=function(a,e,c,d){return{id:w+a,ic:c,t:e,rows:d,sub:{id:w+a+"-in",cls:b.cls||null}};},k=function(c,e,b,a,d){return Object.assign({id:w+c,ic:b,t:e,fn:a},d);};var o=function(a){return aV().filter(function(b){return b.id===H+"-"+a;})[0];};var r=function(b,c){var a=o(b);return a.opts.filter(function(a){return!c||c.indexOf(s(a[0]))>=0;}).map(function(d){var c=d[0],f=a.kind==="many"?!!K(s(c)):a.on?a.on(null,c):a.key?K(a.key.slice(G.length))===c:null,g=(/\./.test(s(c))&&l[s(c)])||l[(a.key||"").slice(G.length)+":"+c]||l[b+":"+c],e=typeof d[2]==="function"?d[2]():d[2];if(e&&e.nodeType)e.classList.add("mn-i");return m(k(b+"-"+s(c).replace(/^(f|dv|is)\./,""),d[3]||d[1],e,function(){if(a.kind==="many")S(s(c),!f);else if(a.act)a.act(null,c);else S(a.key.slice(G.length),c);},Object.assign({s:g,key:true},f==null?{}:a.kind==="one"||a.ctl==="samples"?{one:!!f}:{tick:!!f})),B(a,c));});};function B(b,c){var a=b.off?b.off(null,c):"";return typeof a==="string"?a:"";}
function m(b,a){return!a?b:Object.assign(b,{dim:true,title:a,fn:function(){q.say(a);}});}
function s(a){return String(a).indexOf(G)===0?a.slice(G.length):String(a);}
var y=function(e){var a=o(e),b=a.key.slice(G.length),c=J(b),h=B(a),g=c?(ag(c)||[""])[0]:"",d=function(b){var a=f("span",{cls:"mn-dot"+(b?"":" mn-no")});if(b)a.style.setProperty("--c",b);return a;};return[{head:a.label},{label:a.label,cells:[k(e+"-none","None",d(""),function(){S(b,"");},{one:c===""})].concat(j.filter(function(a){return T()[a[0]];}).map(function(a){return k(e+"-"+a[0],a[1],d(T()[a[0]]),function(){S(b,T()[a[0]]);},{one:g===a[0]});})).map(function(a){return m(a,h);})}];};var v=function(){return[Object.assign(h("clear"),{t:"Clear the words",s:"Del",key:true}),!p?null:m(k("cllook","Clear the look",a.back,function(){L({k:"clear",box:I().ch.box,what:"look"});}),ak()),!p?null:m(k("clall","Clear all of it",a.wipe,function(){L({k:"clear",box:I().ch.box,what:"all"});}),u.looks(q.sheet())?u.why(q.sheet(),{k:"clear",what:"all"}):"")].filter(Boolean);};var x=function(d,f,c,a,e){return k(d,f,c,function(){b.card(H+"-"+a);},e);};var N=function(){return(g==="cols"?["icol","icolr"]:g==="rows"?["irow","irowb"]:["irow","irowb","icol","icolr"]).map(h).concat(g==="rows"?[]:[null],g==="rows"?[]:r("dv"),b.insert||[]);};var O=function(){var e=J("nf.k"),c=o("nd"),i=function(a){return function(){var b=parseFloat(K("nf.d"));S("nf.d",Math.max(c.min,Math.min(c.max,isFinite(b)?b+a:a<0?c.fewer():c.start)));};},d=ay().pairs["nf.d"],h=K("nf.th")!=="joined",f=ak();return r("nf").map(function(b,d){var c=o("nf").opts[d][0],a=[].concat(o("nf").sample(null,c)).join(" ");b.s=a.length>18?a.slice(0,17)+"\u2026":a;b.title=b.title||l["nf.k:"+c]||null;return b;}).concat([null],c.when()?[m(k("less",d[0][0],al(d[0][1]),i(-1)),f),m(k("mored",d[1][0],al(d[1][1]),i(1)),f)]:[],e===""||o("nth").when()?[m(k("th","Thousands",al("1,2"),function(){if(e==="")S("nf.k","num");else S("nf.th",h?"joined":"apart");},{tick:e!==""&&h}),f)]:[],[null],b.card?[x("number","More forms\u2026",a.num,"nf-num",g==="cells"?null:b.keys&&b.keys.card?{s:b.keys.card,key:true}:null)]:[]);};var A=function(){var c=(q.flat&&q.flat()?[]:[h("merge")].concat(t(["split"]))).concat([null],b.brush?[b.brush]:[]);if(!p)return c.concat([null],b.look||[]);return r("flags",["f.b","f.i","f.u"]).concat([i("al","Align",a.left,function(){return r("al");}),null],y("fill"),y("c"),[null,i("bd","Borders",a.ball,function(){return r("bd");}),i("cs",o("cs").label&&"Cell style",a.cst,function(){aI();return U();})],c,r("lk",b.brush?["clear"]:["copy","clear"]),b.look||[]);};var U=function(){return e.map(function(a){var b=aA(a),c=an(a);b.classList.add("mn-chip");return m(k("cs-"+a[0],a[1],b,function(){az(a[0]);},{one:c}),ak());});};var R=function(){var c=q.sheet(),f=I().ch.cur[0],l=u.values(c),i=String(u.shows(c,f,n)).trim(),j=i?u.writes(c,n)(i):"",e=(l.fr&&l.fl||[]).filter(function(a){return a.c===n;})[0],r=u.why(c,{k:"filter",c:n,f:{k:"v",v:[]},head:1}),p=null;var m=function(c,f,b,d,e){var a=r||e;return k(c,f,b,function(){if(a)q.say(a);else L({k:"filter",c:n,head:1,f:u.filterOf(n,{in:d()})},{list:1});},{s:j.length>18?j.slice(0,17)+"\u2026":j,key:true,dim:!!a,title:a||null});};var o=function(){return p||(p=(e?e.v:u.offer(c,n,"text").list.map(function(a){return a[0];})).filter(function(a){return a!==i;}));};return["up","down"].map(h).concat(g==="cells"&&f>0&&f>=u.body(c,1)[0]&&f<u.body(c,1)[1]?[null,m("only","Only this value",a.only,function(){return[i];}),m("not","Not this value",a.not,o,e&&e.k!=="v"?d.kind:!o().length?d.lone:"")]:[],[null],b.sort||[]);};var Q=function(){var c=g==="rows"?"h":"w";return(g==="all"?t(["fitw","fith","evenc","evenr"]):(b.card?[x("size",c==="h"?"Set the height\u2026":"Set the width\u2026",c==="h"?a.fith:a.fitw,c)]:[]).concat(t(c==="h"?["fith","evenr"]:["fitw","evenc"]))).concat(z?[h("show")]:[],[null],b.size||[],[null],q.ties&&g!=="all"?[h("tie")].concat(t(["untie"])):[]);};var D=i("sums","Formula",c.sum[1],function(){return["sum","avg","count","max","min"].map(function(b){var a=h(b);a.ic=a.ic||al("");return a;}).concat([null],b.formula||[]);}),E=!!b.own&&(g==="cols"||(g==="cells"&&!!b.head));var C=b.own?i(b.own[0],b.own[1],b.own[2],function(){return b.own[3]().concat(g==="rows"?[null].concat(b.sort||[]):[],E?[null,D]:[],g==="rows"||g==="cols"?[null].concat(v()):[]);}):null,F=g==="rows"?"row":"col";return["copy","cut","paste"].map(h).concat([i("pasteas","Paste only",a.pasteas,function(){return["pwords","plook","pturn"].map(h);}),null,i("insert","Insert",a.irowb,N)],g==="all"?[i("wipe","Clear",a.wipe,v)]:g==="cells"?[i("delete","Delete",a.del,function(){return["drow","dcol"].map(h).concat([null],v());}),i("hide","Hide",a.hide,function(){return["hrow","hcol"].map(h).concat(z?[h("show")]:[]);})]:[h("d"+F),h("h"+F)],g==="cells"?[]:[i("sizes",g==="rows"?"Height":"Width",g==="rows"?a.fith:a.fitw,Q)],[null],p?[i("nums","Number",a.num,O)]:[],p||A().some(Boolean)?[i("looks","Look",a.look,A)]:[],g==="rows"?[]:[i("sorts","Sort and filter",a.up,R)],E?[]:[D],[null],C?[C]:g==="rows"?[i("wipe","Clear",a.wipe,v)]:[],g==="cells"&&p&&b.card?[x("format","Format cells\u2026",a.more,"nf-num",b.keys&&b.keys.card?{s:b.keys.card,key:true}:null)]:[]);}
function al(c){var a=b(c)();a.className+=" mn-i mn-sg";return a;}
function bb(){var a=I(),c=u.says(a.s,a.ch.sel),d=[].concat(a.ch.sel),b=d.length,name=b>1?[[b.toLocaleString("en-US")+" ranges"]]:[[c[0]]];if(b===1&&c[1])c[1].split("\u2013").forEach(function(b,a){if(a)name.push(["to"]);name.push([b,true]);});var top=q.head&&u.rows(a.s)>1?d.reduce(function(e,c,d){var b=[].concat(a.ch.box)[d];return e+(b&&(c.by==="cols"||c.by==="all")?b.c1-b.c0+1:0);},0):0;return{name:name,cells:a.t.sum().cells-top,figures:a.n?a.n.n:null};}
function ba(a){if(n[a]){ah("nf.k",n[a].k);L({k:"nf",box:I().ch.box,nf:n[a]});}else if(a==="bout"||a==="bnone")as(a.slice(1));else S("f."+a,!K("f."+a));}
return{kind:function(){var a=I();return u.kind(a.s,{sel:a.ch.sel,box:a.ch.box,cur:a.ch.cur,n:a.n,head:q.head});},lately:a0,busy:function(){return!!(B.mass||B.brush);},press:ba,secs:aX,get:K,set:S,kindRow:a4,does:Z,why:M,menu:a6,quick:ay,said:bb,unfold:function(a){if(a==="mass"){B.mass=1;return H+"-mass";}B.borders=true;return H+"-bd-all";},rested:aj,shut:function(){W=null;aD++;if(B.brush)document.removeEventListener("keydown",ax,true);B.brush=null;B.text="";B.code="";B.mass=null;B.borders=false;B.sign=false;ac={};ao="";aq={};U=false;}};}
return G;})();PORTAL.shell.lang.more(PORTAL.cutTcardsFrenchSpanishWords.TCARDS_WORDS,PORTAL.cutTcardsFrenchSpanishWords.TCARDS_FRAMES);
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
var QUICKBAR_WORDS = [
["Quick bar", "Barre rapide", "Barra r\xE1pida"],
["Drag to put the quick bar anywhere. Press twice to put it back in the middle.", "Faites glisser la barre rapide o\xF9 vous voulez. Cliquez deux fois pour la remettre au milieu.", "Arrastre la barra r\xE1pida a donde quiera. Pulse dos veces para devolverla al centro."],
["Open the quick bar", "Ouvrir la barre rapide", "Abrir la barra r\xE1pida"],
["Choose what the quick bar holds", "Choisir le contenu de la barre rapide", "Elegir qu\xE9 contiene la barra r\xE1pida"],
["Make the quick bar small", "R\xE9duire la barre rapide", "Reducir la barra r\xE1pida"],
["There is nothing to set with it for what is chosen.", "Rien \xE0 r\xE9gler ici pour ce qui est choisi.", "No hay nada que ajustar aqu\xED para lo elegido."],
["{n} of 30", "{n} sur 30", "{n} de 30"],
["The bar holds 30. Take one off first.", "La barre en contient 30. Retirez-en un d\u2019abord.", "La barra tiene 30. Quite uno primero."],
["The whole group, one button", "Tout le groupe, en un bouton", "Todo el grupo, en un bot\xF3n"],
["Back to the usual", "Revenir \xE0 l\u2019habituel", "Volver a lo habitual"],
["Another colour\u2026", "Une autre couleur\u2026", "Otro color\u2026"],
["Search what the panel offers", "Chercher dans le panneau", "Buscar en el panel"],
["Smaller words", "Mots plus petits", "Palabras m\xE1s peque\xF1as"],
["Larger words", "Mots plus grands", "Palabras m\xE1s grandes"],
["One decimal fewer", "Une d\xE9cimale de moins", "Un decimal menos"],
["One decimal more", "Une d\xE9cimale de plus", "Un decimal m\xE1s"],
["Merge and centre", "Fusionner et centrer", "Combinar y centrar"],
["Your colour", "Votre couleur", "Su color"],
["It opens in the middle while a sheet is edited.", "Elle s\u2019ouvre au milieu pendant la modification d\u2019une feuille.", "Se abre en el centro mientras se edita una hoja."],
["It is off on this device.", "Elle est d\xE9sactiv\xE9e sur cet appareil.", "Est\xE1 desactivada en este dispositivo."],
["The small bar over a sheet that is edited", "La petite barre au-dessus d\u2019une feuille en cours de modification", "La barra peque\xF1a sobre una hoja que se edita"],
["Turn off", "D\xE9sactiver", "Desactivar"],
["Turn on", "Activer", "Activar"],
["less", "moins", "menos"],
["more", "plus", "m\xE1s"]
];
var names = { cutQuickbarSentencesThreeLanguages: { QUICKBAR_WORDS } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/quickbar-sentences-three-languages.ts", "carried": ["cutQuickbarSentencesThreeLanguages"], "dropped": [], "where": [] });
})();
PORTAL.quickbar=(function(){"use strict";var m=["f.pt","f.b","f.i","f.fill","f.c","bd","f.al","mergec","nf.k:cur","nf.k:pct","nf.k:num","nf.d","lk:copy","sum"],f=8,o=4,q=38,k=260,l=30;var g={low:["M6 9l6 6 6-6"],x:["M6 6l12 12","M18 6L6 18"],more:["M9 6l6 6-6 6"],back:["M4 12a8 8 0 1 0 2.4-5.7","M4 4v4h4"],grip:["M9 6h.01","M15 6h.01","M9 12h.01","M15 12h.01","M9 18h.01","M15 18h.01"],gear:["M4 7h9","M17 7h3","M15 5v4","M4 17h3","M11 17h9","M9 15v4"]};var j="The bar holds 30. Take one off first.";var p="There is nothing to set with it for what is chosen.";function a(d,b,c){var a=document.createElement(d);Object.keys(b||{}).forEach(function(c){if(b[c]==null)return;if(c==="cls")a.className=b[c];else if(c==="text")a.textContent=b[c];else a.setAttribute(c,b[c]);});(c||[]).forEach(function(b){if(b)a.appendChild(b);});return a;}
function h(c){var b="http://www.w3.org/2000/svg",a=document.createElementNS(b,"svg");a.setAttribute("viewBox","0 0 24 24");a.setAttribute("aria-hidden","true");c.forEach(function(d){var c=document.createElementNS(b,"path");c.setAttribute("d",d);a.appendChild(c);});return a;}
function b(b){var a=PORTAL.shell&&PORTAL.shell.lang;return a&&a.t?a.t(b):b;}
function d(a){return String(a.id||a.key).split("-").pop();}
function e(a){return a.label||a.name;}
function i(a){return[].concat(a).map(b).join(": ");}
function n(b,d){return function(){return a("span",{cls:"qb-pm"},[c(b),a("sup",{text:d,translate:"no"})]);};}
function c(b,c){return Array.isArray(b)?h(b):typeof b==="function"?b():b&&b.nodeType?b:a("span",{cls:"qb-w",text:b||i(c),translate:"no"});}
return function(r){var M=PORTAL.quickKept,u=M(),t=r.quick(),E=null,O=[],z=[],s=null,C=false,K=false,A=null,D=null,H=null,T=null,y=[0,0],N=-1,w=null,R=false,I=false,J=null,v=r.held();function aa(){M(u);}
function L(a){return u.ch&&a in u.ch?!!u.ch[a]:m.indexOf(a)>=0;}
function ab(b){var a=t.last(b);return a!=null?a:(u.last||{})[b];}
function U(a){var b=ab(a.id);return a.vals.filter(function(a){return a.v===b;})[0]||a.vals.filter(function(b){return b.v===a.first;})[0];}
function X(a,b){if(t.last(a)!==undefined)return;(u.last=u.last||{})[a]=b;aa();}
function P(){if(w)PORTAL.menu.shut(w.el);}
function am(){var a=[],b={};O=[];r.secs().forEach(function(c){if(c.when&&!c.when(r))return;var g=c.by?function(a){P();c.by(a);}:function(a){a();};var f=function(f,name,g,i){i=i||{};var m=f&&f.when&&!c.by?function(){return t.unfolded(function(){return f.when(r);});}:null,l=function(a){if(a.indexOf(t.key)===0)a=a.slice(t.key.length);if(b[a]&&f)a+=":"+d(f);return a;},j=i.word||(f&&e(f))||c.title;g=g.filter(function(a){if(t.skip.indexOf(a.id)>=0)return false;a.id=l(a.id);if(b[a.id])return false;b[a.id]=1;a.t=[].concat(a.word).pop();if(f)a.grp=e(f);if(a.grp&&!i.one&&(t.named.test(a.id)||(f.ctl==="samples"&&f.when)))a.word=[a.grp,a.word];a.sec=c.title;a.when=m;a.ic=t.signs[a.id]||a.ic;return true;});if(!g.length)return;var h=null;if(g.length>1){h={k:"pick",id:l(name),word:j,t:j,vals:g,sec:c.title,grp:f&&e(f),when:m,many:i.many,one:i.one};b[h.id]=1;if(i.one)g.forEach(function(a){a.id=h.id+":"+a.v;a.word=[j,a.t];a.of=h;a.ic=t.signs[a.id]||a.ic;});var k=t.first[h.id];h.first=k!=null?k:(g.filter(function(a){return a.v!=="";})[0]||g[0]).v;a.push(h);}
g.forEach(function(b){a.push(b);});O.push({sec:c.title,name:h?j:g[0].t,whole:h||g[0],vals:h?g:[]});};(function b(a){a.forEach(function(a){var i=a.opts||[],j=function(b){return a.off?a.off(r,b):"";},h=function(a){return i.map(function(c){var b=a(c);b.k="act";b.v=c[0];b.word=c[3]||c[1].plain||c[1];if(b.ic===undefined)b.ic=c[2];if(!b.off)b.off=function(){return j(c[0]);};return b;});};if(a.ctl==="line"){b(a.rows);return;}
if(a.ctl==="flags"||(a.ctl==="tiles"&&a.kind==="many"))f(a,"g:"+d(a),h(function(a){return{id:a[0],on:function(){return!!r.get(a[0]);},go:function(){r.set(a[0],!r.get(a[0]));}};}),{many:true});else if(a.ctl==="samples"||a.ctl==="seg"||(a.ctl==="tiles"&&a.kind==="one"))f(a,a.key,h(function(b){return{id:a.key+":"+b[0],on:function(){return r.get(a.key)===b[0];},go:function(){r.set(a.key,b[0]);}};}),{one:a.ctl!=="samples"});else if((a.ctl==="tiles"||a.ctl==="words")&&a.act){if(a.on&&i.every(function(b){return typeof a.on(r,b[0])==="boolean";}))f(a,d(a),h(function(b){return{id:d(a)+":"+b[0],ic:t.pics[d(a)]?function(){return t.pics[d(a)](b[0]);}:undefined,worn:t.pics[d(a)]?t.worn:null,on:function(){return!!a.on(r,b[0]);},go:function(c){a.act(r,b[0],c);}};}),{one:true,word:t.pics[d(a)]?c.title:null});else f(a,"g:"+(c.pre||"")+d(a),h(function(b){return{id:(c.pre||(a.on?d(a)+":":""))+b[0],on:a.on?function(){return!!a.on(r,b[0]);}:null,go:function(c){if(t.to[b[0]]){P();r.to(t.to[b[0]]());}else g(function(){a.act(r,b[0],c);});}};}));}else if(a.ctl==="colour")f(a,"",[{k:"colour",id:a.key,word:e(a),row:a}]);else if(a.ctl==="num")f(a,"",[{k:"step",id:a.key,word:e(a),row:a,pair:t.pairs[a.key.slice(t.key.length)]}]);else if(a.ctl==="font")f(a,"",[{k:"act",id:a.key,word:e(a),ic:"Aa",low:true,go:function(b){ak(a,b);}}]);else if(a.ctl==="button"&&typeof a.words==="function")f(a,"",[{k:"act",id:a.key,word:e(a),ic:null,low:true,go:function(b){a.act(r,b);}}]);else if(a.ctl==="text")f(a,"",[{k:"act",id:a.key,word:e(a),ic:null,go:function(){P();r.to(a.id);}}]);});})(c.rows.filter(Boolean));t.groups.forEach(function(a){if(a.at===c.id)f(null,a.id,a.opts.map(function(b){return{k:"act",v:b[0],id:a.id+":"+b[0],word:b[1],ic:b[2],on:null,off:function(){return a.off(b[0]);},go:function(c){a.go(b[0],c);}};}),{one:true,word:a.name});});});[function(a){return a.grp;},function(a){return a.sec;},function(a){return a.vals&&a.vals[0].t;}].forEach(function(f,e){var c={},b={},d=a.filter(function(a){return!a.of;});d.forEach(function(a){var d=a.sec+"|"+a.word;c[a.word]=(c[a.word]||0)+1;b[d]=(b[d]||0)+1;});d.forEach(function(a){var d=f(a);if(c[a.word]>1&&d&&d!==a.word&&!(e===1&&b[a.sec+"|"+a.word]>1))a.word=e<2?[d].concat(a.word):[].concat(a.word,d);});});return a;}
function ak(a,d){var b=a.list(r),c=r.get(a.key),e=d.parentNode;if(!PORTAL.shell.fontMenu)return;PORTAL.shell.fontMenu(e,d,{id:"qb-font-list",label:a.label,heads:["The house fonts","On this device"],now:function(){return c;},name:function(a){return a;},stack:a.stack,groups:function(){return{theme:b.theme.map(function(a){return{k:a.k,name:a.k,hint:a.hint||""};}),dev:b.dev.filter(function(a){return!b.theme.some(function(b){return b.k===a;});}).map(function(a){return{k:a,name:a,hint:""};})};},on:function(a){return a===c;},pick:function(b){r.set(a.key,b);r.back();}});}
function F(e,f,k,i,j){var d=a("button",{type:"button",cls:"qb-b",id:"qb-"+e.id.replace(/[^A-Za-z0-9]+/g,"-")+(f?"-"+f:""),"data-q":e.id},[c(k,i)]);d._say=i;d.addEventListener("click",function(){var a=d._no;if(a){PORTAL.said.say(b(a),{undo:false});return;}j(d);});if(e.low){d.classList.add("qb-list");d.appendChild(h(g.low));d.setAttribute("aria-haspopup","true");Q(d,function(){d.click();});}return d;}
function Q(a,b){a.addEventListener("keydown",function(a){if(a.key!=="ArrowDown")return;a.preventDefault();a.stopPropagation();b();});}
function ac(c,d,f){var b=a("button",{type:"button",cls:"qb-a",id:d.id+"-more","aria-haspopup":"menu","aria-expanded":"false","aria-label":i(c.word),title:i(c.word)},[h(g.low)]),e=function(a){if(c.many){an(c,d,b,a);return;}
PORTAL.menu.open({by:b,id:d.id+"-list",cls:"qb-menu",label:i(c.word),rows:f(),back:function(){if(a)return d;r.back();return null;}});};b.addEventListener("click",function(a){e(!a.detail);});Q(b,function(){e(true);});Q(d,function(){e(true);});return b;}
function an(c,d,f,g){var e=function(a){var e=a.off?a.off():"";if(e){PORTAL.said.say(b(e),{undo:false});return;}X(c.id,a.v);a.go(d);B();},a={};c.vals.forEach(function(b){a[b.v]=b;});PORTAL.ticks.open({by:f,id:d.id+"-list",cls:"qb-menu",label:i(c.word),list:c.vals.map(function(a){return[a.v,null,""];}),text:function(c){return b(a[c].t);},on:function(b){return!!a[b].on();},toggle:function(b){e(a[b]);},clear:function(){c.vals.forEach(function(a){if(a.on())a.go(d);});B();},back:function(){if(g)return d;r.back();return null;}});}
function ag(d){var h=a("span",{cls:"qb-i","data-of":d.id}),f,g,e=d.row;d.el=h;d.paint=null;var o=function(a,b){var d=a.id+(a.worn?a.worn():"");if(b._pic===d)return;b._pic=d;b.replaceChildren(c(a.ic,a.word));};if(d.k==="act"){f=F(d,"",d.low?d.ic:null,d.word,d.go);h.appendChild(f);d.paint=function(a){if(!d.low)o(d,f);G(f,a||(d.off&&d.off()),d.on&&d.on(),d.word,t.keys[d.id]);};}
if(d.k==="pick"){var p=function(a,e){var c=a.off?a.off():"";if(c){PORTAL.said.say(b(c),{undo:false});return;}X(d.id,a.v);a.go(e);B();};f=F(d,"",null,d.word,function(){p(U(d),f);});g=ac(d,f,function(){return d.vals.map(function(a){var b=a.off?a.off():"";return{ic:c(a.ic,a.word),t:a.t,role:a.on?"menuitemradio":"menuitem",on:a.on?a.on():null,dim:!!b,title:b||null,at:{"data-v":a.v},fn:function(){p(a,f);r.back();}};});});h.appendChild(f);h.appendChild(g);d.paint=function(b){var a=U(d);o(a,f);G(f,b||(a.off&&a.off()),a.on&&a.on(),d.one?[].concat(d.word,a.t):a.word,t.keys[a.id]);g.disabled=!!b||d.vals.every(function(a){return a.off&&a.off();});};}
if(d.k==="colour"){var u=function(){return e.theme(r);},k=function(){var b=ab(d.id),a=u(),c=a.filter(function(a){return a[1]===b;})[0];return c||(/^#[0-9a-f]{6}$/i.test(b||"")?[b,"Your colour"]:a.filter(function(a){return a[1]==="Brand";})[0]||a[0]);};var j=function(a,b){if(a)X(d.id,a[1]==="Your colour"?a[0]:a[1]);r.set(e.key,a?a[0]:"",b);B();},s=a("span",{cls:"qb-sw"}),l=t.inks[d.id];f=F(d,"",a("span",{cls:"qb-ink"+(l?"":" qb-fill")},[l?c(l):null,s]),d.word,function(){j(k());});g=ac(d,f,function(){var g=e.show(r)||{},b=String(g.hex||"").toUpperCase(),h=function(b){return a("i",{cls:"qb-dot",style:"--c:"+b});},c=function(b,a,d,c){return{ic:h(b),t:a,role:"menuitemradio",on:d,at:{"data-v":a},fn:function(){c();r.back();}};};return u().map(function(a){return c(a[0],a[1],b===String(a[0]).toUpperCase(),function(){j(a);});}).concat([c("transparent","None",!b&&g.words==="None",function(){j(null);}),null,{ic:t.drop,t:"Another colour\u2026",fn:function(){ai(d,e,f,b||k()[0],j);}}]);});h.appendChild(f);h.appendChild(g);d.paint=function(b){var a=k();s.style.setProperty("--c",a[0]);G(f,b||(e.off&&e.off(r)),false,[].concat(d.word,a[1]));g.disabled=!!(b||(e.off&&e.off(r)));};}
if(d.k==="step"){var i=d.pair,m=function(a){return+a.toFixed(e.dec!=null?e.dec:2);},q=function(b){var a=parseFloat(r.get(e.key));r.set(e.key,m(Math.max(e.min,Math.min(e.max,isFinite(a)?a+b*(e.step||1):b<0&&e.fewer?e.fewer():e.start!=null?e.start:e.min))));B();};f=F(d,"less",i?i[0][1]:n(d.ic,"\u2212"),i?i[0][0]:[].concat(d.word,"less"),function(){q(-1);});g=F(d,"more",i?i[1][1]:n(d.ic,"+"),i?i[1][0]:[].concat(d.word,"more"),function(){q(1);});h.appendChild(f);h.appendChild(g);d.paint=function(d){var c=parseFloat(r.get(e.key)),b=d||(e.off&&e.off(r)),a=isFinite(c)?String(m(c)):"";G(f,b,false,f._say,a);G(g,b,false,g._say,a);};}
return h;}
function ai(g,a,f,j,h){var b=PORTAL.colour,e=r.get(a.key),d=a.def(r);if(!b||!b.open)return;var c=function(){r.set(a.key,e,{live:true,cancel:true});};b.open({value:j,label:i(g.word),theme:a.theme(r),from:f,def:d,ondef:function(b){c();r.set(a.key,b);B();},oninput:function(b){r.set(a.key,b,{live:true});},ondone:function(a){h([a,"Your colour"]);r.back();},oncancel:c});}
function G(a,d,e,h,g){var c=i(h)+(g?" ("+g+")":""),f=d?c+". "+b(d):c;a._no=d||"";a.classList.toggle("on",!!e);if(e!=null)a.setAttribute("aria-pressed",String(!!e));if(d)a.setAttribute("aria-disabled","true");else a.removeAttribute("aria-disabled");if(a.title!==f)a.title=f;if(a.getAttribute("aria-label")!==c)a.setAttribute("aria-label",c);}
function W(d,g,f,e){var c=a("button",{type:"button",cls:"qb-b "+d,id:"qb-"+d.slice(3),title:b(f),"aria-label":b(f)},[g]);if(e)c.addEventListener("click",function(){e(c);});return c;}
function S(){if(w)PORTAL.menu.shut(w.el);if(s)s.remove();s=null;u=M();N=-1;z=[];y=[0,0];A=T=H=D=null;r.tile("open");C=ae();K=true;if(C){r.tile("small");return;}
var c=a("span",{cls:"qb-grip",id:"qb-grip",title:b("Drag to put the quick bar anywhere. Press twice to put it back in the middle.")},[h(g.grip)]);A=a("div",{cls:"qb-mid"});H=a("div",{cls:"qb-rest"});al(c);c.addEventListener("dblclick",function(){delete v.at;x();});D=W("qb-further",h(g.more),"More",function(a){w=PORTAL.menu.card({by:a,cls:"qb-card",id:"qb-card",label:"More",kids:[H],shut:function(){w=null;}});});D.hidden=true;T=W("qb-gear",h(g.gear),"Choose what the quick bar holds",ah);s=a("div",{cls:"qb",id:"qb",role:"toolbar","aria-label":b("Quick bar")},[c,A,D,a("i"),T,W("qb-x",h(g.x),"Make the quick bar small",_)]);$();s.addEventListener("keydown",function(a){if(a.key==="Escape"){a.preventDefault();r.back();return;}if(a.key!=="ArrowLeft"&&a.key!=="ArrowRight")return;var b=[].slice.call(s.querySelectorAll("button:not([hidden]):not(:disabled)")),c=b.indexOf(document.activeElement);if(c<0)return;a.preventDefault();b[(c+(a.key==="ArrowRight"?1:b.length-1))%b.length].focus();});s.addEventListener("mousedown",function(a){a.preventDefault();});document.body.appendChild(s);x();}
function $(){A.textContent="";H.textContent="";E=E||am();z=E.filter(function(a){return L(a.id);});var a="";z.forEach(function(b){var c=ag(b);c.classList.toggle("qb-new",!!a&&a!==b.sec);a=b.sec;A.appendChild(c);});af();N=-1;}
function aj(b){if(!A||b===N)return;N=b;if(w)PORTAL.menu.shut(w.el);z.forEach(function(a){A.appendChild(a.el);});D.hidden=true;if(s.offsetWidth<=b)return;D.hidden=false;var c=b-(s.offsetWidth-A.offsetWidth),d=A.offsetLeft,a=0;while(a<z.length&&z[a].el.offsetLeft+z[a].el.offsetWidth-d<=c)a++;z.slice(a).forEach(function(a){H.appendChild(a.el);});}
function ae(){if(v.min||v.min===0||v.at)return!!v.min;var a=r.spot(true);return!!a&&!V(a,q).title&&a.r-a.l<480;}
function V(a,h){var d=(a.l+a.r)/2,e=a.m-h/2,b=a.l,c=a.r,g;a.clear.forEach(function(a){if(a[3]<=e||a[1]>=e+h)return;if(a[0]+a[2]<2*d)b=Math.max(b,a[2]+f);else c=Math.min(c,a[0]-f);});g=2*Math.min(d-b,c-d);if(e+h>a.y||c-b<k)return{c:d,y:a.under+o,a:a.l,z:a.r,w:a.r-a.l};return{title:true,c:d,y:e,a:b,z:c,w:g<k?c-b:g};}
function x(){if(!K||!I){B();return;}var a=r.spot(true);if(!a)return;if(ae()!==C){S();return;}if(C)return;if(!y[1])y=[s.offsetWidth,s.offsetHeight];var b=V(a,y[1]);aj(Math.min(window.innerWidth-2*f,v.at?Infinity:b.w));y=[s.offsetWidth,s.offsetHeight];B();}
function ad(g){var e=window.innerWidth,d=window.innerHeight,b,c,a;if(v.at){b=v.at[0];c=v.at[1];}else{a=V(g,y[1]);b=Math.max(a.a,Math.min(a.c-y[0]/2,a.z-y[0]));c=a.y;}
s.style.left=Math.round(Math.max(f,Math.min(b,e-f-y[0])))+"px";s.style.top=Math.round(Math.max(f,Math.min(c,d-f-y[1])))+"px";}
function af(){z.forEach(function(a){a.paint(a.when&&!a.when()?p:"");});}
function B(){var a=r.on()&&!u.off;if(u.off||!r.may())r.tile("");else if(K)r.tile(C?"small":"open");if(!a){I=false;if(s){s.hidden=true;if(w)PORTAL.menu.shut(w.el);}return;}
if(!K){I=true;S();return;}if(!I){I=true;if(s)s.hidden=false;x();return;}if(C)return;af();if(!R)ad(r.spot());}
function al(a){a.addEventListener("pointerdown",function(b){if(b.button)return;var f=s.getBoundingClientRect(),g=b.clientX-f.left,h=b.clientY-f.top,i=b.clientX,j=b.clientY,d=false;try{a.setPointerCapture(b.pointerId);}catch(a){}
var e=function(a){if(!d&&Math.hypot(a.clientX-i,a.clientY-j)<4)return;d=R=true;s.classList.add("qb-held");v.at=[a.clientX-g,a.clientY-h];ad();};var c=function(b){["pointermove","pointerup","pointercancel"].forEach(function(b){a.removeEventListener(b,b==="pointermove"?e:c);});R=false;s.classList.remove("qb-held");if(d){v.at=[parseInt(s.style.left,10),parseInt(s.style.top,10)];x();}};a.addEventListener("pointermove",e);a.addEventListener("pointerup",c);a.addEventListener("pointercancel",c);});}
function _(){v.min=C?0:1;S();}
function Z(){return E.filter(function(a){return L(a.id);}).length;}
function ah(C){var z=function(a,b){u.ch=u.ch||{};if(b===(m.indexOf(a)>=0))delete u.ch[a];else u.ch[a]=b?1:0;},i=function(){aa();$();x();q();},e=[],k=[],w="",p;var y=function(a,c){a.setAttribute("data-v",c.id);a.tabIndex=-1;a._e=c;a.addEventListener("click",function(){var d=L(c.id);if(!d&&Z()>=l){PORTAL.said.say(b(j),{undo:false});return;}z(c.id,!d);i();h(a);});e.push(a);return a;};var A=function(b){var a=b.vals?U(b):b,d=t.inks[b.id];return a.k==="colour"?d?c(d):c(t.drop):a.k==="step"?c(a.pair?a.pair[1][1]:a.ic):c(a.ic,a.word);};var f=a("input",{type:"search",placeholder:b("Search what the panel offers"),"aria-label":b("Search what the panel offers")}),r=a("span",{cls:"qb-of",id:"qb-of",role:"status"}),d=a("div",{cls:"qb-ls"}),s=a("div",{cls:"muted",text:b("No match."),hidden:""});O.forEach(function(e){if(e.sec!==w)d.appendChild(PORTAL.menu.row({head:(w=e.sec)}));var h=y(a("button",{type:"button",cls:"qb-t",role:"checkbox"},[a("i",{cls:"qb-tk"}),a("span",{cls:"qb-fc"},[A(e.whole)]),a("span",{cls:"qb-nm",text:b(e.name)})]),e.whole);var g=e.vals.map(function(d){return y(a("button",{type:"button",cls:"qb-b","aria-label":b(d.t)},[c(d.ic,d.word)]),d);}),f=a("div",{cls:"qb-g",role:"group","aria-label":b(e.name)},[h,g.length?a("div",{cls:"qb-vs"},g):null]);f._t=h;f._v=g;k.push(f);d.appendChild(f);});function h(a){e.forEach(function(b){b.tabIndex=b===a?0:-1;});}
function q(){var a=Z();r.textContent=b("{n} of 30").replace("{n}",a);e.forEach(function(c){var d=L(c._e.id),e=!d&&a>=l,f=c.classList.contains("qb-t"),g=e?b(j):f?c._e.vals?b("The whole group, one button"):"":b(c._e.t);c.setAttribute(f?"aria-checked":"aria-pressed",String(d));c.classList.toggle("on",d);c.title=g;if(e)c.setAttribute("aria-disabled","true");else c.removeAttribute("aria-disabled");});}
function B(){var c=f.value.trim().toLowerCase(),a=function(a){return!!c&&b(a).toLowerCase().indexOf(c)>=0;},e=false,g=null;[].forEach.call(d.children,function(b){if(!b._t){g=b;b.hidden=true;return;}var d=b._v.filter(function(c){var b=a(c._e.t);c.classList.toggle("qb-hit",b);return b;}),f=!c||d.length||a(b.getAttribute("aria-label"))||a(b._t._e.t);b.hidden=!f;b._hit=d[0];if(f){g.hidden=false;e=true;}});s.hidden=e;h(n());}
function n(){var a=k.filter(function(a){return!a.hidden;})[0];return a&&(a._hit||a._t);}
f.addEventListener("input",B);f.addEventListener("keydown",function(a){var b=a.key==="Enter"||a.key==="ArrowDown"?n():null;if(!b)return;a.preventDefault();a.stopPropagation();if(a.key==="Enter")b.click();else b.focus();});d.addEventListener("keydown",function(c){var a=c.target,f={ArrowRight:1,ArrowLeft:-1,ArrowDown:1,ArrowUp:-1}[c.key],d=a.closest&&a.closest(".qb-g"),b,e;if(!f||!d)return;c.preventDefault();c.stopPropagation();if(/Right|Left/.test(c.key)){b=[d._t].concat(d._v);e=b.indexOf(a);}else{b=k.filter(function(a){return!a.hidden;}).map(function(a){return a._t;});e=b.indexOf(d._t);}
a=b[e+f];if(a){h(a);a.focus();}});var o=function(g,d,f,e){var c=a("button",{type:"button",cls:"chipx"+d,id:f,text:b(g)});c.addEventListener("click",e);return c;};q();h(e[0]);p=PORTAL.menu.card({by:C,id:"qb-list",cls:"tks qb-pick",side:"end",label:"Choose what the quick bar holds",focus:window.matchMedia("(pointer:coarse)").matches?null:"field",kids:[a("div",{cls:"qb-hd"},[f,r]),d,s,PORTAL.menu.row({ic:g.back,t:"Back to the usual",id:"qb-usual",stay:true,fn:function(){delete u.ch;delete u.last;delete v.at;i();}}),a("div",{cls:"popf"},[o("Clear"," clear","qb-ls-clear",function(){E.forEach(function(a){z(a.id,false);});i();}),o("Done","","qb-ls-done",function(){PORTAL.menu.shut(p.el,true);})])]});}
function Y(){u=M();x();}
document.addEventListener("portal.quick",Y);window.addEventListener("resize",x);window.addEventListener("scroll",x,{passive:true});if(window.ResizeObserver&&r.el){J=new ResizeObserver(x);J.observe(r.el);}
return{paint:B,settle:x,flip:_,shut:function(){document.removeEventListener("portal.quick",Y);window.removeEventListener("resize",x);window.removeEventListener("scroll",x);if(J)J.disconnect();if(w)PORTAL.menu.shut(w.el);if(s)s.remove();s=null;r.tile("");}};};})();PORTAL.shell.lang.more(PORTAL.cutQuickbarSentencesThreeLanguages.QUICKBAR_WORDS);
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
var TGUIDE_WORDS = [
["Sum is ready: press Formula.", "Somme est pr\xEAte : cliquez sur Formule.", "Suma est\xE1 lista: pulse F\xF3rmula."],
["Number is open because you chose figures.", "Nombre est ouvert parce que vous avez choisi des chiffres.", "N\xFAmero est\xE1 abierto porque eligi\xF3 cifras."],
["Number is open because you chose dates.", "Nombre est ouvert parce que vous avez choisi des dates.", "N\xFAmero est\xE1 abierto porque eligi\xF3 fechas."],
["Look is open because you chose words.", "Aspect est ouvert parce que vous avez choisi des mots.", "Aspecto est\xE1 abierto porque eligi\xF3 palabras."],
["Rows and columns is open because you chose a whole column.", "Lignes et colonnes est ouvert parce que vous avez choisi une colonne enti\xE8re.", "Filas y columnas est\xE1 abierto porque eligi\xF3 una columna entera."],
["Rows and columns is open because you chose a whole row.", "Lignes et colonnes est ouvert parce que vous avez choisi une ligne enti\xE8re.", "Filas y columnas est\xE1 abierto porque eligi\xF3 una fila entera."],
["Rows and columns is open because you chose the whole sheet.", "Lignes et colonnes est ouvert parce que vous avez choisi toute la feuille.", "Filas y columnas est\xE1 abierto porque eligi\xF3 toda la hoja."],
["Formula is open because this empty cell stands by figures: Sum is ready.", "Formule est ouvert parce que cette cellule vide est pr\xE8s de chiffres : Somme est pr\xEAte.", "F\xF3rmula est\xE1 abierto porque esta celda vac\xEDa est\xE1 junto a cifras: Suma est\xE1 lista."],
["Your last choices stand here.", "Vos derniers choix se tiennent ici.", "Aqu\xED est\xE1n sus \xFAltimas elecciones."],
["The chosen cells wear it already.", "Les cellules choisies l\u2019ont d\xE9j\xE0.", "Las celdas elegidas ya lo tienen."],
["Find a setting", "Trouver un r\xE9glage", "Buscar un ajuste"],
["Find a setting: border, euro, sort", "Trouver un r\xE9glage : bordure, euro, tri", "Buscar un ajuste: borde, euro, ordenar"],
["Settings found", "R\xE9glages trouv\xE9s", "Ajustes encontrados"],
["setting found", "r\xE9glage trouv\xE9", "ajuste encontrado"],
["settings found", "r\xE9glages trouv\xE9s", "ajustes encontrados"],
["Nothing by that word. Try border, euro or sort.", "Rien avec ce mot. Essayez bordure, euro ou tri.", "Nada con esa palabra. Pruebe borde, euro u ordenar."],
["Choose first:", "Choisissez d\u2019abord :", "Elija primero:"],
["centre middle", "centrer milieu", "centrar medio"],
["typeface", "police caract\xE8res", "tipograf\xEDa letra"],
["frame edge line", "cadre bord trait", "marco borde l\xEDnea"],
["frame edge", "cadre bord", "marco borde"],
["background shade", "arri\xE8re-plan ombrage", "fondo sombreado"],
["text font colour", "texte police couleur", "texto fuente color"],
["marker", "surligneur", "marcador"],
["format painter", "reproduire mise en forme", "copiar formato"],
["currency euro dollar percent", "monnaie devise euro dollar pourcentage", "moneda divisa euro d\xF3lar porcentaje"],
["round places", "arrondir virgule", "redondear coma"],
["currency euro dollar pound", "monnaie devise euro dollar livre", "moneda divisa euro d\xF3lar libra"],
["negative", "n\xE9gatif", "negativo"],
["conditional heat map", "conditionnelle carte de chaleur", "condicional mapa de calor"],
["banded theme", "bandes th\xE8me", "bandas tema"],
["add new", "ajouter nouvelle", "a\xF1adir nueva"],
["remove", "supprimer enlever", "quitar eliminar"],
["pin lock", "\xE9pingler verrouiller", "fijar bloquear"],
["search replace", "chercher remplacer", "buscar reemplazar"],
["join", "joindre r\xE9unir", "unir juntar"],
["order", "ordre ranger", "orden clasificar"],
["checkbox drop-down", "case \xE0 cocher liste d\xE9roulante", "casilla lista desplegable"],
["clean duplicates spaces", "nettoyer doublons espaces", "limpiar duplicados espacios"],
["total add up", "total additionner", "total sumar"]
];
var names = { cutTguideSentencesSearchWords: { TGUIDE_WORDS } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/tguide-sentences-search-words.ts", "carried": ["cutTguideSentencesSearchWords"], "dropped": [], "where": [] });
})();
PORTAL.tguide=(function(){"use strict";var f={figures:["number","Number is open because you chose figures."],days:["number","Number is open because you chose dates."],words:["look","Look is open because you chose words."],cols:["lines","Rows and columns is open because you chose a whole column."],rows:["lines","Rows and columns is open because you chose a whole row."],all:["lines","Rows and columns is open because you chose the whole sheet."],sum:["formula","Formula is open because this empty cell stands by figures: Sum is ready.",true],formula:["formula","Formula is open because this cell holds a formula."]},i="Sum is ready: press Formula.";var k=450,j=1800,l="There is nothing to set with it for what is chosen.";function a(e,c,d){var b=document.createElement(e),a;for(a in c||{}){if(c[a]==null)continue;if(a==="text")b.textContent=c[a];else if(a==="cls")b.className=c[a];else b.setAttribute(a,c[a]);}(d||[]).forEach(function(a){if(a)b.appendChild(a);});return b;}
function b(b){var a=PORTAL.shell&&PORTAL.shell.lang;return a&&a.t?a.t(b):b;}
function e(a){return String(a||"").normalize("NFD").replace(/[\u0300-\u036f\u2060]/g,"").replace(/\u2019/g,"'").toLowerCase();}
function c(a){return e(a.filter(Boolean).map(function(a){return a+" "+b(a);}).join(" "));}
function name(a){return String(a||"").replace(/\u2060/g,"");}
function h(i,a){var c=function(b){return typeof b==="function"?b(a):b;},d=[],e=[].concat.apply([],i.map(function(a){return a.rows;})).filter(Boolean),g={};var j=function(b){var c=f(b[0]),d=c&&c.on?b[1].filter(function(b){return c.on(a,b);}):[];if(d.length)return true;return b[1].indexOf(a.get(b[0]))>=0;};function f(a){return e.filter(function(b){return b.id===a||b.key===a;})[0]||e.filter(function(b){return b.kind==="many"&&b.opts.some(function(b){return b[0]===a;});})[0];}
function h(g){var a=g.filter(function(a){try{return!j(a);}catch(a){return true;}})[0],d=a&&f(a[0]);if(!d)return"";var e=d.opts.filter(function(b){return a[1].indexOf(b[0])>=0||b[0]===a[0];}).slice(0,4).map(function(a){return name(b(c(a[3])||c(a[1])));});return e.length?b("Choose first:")+" "+e.join(", ")+" ("+b(d.label)+")":"";}
i.forEach(function(e){if(e.when&&!e.when(a))return;e.rows.forEach(function(f){if(!f||!f.label)return;var o=!f.when||!!f.when(a),j=o?"":(f.when.need&&h(f.when.need))||(f.when.open?"":b(l)),i=f.opts||[],m=f.off&&i.length;var n=function(a,l){var k=e.id+"|"+f.label+"|"+(a?c(a[1]):""),h={sec:e.id,card:e.title,row:f,k:a?a[0]:null,w:a?[c(a[1]),c(a[3])]:null,t:a?[f.label,c(a[1])]:[f.label],why:j||(l?b(l):""),open:o||j?null:f.when.open},i=g[k];if(i!=null){if(d[i].why&&!h.why)d[i]=h;return;}g[k]=d.length;d.push(h);};var k=m?i.map(function(b){return j?"":f.off(a,b[0]);}):[];n(null,j?"":m?(k.every(Boolean)?k[0]:""):f.off&&!i.length?f.off(a):"");i.forEach(function(b,a){n(b,k[a]);});});});return d;}
function g(g,h){var f=e(h).split(/\s+/).filter(Boolean),d=[];if(!f.length)return d;var a=function(a){return f.every(function(c){for(var b=a.indexOf(c);b>=0;b=a.indexOf(c,b+1))if(!b||!/[a-z0-9]/.test(a.charAt(b-1)))return true;return false;});};g.forEach(function(g,k){var j=c([g.t[0]]),i=a(j),h=-1;if(g.w)h=!i&&a(c([g.t[0]].concat(g.w)))?2:-1;else h=i?([b(g.t[0]),g.t[0]].some(function(a){return e(a).indexOf(f[0])===0;})?0:1):a(c([g.t[0],g.row.find]))?3:a(c([g.t[0],g.card]))?4:-1;if(h>=0)d.push([h+(g.why?.5:0),k,g]);});return d.sort(function(a,b){return a[0]-b[0]||a[1]-b[1];}).map(function(a){return a[2];});}
function d(c){var m=c.id,e=null,t=[],C=null,r=false,s="",I=false,p=false,v=false,q=false,n=false,B=0,H=0,E=null,l=null,y=false,J="";var D=PORTAL.finder({id:m+"-find",label:"Find a setting",place:"Find a setting: border, euro, sort",list:"Settings found",lines:function(a){return a?g(h(t,C),a):[];},said:function(a){return a?[[a.toLocaleString("en-US"),true],[a===1?"setting found":"settings found"]]:[["Nothing by that word. Try border, euro or sort."]];},row:function(c){var e=c.t.map(function(a){return name(b(a));}).join(": "),d=a("span",{cls:"tg-t",translate:"no",text:e});if(c.why)d.appendChild(a("small",{text:c.why}));return{t:d,s:c.card,dim:!!c.why,title:c.why||null,at:{"data-row":c.row.id||c.row.key,"data-v":c.k}};},take:function(a){S(a);},opened:function(a){M.hidden=c.cards.hidden=a;}}),N=D.key,A=D.seek;var d=a("div",{cls:"tg-late",id:m+"-late",role:"group","aria-label":"Used lately"}),o=a("p",{cls:"tg-why",id:m+"-why",role:"status"}),M=a("div",{cls:"tg-help"},[d,o]),F=a("div",{cls:"tg",id:m+"-guide"},[A,M]);function z(b){if(o.textContent===b||(!b&&!o.firstChild))return;o.style.minHeight=b?"":o.offsetHeight+"px";o.textContent="";if(b)o.appendChild(a("span",{text:b}));}
function u(a){if(l){l.classList.remove("tg-ready");l.removeAttribute("aria-describedby");}l=a&&document.getElementById(a);if(l){l.classList.add("tg-ready");l.setAttribute("aria-describedby",m+"-why");}}
function G(){clearTimeout(B);r=true;s=c.kind()||s;q=false;z("");u("");}
function R(){q=true;n=false;clearTimeout(B);if(p)return;if(v){n=true;x();}else B=setTimeout(function(){n=true;x();},k);}
function x(){if(!q||!n||p||y||!e||!e.el.isConnected||!A.hidden)return;var a=c.kind();if(!a)return;q=false;var h=e.el.querySelector('[data-sec="'+m+'-formula"]'),g=c.formula()&&!!h&&h.classList.contains("open"),j=a!==s||(!r&&g!==I),b=c.looks&&c.looks()&&/^(cols|all)$/.test(a)?["look","Look is open: here a look goes on whole columns."]:f[g?"formula":a],d;if(r&&!(j&&v))return;if(c.busy(a))return;if(!j&&!r)return;s=a;I=g;r=false;d=b&&t.filter(function(a){return a.id===m+"-"+b[0]&&(!a.when||a.when(C));})[0];u("");if(!d){z("");return;}
if(d.lead){z(i);u("pn-sec-"+d.id);if(l)l.scrollIntoView({block:"nearest"});return;}
t.forEach(function(a){e.open(a.id,a===d);});z(b[1]);if(b[2])u(c.sum);U(m+"-"+b[0]);}
function U(k){var i=[].slice.call(e.el.querySelectorAll(".pn-sec")).filter(function(a){return!a.hidden;}),d=8,h=8,top=0,f=0,a;i.forEach(function(b){a=b.firstElementChild.offsetHeight+2;if(b.getAttribute("data-sec")===k){a+=b.querySelector(".pn-bi").scrollHeight;top=d;f=d+a;}d+=a+h;});var b=Math.max(0,Math.min(f+8-c.cards.clientHeight,top-8)),j=0,g=function(){if(!e)return;c.cards.scrollTop=b;if(b&&++j<24&&Math.abs(c.cards.scrollTop-b)>1)requestAnimationFrame(g);};g();}
function K(a){v=true;if(a.button)return;p=true;}function Q(){if(!p)return;p=false;if(q){n=true;x();}}function P(){v=false;}
c.sheet.addEventListener("pointerdown",K,true);c.sheet.addEventListener("keydown",P,true);["pointerup","pointercancel"].forEach(function(a){window.addEventListener(a,Q,true);});function T(){var e=c.lately(),f;d.hidden=!e;if(!e)return;f=JSON.stringify(e.map(function(a){return[a.id,a.t,a.dot,a.on];}));if(f===J)return;J=f;var h=d.contains(document.activeElement)&&document.activeElement.id;d.textContent="";d.appendChild(a("span",{cls:"tg-h",text:"Used lately"}));if(!e.length)d.appendChild(a("span",{cls:"tg-none",text:"Your last choices stand here."}));e.forEach(function(c){var f=c.say.map(function(a){return name(b(a));}).join(": "),e=a("button",{type:"button",cls:"pn-chip tg-chip"+(c.on?" on":""),id:c.id,title:f,"aria-label":f,"aria-current":c.on?"true":null},[c.dot?a("i",{cls:"tg-dot",style:"--c:"+c.dot}):null].concat(c.t.map(function(b){return a("span",{text:b[0],translate:b[1]?"no":null});})));e.addEventListener("click",function(){c.fn();});d.appendChild(e);});if(h){var g=document.getElementById(h);if(g)g.focus({preventScroll:true});}L();}
function L(){var a=[].slice.call(d.querySelectorAll(".tg-chip"));a.forEach(function(a){a.hidden=false;});if(a.length&&d.clientWidth)a.forEach(function(b){if(b.offsetTop>a[0].offsetTop+4)b.hidden=true;});}
d.addEventListener("keydown",function(b){var a=[].slice.call(d.querySelectorAll(".tg-chip:not([hidden])")),c=a.indexOf(document.activeElement),e=c<0?null:PORTAL.menu.step(a.length,c,b.key);if(e==null)return;b.preventDefault();b.stopPropagation();a[e].focus();});function O(a){D.open(a);}
function S(a){if(a.why){PORTAL.said.say(a.why,{undo:false});return;}O(false);G();var d=t.filter(function(b){return b.id===a.sec;})[0];if(d&&d.lead)d.lead();if(a.open)a.open();if(!d||!d.lead)e.open(a.sec,true);c.paint();var h=document.getElementById(a.row.id),k=e.el.querySelector('[data-sec="'+a.sec+'"]'),b=h&&h.closest(".pn-row")||k.querySelector('.pn-row[data-key="'+(a.row.dkey||a.row.key)+'"]'),i=b&&(a.k!=null&&document.getElementById(a.row.id+"-"+a.k)||b.querySelector("button:not(:disabled):not([tabindex='-1']),input,select,textarea"));if(!b)return;if(E)E.classList.remove("tg-lit");clearTimeout(H);E=b;b.classList.add("tg-lit");H=setTimeout(function(){b.classList.remove("tg-lit");},j);if(i)i.focus({preventScroll:true});var f=c.cards.getBoundingClientRect(),g=b.getBoundingClientRect();if(g.top<f.top+8||g.bottom>f.bottom-8)c.cards.scrollTop+=g.top-f.top-Math.max(8,(f.height-g.height)/3);}
var w=window.ResizeObserver?new ResizeObserver(L):null;if(w)w.observe(F);return{el:F,key:N,chose:R,hand:G,take:function(a,c,b){e=a;t=c;C=b;s=r?s:"";q=true;n=n||!p;u("");a.el.addEventListener("click",function(a){if(a.target.closest(".pn-fold"))G();},true);},paint:function(a){y=!!a;N.hidden=F.hidden=y;if(y){if(!A.hidden)O(false);return;}if(c.cards.hidden&&A.hidden)c.cards.hidden=false;T();x();},shut:function(){clearTimeout(B);clearTimeout(H);c.sheet.removeEventListener("pointerdown",K,true);c.sheet.removeEventListener("keydown",P,true);["pointerup","pointercancel"].forEach(function(a){window.removeEventListener(a,Q,true);});if(w)w.disconnect();e=null;}};}
d.list=h;d.find=g;d.FITS=f;return d;})();PORTAL.shell.lang.more(PORTAL.cutTguideSentencesSearchWords.TGUIDE_WORDS);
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
function typed(l, n) {
var by =   new Map(), all;
l.forEach(function(p) {
p.forEach(function(a) {
var t = a.k === "put" || a.k === "edit" || a.k === "paste" ? String(a.t != null ? a.t : a.text || "").split(/[\t\n]/)[0].trim() : "";
if (!t) return;
var k = a.k + String(a.at || JSON.stringify(a.box));
by["delete"](k);
by.set(k, t);
});
});
all = Array.from(by.values()).reverse();
return { words: all.slice(0, n), more: Math.max(0, all.length - n) };
}
function sameTyping(a, b) {
return a.k === "put" && b.k === "put" && !!a.was && a.was === b.was && a.at[0] === b.at[0] && a.at[1] === b.at[1];
}
function typedChanges(X) {
var MANY = 2e4, AT =   new WeakMap();
function mark(s) {
var n = X.rows(s), t = 7, eat = function(r2) {
r2.forEach(function(w) {
w = String(w == null ? "" : w);
for (var i = 0; i < w.length; i++) t = t * 31 + w.charCodeAt(i) >>> 0;
t = t * 31 + 9 >>> 0;
});
};
var m = X.cols(s), row = function(r2) {
var l = [];
for (var c = 0; c < m; c++) l.push(X.raw(s, r2, c));
return l;
}, r;
for (r = 0; r < Math.min(200, n); r++) eat(row(r));
for (r = Math.max(200, n - 200); r < n; r++) eat(row(r));
return [n, m, t].join(".");
}
function part(parts, nodes) {
var at =   new Map(), keep = 0, from = 0, n, out = [], i, a, x, whole = true;
nodes.forEach(function(q, i2) {
at.set(q, i2);
});
while (keep < parts.length && at.has(parts[keep].end) && at.get(parts[keep].end) >= from) {
from = at.get(parts[keep].end) + 1;
keep++;
}
n = keep ? parts[keep - 1].n : 0;
if (from >= nodes.length && keep === parts.length) return null;
for (i = from; i < nodes.length; i++) {
a = Object.assign({}, nodes[i].a);
delete a.was;
if (nodes[i].j) a.j = 1;
if (a.of) {
x = nodes[i].of;
delete a.of;
if (x && x.n === 0) a.from0 = { at: 0 };
else if (x && AT.has(x) && at.has(x)) a.from0 = { at: AT.get(x) };
else {
x = nodes[i].a.of;
if (X.rows(x) * X.cols(x) > MANY) {
whole = false;
break;
}
a.from0 = { table: X.table(x) };
}
}
a = JSON.parse(JSON.stringify(a));
if (out.length && sameTyping(nodes[i - 1].a, nodes[i].a)) out[out.length - 1] = a;
else out.push(a);
AT.set(nodes[i], n + out.length);
}
return { keep, acts: out, end: nodes[i - 1] || null, n: n + out.length, whole };
}
function replay(parts, sheet) {
var s = sheet, all = [], need = {}, held = {}, i = 0, ends = [], trail = [];
parts.forEach(function(l, k) {
l.forEach(function(a) {
if (a.from0 && a.from0.at != null) need[a.from0.at] = 1;
all.push([a, k]);
});
});
if (need[0]) held[0] = s;
var note = function(k) {
var l = X.steps(s);
ends[k] = { end: l[l.length - 1] || null, n: i };
};
return { ends, parts: ends, trail, sheet: function() {
return s;
}, more: function(ms) {
for (var t = X.now(); i < all.length && X.now() - t < ms; ) {
var a = all[i][0], k = all[i][1], f = a.from0, one = !a.j, bx;
if (a.j) {
a = Object.assign({}, a);
delete a.j;
}
if (f) {
a = Object.assign({}, a);
delete a.from0;
a.of = f.at != null ? held[f.at] || s : X.sheet(f.table);
}
var was = s;
s = X.act(s, a);
i++;
bx = Array.isArray(a.box) ? a.box[0] : a.box;
if (s !== was && (one || !trail.length)) {
trail.push({ s: was, at: Array.isArray(a.at) && a.at.length === 2 ? a.at.slice() : bx && bx.r0 >= 0 && bx.c0 >= 0 ? [bx.r0, bx.c0] : null });
if (trail.length > 50) trail.shift();
}
if (need[i]) held[i] = s;
var l = X.steps(s), z = l[l.length - 1];
if (z) AT.set(z, i);
if (i === all.length || all[i][1] !== k) note(k);
}
return i >= all.length;
} };
}
return { mark, part, replay };
}
var names = { cutUnsavedSheetTypedChanges: { typed, typedChanges } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/unsaved-sheet-typed-changes.ts", "carried": ["cutUnsavedSheetTypedChanges"], "dropped": [], "where": [] });
})();
PORTAL.unsaved=(function(){"use strict";var a=PORTAL;var g=500,d=[],c=[];function b(){return a.ingest&&a.ingest.unsaved;}
function h(e){var a={id:e.id},c=[],l=0,f=false,h=false,i="",p=false,j="",o=Math.random().toString(36).slice(2,10),k=function(){return e.more?e.more():{};},m=function(a){return Object.assign({when:new Date().toISOString(),base:e.base,by:o},a);};function n(a){if(f||a===p)return;p=a;if(e.full)e.full(a);}
a.soon=function(){if(f)return;clearTimeout(l);l=setTimeout(a.now,g);};a.now=function(r){clearTimeout(l);var o=b(),d,g,p=0,q;if(f||!o||(e.held&&e.held()))return;if(h){d=r===true&&e.take([]);g=k();if((d&&d.acts.length)||(r===true&&g.bar))o.put(a.id,m(g),-1,d?d.acts:[],true);return;}
if(r===true){d=e.take(c);if(d){c=c.slice(0,d.keep);if(d.acts.length)c.push(d);}while(p<c.length&&!c[p].acts.length)p++;g=k();q=c.slice(p).reduce(function(a,b){return a.concat(b.acts);},[]);if(!c.length&&!g.bar){if(d)o.drop(a.id);return;}if(d||q.length||JSON.stringify(g)!==i){i=JSON.stringify(g);o.put(a.id,m(g),p,q,true,j||undefined).then(null,function(){});}return;}
g=k();d=e.take(c)||((c.length||g.bar)&&JSON.stringify(g)!==i?{keep:c.length,acts:[]}:null);if(!d)return;c=c.slice(0,d.keep);if(d.acts.length)c.push(d);i=JSON.stringify(g);if(!c.length&&!g.bar){o.drop(a.id);return;}
o.put(a.id,m(g),d.keep,d.acts,false).then(function(b){if(b!==false)d.acts=[];if(b===false&&!f){c=[];a.now();}else n(!!o.room&&!o.room());},function(){c=[];i="";n(true);});};a.over=function(c){clearTimeout(l);f=true;d=d.filter(function(b){return b!==a;});if(c&&b())b().drop(a.id);};a.back=function(g){var d=b();if(!d)return Promise.resolve("");h=true;return d.get(a.id,e.base).then(function(b){if(f||!b||!(b.parts.length||b.head.bar)){h=false;a.soon();return"";}if(b.head.base!==e.base)return d.aside(a.id).then(function(){h=false;a.soon();return"other";});if(g)g(true,b.head);return new Promise(function(m){var l=e.redo(b.parts);(function e(){if(f){m("");return;}if(!l.more(24)){setTimeout(e,0);return;}c=l.parts.map(function(a){return Object.assign({},a,{acts:[]});});i=JSON.stringify(k());j=b.head.by||"-";d.put(a.id,Object.assign({},b.head,{by:o,lost:undefined}),b.parts.length,[],false,j).then(function(b){j="";if(b===false&&!f){c=[];a.now();}},function(){c=[];j="";});h=false;if(g)g(false);m("back");a.soon();})();});});};a.busy=function(){return h;};d.push(a);if(b()&&b().room&&!b().room())setTimeout(function(){n(true);},0);return a;}
function m(d){var b=new Date(d.when),c=function(a){return(a<10?"0":"")+a;};return(b.toDateString()===new Date().toDateString()?"":a.sources.when(d.when)+", ")+c(b.getHours())+":"+c(b.getMinutes());}
function i(a){c.push(a);return function(){c=c.filter(function(b){return b!==a;});};}
function f(a){d.forEach(function(b){b.now(a||undefined);});c.slice().forEach(function(b){try{b(a);}catch(a){}});}
if(typeof addEventListener==="function"){addEventListener("pagehide",function(){f(true);});if(typeof document!=="undefined")document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")f(false);});}
var e=a.cutUnsavedSheetTypedChanges.typedChanges({rows:function(b){return a.cells.rows(b);},cols:function(b){return a.cells.cols(b);},raw:function(d,c,b){return a.cells.raw(d,c,b);},steps:function(b){return a.cells.steps(b);},act:function(c,b){return a.cells.act(c,b);},sheet:function(b){return a.cells.sheet(b);},table:function(b){return a.cells.table(b);},now:function(){return Date.now();}});var n=a.cutUnsavedSheetTypedChanges.typed,j=e.mark,k=e.part,l=e.replay;if(b()&&b().settle)b().settle();return{keeper:h,leaving:i,since:m,typed:n,mark:j,part:k,replay:l};})();
