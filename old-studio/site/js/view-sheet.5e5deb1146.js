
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
function asSaid(t) {
return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim();
}
function sheetJoined(d, measures, ask) {
var C = {};
d.cols.forEach(function(n, i) {
C[n] = i;
});
(d.links || []).forEach(function(l) {
var o = ask.other(l.to);
if (!o || C[l.a] == null || !d.dims[l.a] || !o.dims[l.b]) return;
var bi = o.cols.indexOf(l.b), pl = function(v) {
return Array.isArray(v) ? v[0] : v;
}, wi = o.cols.indexOf("~n"), theirs = o.dims[l.b].map(asSaid), fa = (d.face || {})[l.a], fb = (o.face || {})[l.b], ai = C[l.a], tot = {};
var names2 = d.dims[l.a].map(function(n) {
var w = [asSaid(n)];
if (fa === 1 || fb === 1) ask.meet(o.dims[l.b], n, fb, fa).forEach(function(i) {
if (w.indexOf(theirs[i]) < 0) w.push(theirs[i]);
});
return w;
});
o.sums.concat(["rows"]).forEach(function(mk) {
var mi = o.cols.indexOf(mk), w = tot[mk] = {}, mean = mk !== "rows" && (o.avg || []).indexOf(mk) >= 0, x = mean ? ask.hundred(o, mk) : 1;
if (mean) o.rows.forEach(function(r) {
var id = asSaid(o.dims[l.b][r[bi]]), v = r[mi];
w[id] = ask.mean(w[id], Array.isArray(v) ? [v[0] * x, v[1]] : ask.value(v) === null ? null : v * x);
});
else o.rows.forEach(function(r) {
var id = asSaid(o.dims[l.b][r[bi]]);
w[id] = (w[id] || 0) + (mk === "rows" ? wi < 0 ? 1 : r[wi] : pl(r[mi]));
});
var label = (mk === "rows" ? "Rows" : o.labels[mk]) + " (" + o.title + ")";
measures["j" + l.id + "_" + mk] = {
label,
ids: function(r) {
return names2[r[ai]] || [void 0];
},
worth: function(id) {
return w[id] || (mean ? null : 0);
},
avg: mean || void 0,
pct: mean && ask.percent(o, mk) || void 0,
one: ask.word(label),
many: ask.word(label),
span: "all of " + o.title,
note: "Joined on " + d.labels[l.a],
seen: function(id) {
return Object.prototype.hasOwnProperty.call(tot.rows, id) ? tot.rows[id] : 0;
},
whole: function() {
var n = 0;
Object.keys(tot.rows).forEach(function(id) {
n += tot.rows[id];
});
return n;
},
of: o.title
};
});
});
}
var names = { cutSheetFiguresJoinedSource: { sheetJoined } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/sheet-figures-joined-source.ts", "carried": ["cutSheetFiguresJoinedSource"], "dropped": [], "where": [] });
})();
PORTAL.view("sheet",function(o,r){var a=PORTAL.kpiHost,d={},h={},e={},p=0,c=document.createElement("div");c.className="wrap sheet";function b(d,b,c){var a=document.createElement(d);if(b)a.className=b;if(c!=null)a.textContent=c;return a;}
function g(){var a=/^#page-([a-z0-9]{4,12})$/.exec(location.hash||"");return a?a[1]:"";}
function t(c,b,d){PORTAL.cutSheetFiguresJoinedSource.sheetJoined(c,d,{other:function(a){return PORTAL.sources.renamed(b.data(a));},meet:function(a,b,d,c){return PORTAL.names.meet(a,b,d,c);},hundred:function(c,b){return a.hundred(c,b);},percent:function(c,b){return a.percent(c,b);},mean:PORTAL.figures.mean,value:PORTAL.figures.value,word:function(a){return PORTAL.exact.word(a);}});}
function n(d){var b=PORTAL.ingest,a=d&&d.rows,c=Array.isArray(a)?(b&&b.mark?b.mark(a):""):a&&typeof a.v==="string"?a.v:"";return/^[a-z0-9]{6,30}$/.test(c)?c:"";}
function m(k,a,b,d){var c=PORTAL.ledger,e=PORTAL.sources,g=n(a);if(!g||!c||!c.print||!b||!Array.isArray(b.cols))return null;var i=(e&&e.PART)||100000,f=b.dims&&typeof b.dims==="object"?b.dims:{};var j=Object.keys(f).sort().map(function(b){var a=f[b];return b+":"+(Array.isArray(a)&&a.length<=i?c.once(a,"\u0001names",function(){return c.print([a]);}):"");});var h=(Array.isArray(a.links)?a.links:[]).map(function(a){return[a,a&&d&&d.data?n(d.data(a.to)):""];});return{id:"page-"+(a.of&&a.of.id?a.of.id:k),made:g+"."+c.print(JSON.stringify([b.cols,b.sums||[],b.avg||[],b.month||"",a.kinds||null,a.calc||[],a.names||null,h,j].concat(a.look&&a.look.mine?[a.look.mine]:[],b.over?[b.over]:[])))};}
function j(e,d){var b=PORTAL.keptAnswers,c=e&&d?d.data(e):null,a=null;try{a=c&&b&&b.lines?m(e,c,PORTAL.sources.derive(c),d):null;}catch(b){a=null;}if(a)b.lines(a.id,a.made);return a?a.id:"";}
function q(b,d){var a=PORTAL.keptAnswers,c=Date.now();(function e(){setTimeout(function(){var f=b&&a&&a.state?a.state(b):null;if(!f||f.ready||Date.now()-c>250)d();else e();},0);})();}
function k(i,d,e){var n=!(e.cols&&e.cols.length),b=PORTAL.sources.derive(e);var f=a.described(b),k=f.C,h=f.DIMS,g=f.measures;t(b,d,g);var c={root:o,ctx:r,view:"sheet",key:"page-"+i,title:b.title,money:b.source,data:{dims:b.dims,cols:b.cols,rows:b.rows},DIMS:h,shown:Array.isArray(b.filters)?b.filters:null,measures:g,words:["row","rows"],table:b};var l=PORTAL.sources,j=function(c,d,f){return l.calledBy(c).map(function(h){var i=c===e?a.things(Object.assign({},b,{labels:Object.assign({},b.labels,h)})):null,g={};Object.keys(h).forEach(function(a){g[d(a)]=f(h[a]);});if(i)g.rows=i.label;return g;});};if(Array.isArray(e.called))c.called=j(e,String,String);(b.links||[]).forEach(function(b){var a=b&&d&&d.data?d.data(b.to):null;if(a&&Array.isArray(a.called))c.called=(c.called||[]).concat(j(a,function(a){return"j"+b.id+"_"+a;},function(b){return b+" ("+a.title+")";}));});if(b.month){c.month=function(a){return a[k.month];};c.monthName=(b.labels||{}).month||"";}
(b.said||[]).forEach(function(d){var a=PORTAL.sources.dayAt(b,d);if(a>=0)(c.days=c.days||{})[d]=a;});if(b.cols.indexOf("~n")>=0)c.summed=true;if(b.tpl&&b.tpl.by==="keys"){if(PORTAL.assist)c.tpl=PORTAL.assist.keyed(b.tpl);}
else if(b.tpl&&PORTAL.gallery)c.tpl=PORTAL.gallery.clean(b.tpl,b.tpl.from);if(Array.isArray(b.charts)&&b.charts.length)c.charts=b.charts;if(n)c.none=true;else c.lines=m(i,e,b,d);if(d&&d.stamp)c.stamp=function(a){return PORTAL.stamp.rows(d.stamp({page:"page-"+i,board:a}),new Date());};if(!h.length)c.first={form:"columns",m:Object.keys(g)[0],dims:["month"],size:"w6"};return c;}
function s(i,c,j,h){var e=new Map(),d=25000,f=null,g=[],b=0;c.rows.forEach(function(b,a){e.set(b,a);});var a=j.map(function(a){return e.get(a);});return new Promise(function(j,e){(function m(){try{var l=PORTAL.sources.sheet(null,{table:c,rows:a,from:b,to:b+d});f=l.head;l.rows.forEach(function(a){g.push(a);});b+=d;if(b<a.length){setTimeout(m,0);return;}
var name=String(i).replace(/[\\/:*?"<>|]+/g," ").replace(/\s+/g," ").trim().slice(0,80)||"lines",k=function(a){return a.toLocaleString("en-US");};Promise.resolve(PORTAL.sheet(r,name+(h&&h.length?"":" lines"),i,f,g,null,{more:h})).then(function(){PORTAL.shell.say(i+" downloaded: "+k(a.length)+(a.length===c.rows.length?a.length===1?" row":" rows":" of "+k(c.rows.length)+" rows"));j();},e);}catch(a){e(a);}})();});}
function f(){var a=PORTAL.editor&&PORTAL.editor.current?PORTAL.editor.current():null;if(!a||!a.draws||!a.draws(l))l();}
function l(){var h=g(),l=PORTAL.shell.pages,A=h&&l?l.data(h):null,m="page-"+h;var x=h&&l&&l.state?l.state(h):"",H=++p;if(!x&&e[h]&&!d[m]){var D=e[h];delete e[h];i(h);if(d[m]){q(D===1?"":D,function(){if(p===H&&g()===h)f();});return;}}
c.textContent="";if(x){if(x==="reading")e[h]=j(h,l)||1;c.appendChild(b("p","empty sh-reading",x==="lost"?"The rows of this data source could not be read in this browser.":"Reading its rows\u2026"));return;}
var top=b("div","xp-top");if(!A||!a||!a.page){c.appendChild(b("div","empty","This page is not in this browser. Pages made from a file are kept in the browser they were made in."));return;}
var r=b("span","sm-acts");function name(a,b){a.title=b;a.setAttribute("aria-label",b);a.lastChild.textContent=b;}
function F(e,c,g,f,d){var a=b("button","btn sh-tool ico");a.type="button";a.id=e;a.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+f+'"/></svg>';a.appendChild(b("span","",c));name(a,c);a.addEventListener("click",d);return a;}
var E=F("sheet-remove","Remove this page","","M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13",function(){l.out(h);});E.classList.add("bad");if(l.can()){}
if(l.can()&&l.twin)r.appendChild(F("sheet-copy","Copy this dashboard","","M9 9h11v11H9zM5 15H4V4h11v1",function(){l.twin(h);}));r.appendChild(E);top.appendChild(r);var n=k(h,l,A);n.acts=top;n.head=function(){return b("h2","xp-title pg-t",n.title);};var u=a.page(n);c.appendChild(u);var z=a.why?a.why(m):null,w={};try{w=JSON.parse(localStorage.getItem("portal.built")||"{}")||{};}catch(a){}
var I=PORTAL.kpiLiveOf?(PORTAL.kpiLiveOf().stayed||{})[m]:0;if(z&&z.length&&!w[h]&&l.can()&&!I){var o=b("div","sh-built app-only"),v=b("button","btn","Got it"),C=b("span","sh-bic");o.id="sheet-built";v.type="button";v.id="sheet-built-ok";C.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';var y=b("div","sh-btx");y.appendChild(b("b","","Built at once from your figures, by fixed rules. Change anything: every tile has its own tools, and Standard in Saved views brings this back."));var G=b("ul");z.forEach(function(a){G.appendChild(b("li","",a));});y.appendChild(G);v.addEventListener("click",function(){w[h]=1;try{localStorage.setItem("portal.built",JSON.stringify(w));}catch(a){}o.remove();});o.appendChild(C);o.appendChild(y);o.appendChild(v);var t=u.querySelector(".xp-line");if(t&&t.parentNode)t.parentNode.insertBefore(o,t.nextSibling);else c.insertBefore(o,u);}
var B=l.here?PORTAL.shell.pages.here({page:m,board:u.board}):null;if(B)r.insertBefore(B,r.firstChild);if(a.api&&a.api[m]&&!n.none)a.api[m].lines=function(){return s(n.title,n.table,a.api[m].records(),a.api[m].hand?a.api[m].hand().figures(n.title):null);};if(a.api&&a.api[m]&&PORTAL.shell.editor)PORTAL.shell.editor("sheet",a.api[m]);d[m]=1;}
function i(c){var b=PORTAL.shell.pages,f=c&&b?b.data(c):null,e=PORTAL.kpiLiveOf?PORTAL.kpiLiveOf():null,g;if(!f||!e||!a||!a.page||(b.state&&b.state(c)))return;g=e.waking;e.waking="page-"+c;try{a.page(k(c,b,f));}finally{e.waking=g;}
d["page-"+c]=1;}
PORTAL.sheetWake=function(c){var a=String(c).replace(/^page-/,""),b=PORTAL.shell.pages,e=b&&b.state?b.state(a):"";if(d[c]||a===g())return;if(!e){i(a);return;}
if(e!=="reading"||h[a])return;h[a]=1;j(a,b);b.load(a).then(function(){delete h[a];PORTAL.sheetWake(c);PORTAL.farCame(c);});};PORTAL.sheetAgain=function(e,k){var c=String(e).replace(/^page-/,""),h=g(),j=PORTAL.shell.pages,b;delete d[e];if(a&&a.renew)a.renew(e);if(k)return;if(c===h){f();return;}
i(c);b=h&&j?j.data(h):null;if(b&&(b.links||[]).some(function(a){return a&&a.to===c;}))f();else PORTAL.farCame(e);};(o.getElementById("app")||o).appendChild(c);return{show:function(){f();}};});
