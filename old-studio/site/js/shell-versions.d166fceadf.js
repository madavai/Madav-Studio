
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
function matchHeads(was, now, labelled) {
var L = labelled, a = L(was.map(String)), b = L(now.map(String)), at = {}, used = {}, m = { heads: [], cols: { in: 0, out: 0 }, renamed: 0 };
a.forEach(function(t, i) {
at[t] = i;
});
var left = [];
b.forEach(function(t, j) {
if (at[t] !== void 0) {
m.heads.push([at[t], j]);
used[at[t]] = 1;
} else left.push(j);
});
var gone = a.map(function(t, i) {
return i;
}).filter(function(i) {
return !used[i];
});
left = left.filter(function(j) {
var k = gone.indexOf(j);
if (k < 0 || a.length !== b.length) return true;
gone.splice(k, 1);
m.heads.push([j, j]);
m.renamed++;
return false;
});
m.cols = { in: left.length, out: gone.length };
m.heads.sort(function(x, y) {
return x[1] - y[1];
});
return m;
}
function rowKey(row, side, M, fx) {
var t = "";
for (var i = 0; i < M.heads.length; i++) {
var c = M.heads[i][side], f = fx ? fx(c) : "";
t += (f === null ? "" : f ? "" + f : row[c] == null ? "" : row[c]) + "";
}
return t;
}
function inOrder(seq) {
var top = [], back = new Array(seq.length), i, lo, hi, mid, out = [];
for (i = 0; i < seq.length; i++) {
lo = 0;
hi = top.length;
while (lo < hi) {
mid = lo + hi >> 1;
if (seq[top[mid]] < seq[i]) lo = mid + 1;
else hi = mid;
}
back[i] = lo ? top[lo - 1] : -1;
top[lo] = i;
}
for (i = top.length ? top[top.length - 1] : -1; i >= 0; i = back[i]) out.push(i);
return out.reverse();
}
function ownFormula(t, r, whole2) {
return whole2 ? String(t).replace(/(\$?[A-Za-z]{1,3})(\$?)(\d+)/g, function(m, c, d, n) {
return c + (d ? d + n : "[" + (n - 1 - r) + "]");
}) : "=";
}
function sortedWay(n, get) {
var up = true, down = true, a = null, num = function(x2) {
var t = String(x2).replace(/[\s,$€£%]/g, "");
return t !== "" && isFinite(t) ? +t : null;
};
for (var i = 0; i < n && (up || down); i++) {
var b = get(i);
if (b == null || b === "") continue;
if (a !== null) {
var x = num(a), y = num(b), d = x !== null && y !== null ? x - y : String(a).localeCompare(String(b), void 0, { numeric: true, sensitivity: "base" });
if (d > 0) up = false;
if (d < 0) down = false;
}
a = b;
}
return up === down ? 0 : up ? 1 : -1;
}
function changedRows(kw, kn, cell, M) {
var out = { cells: M.renamed, sorted: false, moved: 0, in: { rows: 0, cols: M.cols.in }, out: { rows: 0, cols: M.cols.out } }, n = Math.min(kw.length, kn.length), top = 0, end = 0, by =   new Map(), i, j;
while (top < n && kw[top] === kn[top]) top++;
while (end < n - top && kw[kw.length - 1 - end] === kn[kn.length - 1 - end]) end++;
for (i = kw.length - end - 1; i >= top; i--) {
var l = by.get(kw[i]);
if (l) l.push(i);
else by.set(kw[i], [i]);
}
var got = [], used = {};
for (j = top; j < kn.length - end; j++) {
var q = by.get(kn[j]);
if (q && q.length) {
i = q.pop();
got.push([i, j]);
used[i] = 1;
} else got.push([-1, j]);
}
var stood = got.filter(function(x) {
return x[0] >= 0;
}), kept = inOrder(stood.map(function(x) {
return x[0];
})), U = [], V = got.filter(function(x) {
return x[0] < 0;
}).map(function(x) {
return x[1];
});
for (i = top; i < kw.length - end; i++) if (!used[i]) U.push(i);
out.moved = stood.length - kept.length;
var still = {}, from = new Int32Array(kn.length).fill(-1), near = [];
kept.forEach(function(x) {
still[x] = 1;
});
for (j = 0; j < kn.length; j++) if (j < top) from[j] = j;
else if (j >= kn.length - end) from[j] = j + kw.length - kn.length;
stood.forEach(function(x) {
from[x[1]] = x[0];
});
var few = U.length * V.length <= 4e4, all = M.heads.length, u0 = 0;
V.forEach(function(j2) {
if (u0 >= U.length) {
out.in.rows++;
return;
}
var best = u0, d = cell(U[u0], j2);
if (few) for (var k = 1; k < U.length && d > 1; k++) {
var e = cell(U[k], j2);
if (e < d) {
d = e;
best = k;
}
}
if (d >= all && all > 1) {
out.in.rows++;
return;
}
out.cells += d;
near.push(j2);
from[j2] = U[best];
if (few) U.splice(best, 1);
else u0++;
});
if (u0) U = U.slice(u0);
out.out.rows = U.length;
out.rows = { from, near, gone: U, moved: stood.filter(function(x, i2) {
return !still[i2];
}).map(function(x) {
return x[1];
}) };
return out;
}
function face(d) {
var s = d.sheet || {}, o = {};
Object.keys(s).forEach(function(k) {
var v = s[k];
if (k === "v" || k === "n" || k === "m" || v == null || Array.isArray(v) && (!v.length || k === "cw" && !v.some(Boolean)) || typeof v === "object" && !Object.keys(v).length) return;
o[k] = Array.isArray(v) && k !== "cw" && k !== "at" && k !== "tw" ? v.map(function(x) {
return JSON.stringify(x);
}).sort() : v;
});
if (o.at && o.at.every(function(x, i) {
return x === i;
})) delete o.at;
var ks = Object.keys(o).sort(), l = d.look && Object.keys(d.look).length ? d.look : null;
return JSON.stringify([ks.map(function(k) {
return [k, o[k]];
}), l, d.checks || null, d.kinds ? Object.keys(d.kinds).sort().map(function(k) {
return [k, d.kinds[k]];
}) : null]);
}
function alikeFaces(a, b) {
return face(a) === face(b);
}
var names = {
cutVersionsRowsColumnsTwo: { matchHeads, rowKey, inOrder, ownFormula, sortedWay, changedRows, alikeFaces }
};
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/versions-rows-columns-two.ts", "carried": ["cutVersionsRowsColumnsTwo"], "dropped": [], "where": [] });
})();
PORTAL.versions=(function(){"use strict";var a=PORTAL,l=30,s=86400000,u=2000,c="was:";function r(a){return(a<10?"0":"")+a;}
function b(b){var a=new Date(b);return isNaN(a)?"":a.getFullYear()+"-"+r(a.getMonth()+1)+"-"+r(a.getDate());}
function n(d,c){var a=new Date(d);a.setDate(a.getDate()-c);return b(a);}
function h(d,f){var a={},e=n(f,1),c={keep:[],drop:[]},g=+new Date(f);d.forEach(function(d){var c=b(d.at);if(!a[c]||a[c].at<=d.at)a[c]=d;});d.forEach(function(d){var f=b(d.left)>=e||(a[b(d.at)]===d&&b(d.left)>b(d.at)&&g-Date.parse(d.left)<=l*s);c[f?"keep":"drop"].push(d);});return c;}
function o(b,c){var a=[];Object.keys(b).forEach(function(c){b[c].slice(0,-1).forEach(function(b){a.push([c,b.id,b.left]);});});return a.sort(function(a,b){return a[2]<b[2]?-1:a[2]>b[2]?1:0;}).slice(0,c).map(function(a){return[a[0],a[1]];});}
function i(f){var b=f&&f.data,d=[],e=function(a){return!!a&&typeof a==="object"&&!Array.isArray(a)&&a.n>=0&&a.parts>=0;},c=function(b,a){if(e(a))d.push([b,a]);};if(!b||typeof b!=="object"||!e(b.rows))return d;c("rows",b.rows);if(b.dims&&!Array.isArray(b.dims))Object.keys(b.dims).forEach(function(a){c("dims/"+a,b.dims[a]);});c("typed",b.typed);if(b.sheet&&typeof b.sheet==="object"){c("sheet",b.sheet.rows);a.sources.SHEET_LISTS.forEach(function(a){c("sheet/"+a,b.sheet[a]);});}
a.sources.MAPS.forEach(function(a){if(b[a]&&typeof b[a]==="object")Object.keys(b[a]).forEach(function(d){c(a+"/"+d,b[a][d]);});});return d;}
function d(c,b){if(c===b)return true;if(c==null||b==null||typeof c!=="object"||typeof b!=="object")return c!==c&&b!==b;var a,e;if(Array.isArray(c)){if(!Array.isArray(b)||c.length!==b.length)return false;for(a=0;a<c.length;a++)if(c[a]!==b[a]&&!d(c[a],b[a]))return false;return true;}
if(Array.isArray(b))return false;e=Object.keys(c);if(e.length!==Object.keys(b).length)return false;for(a=0;a<e.length;a++)if(!Object.prototype.hasOwnProperty.call(b,e[a])||!d(c[e[a]],b[e[a]]))return false;return true;}
function q(i,e,q){var f=[],a=0,n=0,j=0,r=e.length-i.reduce(function(a,b){return a+b.length;},0);var m=function(f,c){if(c<a||c+f.length>e.length)return false;for(var b=0;b<f.length;b++)if(f[b]!==e[c+b]&&!d(f[b],e[c+b]))return false;return true;};var s=function(c,i){for(var f=1,h=0;f<=u&&h<4;f++)for(var g=-1;g<2;g+=2){var b=i+g*f;if(b<a||b+c.length>e.length||!d(c[0],e[b])||!d(c[c.length-1],e[b+c.length-1]))continue;h++;if(m(c,b))return b;}};var l=function(b){while(a<b){var c=b-a<=q*(i.length?1.5:1)?b-a:Math.min(q,b-a);f.push({from:-1,rows:e.slice(a,a+c)});a+=c;}};i.forEach(function(c,e){var d=n;n+=c.length;if(!c.length)return;var b=[d+j,d,d+r].filter(function(a){return m(c,a);})[0];if(b===undefined)b=s(c,d+j);if(b===undefined)return;l(b);j=b-d;f.push({from:e,rows:c});a=b+c.length;});l(e.length);for(var c=0;c<f.length;c++){var g=f[c],b=f[c-1],h=f[c+1],o=b?b.from:-1,p=h?h.from:i.length;if(g.from>=0||(b&&o<0)||p<0||p!==o+1)continue;var k=b||h;if(!k||k.rows.length+g.rows.length>q*1.5)continue;g.rows=b?b.rows.concat(g.rows):g.rows.concat(h.rows);f.splice(b?c-1:c+1,1);if(b)c--;}return f;}
function p(c,d,name){var b={},a={names:[],put:[],gone:[]};d.forEach(function(d,e){if(d<0){a.names.push(name());a.put.push(e);return;}a.names.push(c[d]);b[d]=1;if(d!==e)a.put.push(e);});c.forEach(function(d,c){if(!b[c])a.gone.push(c);});return a;}
function A(h,j){var i=n(j,1),a=[],e={},g={},d={},f=h.length>1;h.forEach(function(b){b.was.map(function(a){return{id:a.id,at:a.at,made:a.made,rows:a.rows};}).concat([{id:"",at:b.now.at,made:b.now.made,rows:b.now.rows}]).forEach(function(c){a.push({at:c.at,made:c.made,rows:c.rows,tab:b.id,v:c.id});});});a.sort(function(a,b){return a.at<b.at?1:a.at>b.at?-1:0;});var c=[];a.forEach(function(j){if(e[j.at])return;var m=(j.made&&j.made.set)||a.some(function(a){return a!==j&&a.at===j.at;}),o={},l=true,n=[];if(j.made&&j.made.set){if(g[m])return;g[m]=1;}e[j.at]=1;h.forEach(function(b){var a=b.id===j.tab?{id:j.v}:null;if(!a){if(b.now.at<=j.at)a={id:""};else b.was.forEach(function(b){if(b.at<=j.at)a={id:b.id};});}
if(!a){if(b.since&&b.since<=j.at)n.push(b.id);return;}o[b.id]=a.id;if(a.id)l=false;});if(c.length&&l)return;if(b(j.at)<i){if(d[b(j.at)])return;d[b(j.at)]=1;}
var k=j.made;if(k&&k.set&&k.k==="newer")k=Object.assign({},k,{rows:a.reduce(function(b,a){return b+(a.made&&a.made.set===k.set?a.made.rows:0);},0)});var q=f&&!m?j.tab:"",p=j.rows;if(k&&k.set&&k.k==="read")a.some(function(a){if(!a.made||a.made.set!==k.set||a.made.k==="read")return false;k=a.made;p=a.rows;q=f?a.tab:"";return true;});c.push({at:j.at,made:k,rows:p,tab:q,on:l,of:o,miss:n});});return c;}
function x(c){var a=[];c.forEach(function(e){var d=b(e.at),c=a[a.length-1];if(c&&c.day===d)c.lines.push(e);else a.push({day:d,lines:[e]});});return a;}
function E(c,b){return PORTAL.cutVersionsRowsColumnsTwo.matchHeads(c,b,a.sources.labelled);}
function H(c,d,a,b){return PORTAL.cutVersionsRowsColumnsTwo.rowKey.apply(this,arguments);}
function z(a){return PORTAL.cutVersionsRowsColumnsTwo.inOrder.apply(this,arguments);}
function y(b,a,c){return PORTAL.cutVersionsRowsColumnsTwo.ownFormula.apply(this,arguments);}
function J(b,a){return PORTAL.cutVersionsRowsColumnsTwo.sortedWay.apply(this,arguments);}
function w(d,c,b,a){return PORTAL.cutVersionsRowsColumnsTwo.changedRows.apply(this,arguments);}
function v(a,b){return PORTAL.cutVersionsRowsColumnsTwo.alikeFaces.apply(this,arguments);}
function D(l,j,e,b){b=b||{};var k=a.sources.rowsOf,c=b.edits,d={};var f=function(a){if(b.set)a.set=b.set;return a;};if(b.back)return f({k:"back",of:b.back});if(b.born)return{k:"in"};if(b.newer)return f({k:"newer",rows:k(e)-k(j||{}),file:String((e.source||{}).file||"")});if(b.saved){d.k="save";if(c){d.n=[c.cells,c.out.rows,c.in.rows,c.out.cols,c.in.cols];if(c.sorted)d.sorted=1;if(c.moved)d.moved=c.moved;if(!c.sorted&&!c.moved&&!d.n.some(Boolean)&&j){if(!b.look&&v(j,e))return null;var g=a.versdiff?a.versdiff.looks(b.look?Object.assign({},e,{look:b.look.look,sheet:b.look.sheet}):j,e):[];if(g.length){d.l=g.slice(0,3).map(function(a){return[a.names,a.off?1:0,a.where];});if(g.length>3)d.ln=g.length-3;}}}return f(d);}
if(b.read)return f({k:"read"});if(l===null)return f({k:"undo"});var h=String(l||""),i=": "+String(e.title||"");if(h.slice(-i.length)===i)h=h.slice(0,-i.length);return{k:"act",t:h};}
function I(b){if(!b)return["As it first stood here"];if(b.k==="act")return[b.t];if(b.k==="in")return["Brought in"];if(b.k==="undo")return["The change taken back"];if(b.k==="back")return["Brought back"];if(b.k==="read")return["Formulas follow a sheet they read"];var d=function(a){return a.toLocaleString("en-US");};if(b.k==="newer")return["A newer file",", ",!b.rows?"as many rows":d(Math.abs(b.rows))+(Math.abs(b.rows)===1?" row ":" rows ")+(b.rows>0?"more":"fewer")];if(!b.n)return["Saved"];var e=[["cell changed","cells changed"],["row deleted","rows deleted"],["row added","rows added"],["column deleted","columns deleted"],["column added","columns added"]],c=b.sorted?["Sorted"]:b.moved?[d(b.moved)+(b.moved===1?" row moved":" rows moved")]:[];if(b.l&&!c.length&&!b.n.some(Boolean))return a.versdiff.told(b.l,b.ln);b.n.forEach(function(a,b){if(!a)return;if(c.length)c.push(", ");c.push(d(a)+" "+e[b][a===1?0:1]);});return c.length?c:["Its look alone"];}
function j(){return a.ingest&&a.ingest.versions;}
var t=0;function e(){return Date.now().toString(36)+(t++).toString(36)+Math.random().toString(36).slice(2,7);}
function f(b){var a=b&&b.data&&b.data.rows;return a&&!Array.isArray(a)&&Array.isArray(a.names)?a.names:null;}
function k(e,b,h,f,g){var d={},a=c+h;f.forEach(function(a){a.names.forEach(function(a){d[a]=1;});});g.forEach(function(c){e["delete"](a+"~"+c.id+b.tail);c.names.forEach(function(c){if(!d[c])e["delete"](a+"#"+c+b.tail);});});if(f.length)e.put(f,a+b.tail);else e["delete"](a+b.tail);return d;}
function m(c){var b=Object.assign({},c,{when:0,made:0,tile:0,health:0}),a=b.data=Object.assign({},c.data);if(a.rows&&!Array.isArray(a.rows))a.rows=a.rows.n;a.source=Object.assign({},a.source,{edits:0});return JSON.stringify(b);}
function F(j,b,g,w,r,x){var n=a.sources,d=b.cut(g,w),s=n.bulk(w),o=c+g,u=i(d.head),v=j.get(b.key(g)),t=j.get(o+b.tail),l=new Date().toISOString();t.onsuccess=function(){var a=v.result||null,A=(t.result||[]).slice(),C=i(a),y=C.reduce(function(a,b){return a+b[1].parts;},0),c=f(a),z=r.was,E=z&&z.data&&Array.isArray(z.data.rows)?b.held(z.data.rows):"";if(!c)for(c=[];c.length<y;)c.push(e());var F=y&&a.data.rows.cuts,w=null,B=y&&E&&E===b.mark(a)?n.bulk(z):null;if(B&&B.length===C.length){if(!F)w=b.cut(g,z).parts;else{w=[];B.forEach(function(c,b){var a=0;F[b].forEach(function(b){w.push(c.slice(a,a+b));a+=b;});});}if(w.length!==y)w=null;}
if(w||!y){D(w||[]);return;}
w=[];c.forEach(function(d,c){var a=j.get(g+"#"+c+b.tail);a.onsuccess=function(){b.did("partGet");w[c]=a.result||[];if(!--y)D(w);};});function D(K){var B={},w=0,H=0,v=[],E=[],D=[];C.forEach(function(a){B[a[0]]=[w,a[1].parts];w+=a[1].parts;});u.forEach(function(e,f){var c=d.parts.slice(H,H+=e[1].parts),a=B[e[0]],b=q(a?K.slice(a[0],a[0]+a[1]):[],s[f],c[0].length);if(b.length>c.length*2+2)b=c.map(function(a){return{from:-1,rows:a};});e[1].parts=b.length;D.push(b.map(function(a){return a.rows.length;}));b.forEach(function(b){v.push(b.rows);E.push(b.from<0?-1:a[0]+b.from);});});var t=p(c,E,e),I=t.put.length>0||t.gone.length>0,i=r.made&&a?r.made:null,F=[];if(i&&!I&&m(a)===m(d.head))i=null;if(i){var J={id:e(),at:(a.made&&a.made.at)||r.since||a.when||l,left:l,made:a.made||null,rows:n.rowsOf(a.data||{}),names:c},y=a;if(w&&!f(a)){y=Object.assign({},a,{data:Object.assign({},a.data)});y.data.rows=Object.assign({},a.data.rows,{names:c});}j.put(y,o+"~"+J.id+b.tail);b.did("versPut");A.push(J);}
if(i||A.length){var z=h(A,l);A=z.keep;F=z.drop;var L=k(j,b,g,A,F);t.gone.forEach(function(a){if(L[c[a]]){j.put(K[a],o+"#"+c[a]+b.tail);b.did("versPart");}});}
d.head.made=i?Object.assign({at:l},i):(a&&a.made)||null;if(!d.head.made)delete d.head.made;var G=I||!b.mark(a)?(v.length?e():""):b.mark(a);if(v.length){d.head.data.rows.v=G;d.head.data.rows.names=t.names;d.head.data.rows.cuts=D;}
j.put(d.head,b.key(g));if(!t.put.length)b.did("headPut");t.put.forEach(function(a){j.put(v[a],g+"#"+a+b.tail);b.did("partPut");});if(v.length<w)b.drop(j,g,v.length);if(x)x(s,G);}};}
function B(e){var b=j(),d={now:null,was:[]};return b.tx("readwrite",function(g){var i=g.get(b.key(e)),f=g.get(c+e+b.tail);f.onsuccess=function(){var c=i.result;if(c)d.now={at:(c.made&&c.made.at)||c.when||"",made:c.made||null,rows:a.sources.rowsOf(c.data||{})};var j=h(f.result||[],new Date().toISOString());d.was=j.keep;if(j.drop.length)k(g,b,e,j.keep,j.drop);};return null;}).then(function(){return d;});}
function C(e,i){var b=j(),h=[],d=null,g=false;return b.tx("readonly",function(j){var k=j.get(b.key(e)),a=j.get(c+e+"~"+i+b.tail);a.onsuccess=function(){d=a.result||null;var l=f(k.result)||[],i={};l.forEach(function(b,a){i[b]=a;});(f(d)||[]).forEach(function(d,f){var a=j.get(i[d]===undefined?c+e+"#"+d+b.tail:e+"#"+i[d]+b.tail);a.onsuccess=function(){b.did("partGet");h[f]=a.result;if(a.result==null)g=true;};});};return null;}).then(function(){if(!d||g)return null;var b=a.sources.whole(d,h);delete b.made;return b;});}
var g="portal.versions";function G(){var a=j(),b={},d=0;return a.tx("readwrite",function(f){var e=f.getAllKeys(IDBKeyRange.bound(c,c+"\uffff"));e.onsuccess=function(){var g=(e.result||[]).map(String).filter(function(b){return b.slice(-a.tail.length)===a.tail&&!/[~#]/.test(b.slice(0,-a.tail.length));}),h=g.length;g.forEach(function(g){var e=f.get(g);e.onsuccess=function(){b[g.slice(c.length,-a.tail.length)]=e.result||[];if(--h)return;var j=0;Object.keys(b).forEach(function(a){j+=Math.max(0,b[a].length-1);});var i={};o(b,Math.ceil(j/4)).forEach(function(a){(i[a[0]]=i[a[0]]||{})[a[1]]=1;d++;});Object.keys(i).forEach(function(c){k(f,a,c,b[c].filter(function(a){return!i[c][a.id];}),b[c].filter(function(a){return i[c][a.id];}));});};});};return null;},true).then(function(){if(d)try{localStorage.setItem(g,"1");}catch(a){}return d;});}
function K(){var a=false;try{a=!!localStorage.getItem(g);localStorage.removeItem(g);}catch(a){}return a;}
return{inOrder:z,DAYS:l,WAS:c,dayOf:b,keep:h,oldest:o,marks:i,same:d,recut:q,plan:p,lines:A,days:x,made:D,said:I,match:E,rowKey:H,changed:w,sorted:J,formula:y,put:F,list:B,load:C,room:G,told:K};})();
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
var VERSDIFF_WORDS = [
["Looking for what was changed\u2026", "Recherche de ce qui a chang\xE9\u2026", "Buscando qu\xE9 cambi\xF3\u2026"],
["Nothing was changed here since the version before.", "Rien n\u2019a chang\xE9 ici depuis la version pr\xE9c\xE9dente.", "Nada cambi\xF3 aqu\xED desde la versi\xF3n anterior."],
["The first version kept: there is none before it to compare with.", "La premi\xE8re version gard\xE9e : aucune avant elle \xE0 comparer.", "La primera versi\xF3n guardada: no hay otra anterior con la que comparar."],
["This tab came in with this version.", "Cet onglet est arriv\xE9 avec cette version.", "Esta pesta\xF1a lleg\xF3 con esta versi\xF3n."],
["Its state before is let go, so nothing can be compared.", "Son \xE9tat d\u2019avant n\u2019est plus gard\xE9 : rien \xE0 comparer.", "Su estado anterior ya no se guarda: no hay nada que comparar."],
["nothing", "rien", "nada"],
["Row added", "Ligne ajout\xE9e", "Fila a\xF1adida"],
["Row moved", "Ligne d\xE9plac\xE9e", "Fila movida"],
["It stood in row", "Elle \xE9tait \xE0 la ligne", "Estaba en la fila"],
["Row deleted here", "Ligne supprim\xE9e ici", "Fila eliminada aqu\xED"],
["Column added", "Colonne ajout\xE9e", "Columna a\xF1adida"],
["Column deleted here", "Colonne supprim\xE9e ici", "Columna eliminada aqu\xED"],
["Worked out another way", "Calcul\xE9e autrement", "Calculada de otra forma"],
["1 column worked out another way", "1 colonne calcul\xE9e autrement", "1 columna calculada de otra forma"],
["Taken off", "Retir\xE9", "Quitado"],
["Number format", "Format des nombres", "Formato de los n\xFAmeros"],
["Words in a cell", "Mots dans une cellule", "Palabras de una celda"],
["Merged cells", "Cellules fusionn\xE9es", "Celdas combinadas"],
["Groups", "Groupes", "Grupos"],
["Column moved", "Colonne d\xE9plac\xE9e", "Columna movida"],
["Hidden now", "Masqu\xE9 maintenant", "Oculto ahora"],
["Shown again", "De nouveau affich\xE9", "Mostrado de nuevo"],
["It is hidden here", "C\u2019est masqu\xE9 ici", "Aqu\xED est\xE1 oculto"],
["It is not among the rows that show", "Ce n\u2019est pas parmi les lignes affich\xE9es", "No est\xE1 entre las filas que se ven"],
["Fill colour", "Couleur de fond", "Color de relleno"],
["Wrap", "Retour \xE0 la ligne", "Ajustar texto"]
];
var VERSDIFF_FRAMES = [
[/^([\d,]+) rows deleted here$/, ["$1 lignes supprim\xE9es ici", "$1 filas eliminadas aqu\xED"]],
[/^([\d,]+) columns deleted here$/, ["$1 colonnes supprim\xE9es ici", "$1 columnas eliminadas aqu\xED"]],
[/^([\d,]+) columns worked out another way$/, ["$1 colonnes calcul\xE9es autrement", "$1 columnas calculadas de otra forma"]],
[/^Change ([\d,]+) of ([\d,]+)$/, ["Changement $1 sur $2", "Cambio $1 de $2"]]
];
var names = { cutVersdiffSentencesThreeLanguages: { VERSDIFF_WORDS, VERSDIFF_FRAMES } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/versdiff-sentences-three-languages.ts", "carried": ["cutVersdiffSentencesThreeLanguages"], "dropped": [], "where": [] });
})();
(() => {
"use strict";
var isHolder = (x) => (typeof x === "object" || typeof x === "function") && x !== null;
function carry(shared, offered, list2) {
if (!isHolder(shared)) throw new Error(`The bridge (${list2.from}): the old shared name is not there.`);
for (const name of Object.keys(offered)) {
if (!list2.carried.includes(name) && !list2.dropped.includes(name)) {
throw new Error(`The bridge (${list2.from}): "${name}" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.`);
}
}
const order2 = [...list2.carried].sort((a, b) => a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0));
hang: for (const name of order2) {
if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
throw new Error(`The bridge (${list2.from}): "${name}" is still asked for by an old script, and the moved part does not offer it.`);
}
const steps = name.split(".");
const last = steps.pop();
let holder = shared;
for (const [i, step] of steps.entries()) {
const next = holder[step];
if (!isHolder(next) && list2.where.includes(name)) continue hang;
if (!isHolder(next)) {
throw new Error(`The bridge (${list2.from}): "${name}" cannot be hung, because "${steps.slice(0, i + 1).join(".")}" is not there yet. What offers it must stand earlier in the page.`);
}
holder = next;
}
holder[last] = offered[name];
}
}
function matchHeads(was, now, labelled) {
var L = labelled, a = L(was.map(String)), b = L(now.map(String)), at = {}, used = {}, m = { heads: [], cols: { in: 0, out: 0 }, renamed: 0 };
a.forEach(function(t, i) {
at[t] = i;
});
var left = [];
b.forEach(function(t, j) {
if (at[t] !== void 0) {
m.heads.push([at[t], j]);
used[at[t]] = 1;
} else left.push(j);
});
var gone = a.map(function(t, i) {
return i;
}).filter(function(i) {
return !used[i];
});
left = left.filter(function(j) {
var k = gone.indexOf(j);
if (k < 0 || a.length !== b.length) return true;
gone.splice(k, 1);
m.heads.push([j, j]);
m.renamed++;
return false;
});
m.cols = { in: left.length, out: gone.length };
m.heads.sort(function(x, y) {
return x[1] - y[1];
});
return m;
}
function rowKey(row, side, M, fx) {
var t = "";
for (var i = 0; i < M.heads.length; i++) {
var c = M.heads[i][side], f = fx ? fx(c) : "";
t += (f === null ? "" : f ? "" + f : row[c] == null ? "" : row[c]) + "";
}
return t;
}
function inOrder(seq) {
var top = [], back = new Array(seq.length), i, lo, hi, mid, out = [];
for (i = 0; i < seq.length; i++) {
lo = 0;
hi = top.length;
while (lo < hi) {
mid = lo + hi >> 1;
if (seq[top[mid]] < seq[i]) lo = mid + 1;
else hi = mid;
}
back[i] = lo ? top[lo - 1] : -1;
top[lo] = i;
}
for (i = top.length ? top[top.length - 1] : -1; i >= 0; i = back[i]) out.push(i);
return out.reverse();
}
function ownFormula(t, r, whole2) {
return whole2 ? String(t).replace(/(\$?[A-Za-z]{1,3})(\$?)(\d+)/g, function(m, c, d, n) {
return c + (d ? d + n : "[" + (n - 1 - r) + "]");
}) : "=";
}
function sortedWay(n, get) {
var up = true, down = true, a = null, num = function(x2) {
var t = String(x2).replace(/[\s,$€£%]/g, "");
return t !== "" && isFinite(t) ? +t : null;
};
for (var i = 0; i < n && (up || down); i++) {
var b = get(i);
if (b == null || b === "") continue;
if (a !== null) {
var x = num(a), y = num(b), d = x !== null && y !== null ? x - y : String(a).localeCompare(String(b), void 0, { numeric: true, sensitivity: "base" });
if (d > 0) up = false;
if (d < 0) down = false;
}
a = b;
}
return up === down ? 0 : up ? 1 : -1;
}
function changedRows(kw, kn, cell, M) {
var out = { cells: M.renamed, sorted: false, moved: 0, in: { rows: 0, cols: M.cols.in }, out: { rows: 0, cols: M.cols.out } }, n = Math.min(kw.length, kn.length), top = 0, end = 0, by =   new Map(), i, j;
while (top < n && kw[top] === kn[top]) top++;
while (end < n - top && kw[kw.length - 1 - end] === kn[kn.length - 1 - end]) end++;
for (i = kw.length - end - 1; i >= top; i--) {
var l = by.get(kw[i]);
if (l) l.push(i);
else by.set(kw[i], [i]);
}
var got = [], used = {};
for (j = top; j < kn.length - end; j++) {
var q = by.get(kn[j]);
if (q && q.length) {
i = q.pop();
got.push([i, j]);
used[i] = 1;
} else got.push([-1, j]);
}
var stood = got.filter(function(x) {
return x[0] >= 0;
}), kept = inOrder(stood.map(function(x) {
return x[0];
})), U = [], V = got.filter(function(x) {
return x[0] < 0;
}).map(function(x) {
return x[1];
});
for (i = top; i < kw.length - end; i++) if (!used[i]) U.push(i);
out.moved = stood.length - kept.length;
var still = {}, from = new Int32Array(kn.length).fill(-1), near = [];
kept.forEach(function(x) {
still[x] = 1;
});
for (j = 0; j < kn.length; j++) if (j < top) from[j] = j;
else if (j >= kn.length - end) from[j] = j + kw.length - kn.length;
stood.forEach(function(x) {
from[x[1]] = x[0];
});
var few = U.length * V.length <= 4e4, all = M.heads.length, u0 = 0;
V.forEach(function(j2) {
if (u0 >= U.length) {
out.in.rows++;
return;
}
var best = u0, d = cell(U[u0], j2);
if (few) for (var k = 1; k < U.length && d > 1; k++) {
var e = cell(U[k], j2);
if (e < d) {
d = e;
best = k;
}
}
if (d >= all && all > 1) {
out.in.rows++;
return;
}
out.cells += d;
near.push(j2);
from[j2] = U[best];
if (few) U.splice(best, 1);
else u0++;
});
if (u0) U = U.slice(u0);
out.out.rows = U.length;
out.rows = { from, near, gone: U, moved: stood.filter(function(x, i2) {
return !still[i2];
}).map(function(x) {
return x[1];
}) };
return out;
}
var NAMES = { b: "Bold", i: "Italic", u: "Underline", s: "Strikethrough", font: "Font", pt: "Text size", fw: "Weight", c: "Text colour", hl: "Highlight", "case": "Case", al: "Align", an: "Align", lh: "Line height", fill: "Fill colour", fill2: "Fill colour", ga: "Fill colour", dir: "Direction", list: "Bullets", wrap: "Wrap", ind: "Indent" };
var TABLE = { total: "Total row", head: "Header row", band: "Banded rows", bcol: "Banded columns", fcol: "First column", lcol: "Last column", st: "Table style", cv: "Colour by value", fl: "Filters", dv: "In cells", gb: "Groups", og: "Groups", fzr: "Freeze", fzc: "Freeze" };
var QUIET = { hc: 1, hr: 1, fr: 1, ln: 1 };
function low(t) {
return String(t == null ? "" : t).replace(/\s+/g, " ").trim().toLowerCase();
}
function list(v) {
return Array.isArray(v) ? v : [];
}
function js(v) {
return v && typeof v === "object" && !Array.isArray(v) ? "{" + Object.keys(v).sort().map(function(k) {
return k + ":" + js(v[k]);
}).join() + "}" : JSON.stringify(v === void 0 ? null : v);
}
function none(v) {
return v == null || v === 0 || v === "" || v === false || v === "none" || typeof v === "object" && !Object.keys(v).length;
}
function own(c, P) {
return P.sources.ownKey(c);
}
function frame(d, P) {
var S = P.sources, k = d.sheet && typeof d.sheet === "object" ? d.sheet : {}, T = Array.isArray(d.typed) && d.typed.length ? d.typed : null, L = d.labels || {}, by = {}, had = {}, f = { d, k, T, n: T ? T.length : S.rowsOf(d) + 1, h: T ? S.headAt(d) : 0, look: d.look || {} };
f.at = T ? S.rowsAt(d) : null;
f.head = T ? list(T[f.h]).map(String) : d.cols.map(function(c) {
return String(L[c] == null ? c : L[c]);
});
d.cols.forEach(function(c) {
by[low(L[c] == null ? c : L[c]).slice(0, 60)] = c;
});
f.file = T ? S.labelled(f.head).map(function(t, i) {
var c = by[low(t)];
if (c === void 0 || had[c]) return "#" + i;
had[c] = 1;
return c;
}) : d.cols.slice();
f.keys = f.file.concat(list(d.calc).map(function(z) {
return own(z, P);
}));
f.place = {};
f.file.forEach(function(c, i) {
f.place[c] = i;
});
f.row = function(i) {
return f.at ? f.at[i] : i;
};
f.order = (S.look.clean({ order: f.look.order }, f.keys).order || f.keys).slice();
f.shown = {};
f.order.forEach(function(c, i) {
f.shown[c] = i;
});
var R = S.renamed(d).labels || {};
f.name = function(c) {
var i = f.place[c], q;
if (R[c] != null && d.cols.indexOf(c) >= 0) return String(R[c]);
q = list(d.calc).filter(function(x) {
return own(x, P) === c;
})[0];
return q ? String(q.name) : (i === void 0 ? "" : String(f.head[i] || "").trim()) || "Column " + ((i || 0) + 1);
};
f.words = function(a, b) {
return T ? T.slice(a, b) : S.cells(d, { from: Math.max(0, a - 1), to: b - 1, head: a === 0 });
};
f.over = S.laidOver(k);
f.fills = !!list(k.ov).length;
f.fm = {};
list(k.fm).forEach(function(x) {
(f.fm[x[0]] = f.fm[x[0]] || {})[x[1]] = x[2];
});
f.rows = Math.max(+k.n || 0, f.n ? f.row(f.n - 1) + 1 : 0);
f.total = !!(k.tb && k.tb.total) || !!(f.look.tb && f.look.tb.total);
return f;
}
function rowsTo(A, B, from) {
var to = {};
from.forEach(function(i, j) {
if (i >= 0) to[A.row(i)] = B.row(j);
});
to[A.row(A.h)] = B.row(B.h);
return function(r) {
if (to[r] !== void 0) return to[r];
if (A.total && B.total && r === A.rows - 1) return B.rows - 1;
for (var q = r - 1, n = 1; q >= 0 && n < 200; q--, n++) if (to[q] !== void 0) {
r = to[q] + n;
return r < B.rows ? r : -1;
}
return -1;
};
}
function worn(f) {
var o = { W: {}, C:   new Map(), runs: {} }, l = f.look, put = function(r, c, k, v) {
var id = r + "|" + f.file[c], x;
if (f.file[c] === void 0) return;
x = o.C.get(id);
if (!x) o.C.set(id, x = { r, c: f.file[c] });
x[k] = v;
};
list(f.k.wr).forEach(function(q) {
if (f.file[q[0]] !== void 0) o.W[f.file[q[0]]] = Object.assign({}, q[1]);
});
["f", "nf", "bd", "runs"].forEach(function(k) {
list(f.k[k]).forEach(function(q) {
put(q[0], q[1], k, q[2]);
});
});
Object.keys(l.wear || {}).forEach(function(c) {
var nf = (o.W[c] || {}).nf, w = o.W[c] = Object.assign({}, l.wear[c]);
if (nf && !w.nf) w.nf = nf;
});
[["top", 0], ["end", f.rows - 1]].forEach(function(q) {
var at = l[q[0]] || {};
if (q[1] < 0) return;
Object.keys(at).forEach(function(c) {
var id = q[1] + "|" + c;
o.C.set(id, Object.assign(o.C.get(id) || {}, { r: q[1], c, f: at[c].f || 0, nf: at[c].nf || (o.W[c] || {}).nf || 0, bd: at[c].bd || 0 }));
});
});
o.eff = function(r, c) {
var w = o.W[c] || {}, x = o.C.get(r + "|" + c) || {}, y = {};
["f", "nf", "bd", "runs"].forEach(function(k) {
y[k] = x[k] !== void 0 ? x[k] || null : w[k] || null;
});
return y;
};
return o;
}
function apart(a, b) {
var o = {}, x = a.f || {}, y = b.f || {}, put = function(n, p, q) {
if (js(none(p) ? null : p) !== js(none(q) ? null : q)) o[n] = [none(q), js(q)];
};
Object.keys(Object.assign({}, x, y)).forEach(function(k) {
put(NAMES[k] || "Style", x[k], y[k]);
});
put("Number format", a.nf, b.nf);
put("Borders", a.bd, b.bd);
put("Words in a cell", a.runs, b.runs);
return o;
}
function boxes(cells) {
var L = [], up = {}, l = cells.slice().sort(function(a, b) {
return a[0] - b[0] || a[1] - b[1];
}), i, q, k, z = [];
for (i = 0; i < l.length; i++) {
q = L[L.length - 1];
if (q && q.r0 === l[i][0] && q.c1 === l[i][1] - 1) q.c1++;
else L.push({ r0: l[i][0], r1: l[i][0], c0: l[i][1], c1: l[i][1] });
}
L.forEach(function(b) {
k = b.c0 + ":" + b.c1;
q = up[k];
if (q && q.r1 === b.r0 - 1) q.r1 = b.r1;
else {
up[k] = b;
z.push(b);
}
});
return z;
}
function span(b, P) {
var A = P.formula.addr;
return b.r0 === b.r1 && b.c0 === b.c1 ? A(b.r0, b.c0) : A(b.r0, b.c0) + ":" + A(b.r1, b.c1);
}
function short(l) {
return l.slice(0, 3).join(", ") + (l.length > 3 ? "\u2026" : "");
}
function diffLooks(was, now, M, from, P) {
if (!was || !now || !Array.isArray(was.cols) || !Array.isArray(now.cols)) return [];
var S = P.sources, A = frame(was, P), B = frame(now, P), a = worn(A), b = worn(B), to, pair = {}, items = {}, by = {}, out = [];
M = M || matchHeads(A.head, B.head, P.sources.labelled);
if (!from) {
from = [];
if (A.n === B.n) for (var i = 0; i < A.n; i++) from.push(i);
}
to = rowsTo(A, B, from);
var back = {};
M.heads.forEach(function(q) {
pair[A.file[q[0]]] = B.file[q[1]];
});
list(was.calc).forEach(function(c) {
if (B.keys.indexOf(own(c, P)) >= 0) pair[own(c, P)] = own(c, P);
});
Object.keys(pair).forEach(function(c) {
back[pair[c]] = c;
});
var add = function(name, off, kind, v) {
var k = (off ? 1 : 0) + name, x = items[k] = items[k] || { name, off: !!off, cols: [], cells: [], rows: [], more: [] };
if (kind) x[kind].push(v);
};
var C = {};
B.keys.forEach(function(c) {
var o = back[c];
if (o === void 0) return;
C[c] = apart(a.W[o] || {}, b.W[c] || {});
Object.keys(C[c]).forEach(function(n) {
add(n, C[c][n][0], "cols", c);
});
});
var seen =   new Set(), cell = function(r0, c0, r, c) {
var id = r + "|" + c, d;
if (seen.has(id)) return;
seen.add(id);
d = apart(a.eff(r0, c0), b.eff(r, c));
Object.keys(d).forEach(function(n) {
if (C[c][n] && C[c][n][1] === d[n][1]) return;
add(n, d[n][0], "cells", [r, B.shown[c]]);
});
}, rowOf =   new Map();
a.C.forEach(function(x) {
var r = to(x.r), c = pair[x.c];
rowOf.set(r, x.r);
if (r >= 0 && c !== void 0) cell(x.r, x.c, r, c);
});
if (b.C.size) {
from.forEach(function(i2, j) {
if (i2 >= 0) rowOf.set(B.row(j), A.row(i2));
});
rowOf.set(B.row(B.h), A.row(A.h));
if (A.total && B.total) rowOf.set(B.rows - 1, A.rows - 1);
}
b.C.forEach(function(x) {
var r0 = rowOf.get(x.r), c0 = back[x.c];
if (r0 !== void 0 && c0 !== void 0) cell(r0, c0, x.r, x.c);
});
var wide = function(f, c) {
return (f.look.cw || {})[c] || f.place[c] !== void 0 && list(f.k.cw)[f.place[c]] || 0;
}, high = function(f) {
var o = Object.assign({}, f.k.rh);
if (list(f.look.high)[0]) o[0] = f.look.high[0];
return o;
}, hid = function(f) {
var o = {};
list(f.look.hide).forEach(function(c) {
o[c] = 1;
});
list(f.k.tb && f.k.tb.hc).forEach(function(c) {
o[f.file[c]] = 1;
});
return o;
};
var h0 = hid(A), h1 = hid(B), t0 = high(A), t1 = high(B), T1 = {}, s0 = {}, s1 = {};
B.keys.forEach(function(c) {
var o = back[c];
if (o === void 0) return;
if (Math.abs(wide(A, o) - wide(B, c)) > 5e-3) add("Column width", false, "cols", c);
if (!h0[o] !== !h1[c]) add(h1[c] ? "Hidden now" : "Shown again", false, "cols", c);
});
Object.keys(t0).forEach(function(r) {
var q = to(+r);
if (q >= 0) T1[q] = t0[r];
});
Object.keys(Object.assign({}, T1, t1)).forEach(function(r) {
if ((T1[r] || 0) !== (t1[r] || 0)) add("Row height", false, "rows", +r);
});
if ((A.look.rows || "") !== (B.look.rows || "") || (list(A.look.high)[1] || 0) !== (list(B.look.high)[1] || 0)) add("Row height", false);
list(A.k.hr).forEach(function(r) {
r = to(r);
if (r >= 0) s0[r] = 1;
});
list(B.k.hr).forEach(function(r) {
s1[r] = 1;
if (!s0[r]) add("Hidden now", false, "rows", r);
});
Object.keys(s0).forEach(function(r) {
if (!s1[r]) add("Shown again", false, "rows", +r);
});
var o0 = A.order.map(function(c) {
return pair[c];
}).filter(function(c) {
return c !== void 0;
}), place = {};
o0.forEach(function(c, i2) {
place[c] = i2;
});
var o1 = B.order.filter(function(c) {
return place[c] !== void 0;
}), still = {};
inOrder(o1.map(function(c) {
return place[c];
})).forEach(function(i2) {
still[i2] = 1;
});
o1.forEach(function(c, i2) {
if (!still[i2]) add("Column moved", false, "cols", c);
});
if ((A.look.hold || 0) !== (B.look.hold || 0)) add("Freeze", !B.look.hold);
var g = function(f, r) {
return list(f.k.mg).map(function(q) {
return [r ? r(q[0]) : q[0], f.file[q[1]], q[2], q[3]];
});
}, g0 = {}, g1 = {};
g(A, to).forEach(function(q) {
if (q[0] >= 0 && pair[q[1]] !== void 0) {
q[1] = pair[q[1]];
g0[q.join("|")] = q;
}
});
g(B).forEach(function(q) {
g1[q.join("|")] = q;
});
[[g1, g0, false], [g0, g1, true]].forEach(function(x) {
Object.keys(x[0]).forEach(function(k) {
if (x[1][k]) return;
var q = x[0][k], c = B.shown[q[1]], i2, j;
if (c === void 0) return;
for (i2 = 0; i2 < Math.min(q[2], 50); i2++) for (j = 0; j < Math.min(q[3], 50); j++) add("Merged cells", x[2], "cells", [q[0] + i2, c + j]);
});
});
var tb = function(f) {
var o = {}, x = f.k.tb || {}, y = f.look.tb || {};
Object.keys(x).forEach(function(k) {
o[k] = ["cv", "fl", "dv"].indexOf(k) >= 0 ? list(x[k]).map(function(r) {
return Object.assign({}, r, { c: f.file[r.c] });
}) : x[k];
});
return Object.assign(o, y);
}, b0 = tb(A), b1 = tb(B);
Object.keys(Object.assign({}, b0, b1)).forEach(function(k) {
if (QUIET[k]) return;
var n = TABLE[k] || "Table style", x = b0[k], y = b1[k];
if (["cv", "fl", "dv"].indexOf(k) < 0) {
if (js(none(x) ? null : x) !== js(none(y) ? null : y)) add(n, none(y));
return;
}
var on = function(l, p2) {
var o = {};
list(l).forEach(function(r) {
var c = p2 ? pair[r.c] : r.c, q2;
if (c === void 0) return;
q2 = Object.assign({}, r);
delete q2.c;
(o[c] = o[c] || []).push(js(q2));
});
return o;
}, p = on(x, true), q = on(y);
B.keys.forEach(function(c) {
if (js(p[c]) !== js(q[c])) add(n, !q[c], "cols", c);
});
});
var foot = function(f) {
return f.total ? js(f.fm[f.rows - 1] || null).replace(/(\$?[A-Za-z]{1,3})\$?\d+/g, "$1") : "";
};
if (A.total && B.total && foot(A) !== foot(B)) add("Total row", false);
var kinds = function(d, c) {
return d.kinds && d.kinds[c];
};
B.keys.forEach(function(c) {
if (back[c] !== void 0 && js(kinds(was, back[c])) !== js(kinds(now, c))) add("Column kinds", false, "cols", c);
});
if (js(was.checks) !== js(now.checks)) add("Checks", false);
Object.keys(items).forEach(function(k) {
var x = items[k], y, bx = boxes(x.cells), where = x.cols.map(B.name).concat(bx.map(function(z) {
return span(z, P);
}), x.rows.map(function(r) {
return String(r + 1);
})), id = (x.off ? 1 : 0) + js([x.cols, bx, x.rows]);
y = by[id];
if (y) {
if (y.names.indexOf(x.name) < 0) y.names.push(x.name);
return;
}
y = by[id] = { names: [x.name], off: x.off, cols: x.cols, boxes: bx, rows: x.rows, where: short(where) };
out.push(y);
});
return out;
}
function diffCompare(was, now, slices, P) {
var A = frame(was, P), B = frame(now, P), M = matchHeads(A.head, B.head, P.sources.labelled), whole2 = !M.cols.in && !M.cols.out, kw = [], kn = [];
var keys = function(f, side, to) {
return slices(f.n, 4e3, function(a, b) {
f.words(a, b).forEach(function(row, x) {
if (a + x === f.h) return;
var r = f.row(a + x), o = f.fm[r];
to.push(rowKey(row.map(function(t) {
return t == null ? "" : String(t).replace(/\s+/g, " ").trim();
}), side, M, o || f.fills ? function(c) {
return o && o[c] ? ownFormula(o[c], r, whole2) : f.over(r, c) ? null : "";
} : null));
});
});
};
return keys(A, 0, kw).then(function() {
return keys(B, 1, kn);
}).then(function() {
var split = function(t) {
return t.split("");
}, e = changedRows(kw, kn, function(i2, j2) {
var a = split(kw[i2]), b = split(kn[j2]), n = 0;
for (var c = 0; c < a.length; c++) if (a[c] !== b[c]) n++;
return n;
}, M), D = e.rows;
delete e.rows;
if (e.moved) e.sorted = M.heads.some(function(q, x) {
var z = sortedWay(kn.length, function(i2) {
return split(kn[i2])[x];
});
return z && z !== sortedWay(kw.length, function(i2) {
return split(kw[i2])[x];
});
});
var ra = function(i2) {
return i2 >= A.h ? i2 + 1 : i2;
}, rb = function(j2) {
return j2 >= B.h ? j2 + 1 : j2;
}, R = {}, C = {}, steps = [], at = function(r) {
return R[r] || (R[r] = {});
}, col = function(c) {
return C[c] || (C[c] = {});
}, from = new Array(B.n), old = {}, i, j;
for (j = 0; j < B.n; j++) from[j] = j === B.h ? A.h : D.from[j > B.h ? j - 1 : j] < 0 ? -1 : ra(D.from[j > B.h ? j - 1 : j]);
D.near.forEach(function(j2) {
var a = split(kw[D.from[j2]]), b = split(kn[j2]), r = B.row(rb(j2)), q = at(r);
M.heads.forEach(function(h, x) {
if (a[x] === b[x]) return;
q.cells = q.cells || {};
q.cells[B.file[h[1]]] = 1;
});
old[r] = ra(D.from[j2]);
});
M.heads.forEach(function(h) {
var c02 = A.file[h[0]], c = B.file[h[1]], n0 = A.name(c02), n1 = B.name(c);
if (n0 === n1) return;
var q = at(B.row(B.h));
q.cells = q.cells || {};
q.cells[c] = 1;
q.names = q.names || {};
q.names[c] = n0;
if (low(A.head[h[0]]) === low(B.head[h[1]])) e.cells++;
});
if (!e.sorted) D.moved.forEach(function(j2) {
at(B.row(rb(j2))).moved = A.row(ra(D.from[j2])) + 1;
});
for (j = 0; j < kn.length; j++) if (D.from[j] < 0) at(B.row(rb(j))).in = 1;
if (D.gone.length) {
var to = new Int32Array(kw.length + 1).fill(-1), dead = {}, off = {};
D.moved.forEach(function(j2) {
off[j2] = 1;
});
for (j = 0; j < kn.length; j++) if (D.from[j] >= 0 && !off[j]) to[D.from[j]] = j;
D.gone.forEach(function(i2) {
dead[i2] = 1;
});
for (i = kw.length - 1, j = -1; i >= 0; i--) {
if (to[i] >= 0) j = to[i];
else if (dead[i]) to[i] = -2 - j;
}
D.gone.slice().sort(function(a, b) {
return a - b;
}).forEach(function(i2) {
var j2 = -2 - to[i2], q;
q = at(j2 >= 0 ? B.row(rb(j2)) : B.n ? B.row(B.n - 1) : 0);
if (j2 < 0) q.end = 1;
(q.out = q.out || []).push(ra(i2));
});
}
var kept = {}, stays = {};
M.heads.forEach(function(h) {
kept[B.file[h[1]]] = A.file[h[0]];
stays[A.file[h[0]]] = B.file[h[1]];
});
var c0 = list(was.calc), c1 = list(now.calc), find = function(l, k) {
return l.filter(function(c) {
return own(c, P) === k;
})[0];
}, def = function(c) {
var o = Object.assign({}, c);
delete o.name;
return js(o);
};
c1.forEach(function(c) {
var k = own(c, P), o = find(c0, k);
if (!o) {
e.in.cols++;
return;
}
kept[k] = stays[k] = k;
if (o.name !== c.name) {
var q = at(B.row(B.h));
q.cells = q.cells || {};
q.cells[k] = 1;
(q.names = q.names || {})[k] = String(o.name);
e.cells++;
}
if (def(o) !== def(c)) {
var s = P.sources.formula(was, k);
col(k).was = s && s.say ? s.say : [{ n: String(o.name) }];
e.calc = (e.calc || 0) + 1;
}
});
c0.forEach(function(c) {
if (!find(c1, own(c, P))) e.out.cols++;
});
B.order.forEach(function(c) {
if (kept[c] === void 0) col(c).in = 1;
});
A.order.forEach(function(c, i2) {
if (stays[c] !== void 0) return;
var z = null, x, q;
for (x = i2 + 1; x < A.order.length && !z; x++) z = stays[A.order[x]] || null;
q = col(z || B.order[B.order.length - 1]);
if (!z) q.end = 1;
(q.out = q.out || []).push(A.name(c));
});
var L = diffLooks(was, now, M, from, P), top = B.row(B.h);
L.forEach(function(l) {
l.boxes.forEach(function(b) {
if ((b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1) > 5e4) return;
for (var r = b.r0; r <= b.r1; r++) for (var c = b.c0; c <= b.c1; c++) {
var q = at(r), k = B.order[c];
q.look = q.look || {};
(q.look[k] = q.look[k] || []).push(l);
}
});
l.cols.forEach(function(c) {
(col(c).look = col(c).look || []).push(l);
});
l.rows.forEach(function(r) {
(at(r).looks = at(r).looks || []).push(l);
});
});
B.order.forEach(function(c) {
var q = C[c];
if (!q) return;
if (q.in) steps.push({ k: "colin", r: top, key: c });
if (q.out) steps.push({ k: "colout", r: top, key: c });
if (q.was) steps.push({ k: "calc", r: top, key: c });
});
Object.keys(R).map(Number).sort(function(a, b) {
return a - b;
}).forEach(function(r) {
var q = R[r], z = steps[steps.length - 1];
if (q.out && !q.end) steps.push({ k: "out", r, n: q.out.length });
if (q.in) {
if (z && !q.out && z.k === "in" && z.r + z.n === r) z.n++;
else steps.push({ k: "in", r, n: 1 });
}
if (q.moved) steps.push({ k: "moved", r });
if (q.cells) B.order.forEach(function(c) {
if (q.cells[c]) steps.push({ k: "cell", r, key: c });
});
if (q.out && q.end) steps.push({ k: "out", r, n: q.out.length });
});
L.forEach(function(l) {
var b = l.boxes[0];
steps.push({ k: "look", look: l, r: b ? b.r0 : l.rows.length ? l.rows[0] : l.cols.length ? top : -1, key: b ? B.order[b.c0] : l.cols[0] });
});
return {
counts: e,
looks: L,
steps,
row: function(r) {
return R[r] || null;
},
col: function(c) {
return C[c] || null;
},
name: B.name,
gone: function(i2) {
return A.words(i2, i2 + 1)[0].map(function(t) {
return t == null ? "" : String(t);
});
},
before: function(r, c) {
var q = R[r];
if (q && q.names && q.names[c] !== void 0) return q.names[c];
if (old[r] === void 0 || kept[c] === void 0) return "";
var i2 = old[r], p = A.place[kept[c]], t = A.words(i2, i2 + 1)[0][p], f = (A.fm[A.row(i2)] || {})[p];
t = t == null ? "" : String(t);
return f ? P.formula.spoken(f) + (t ? "  (" + t + ")" : "") : t;
}
};
});
}
var names = { cutVersdiffTwoStatesSheet: { diffCompare, diffLooks } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/versdiff-two-states-sheet.ts", "carried": ["cutVersdiffTwoStatesSheet"], "dropped": [], "where": [] });
})();
PORTAL.versdiff=(function(){"use strict";var b=PORTAL,g=b.versions,f={sources:{ownKey:function(a){return b.sources.ownKey(a);},rowsOf:function(a){return b.sources.rowsOf(a);},headAt:function(a){return b.sources.headAt(a);},rowsAt:function(a){return b.sources.rowsAt(a);},labelled:function(a){return b.sources.labelled(a);},look:{clean:function(c,a){return b.sources.look.clean(c,a);}},renamed:function(a){return b.sources.renamed(a);},cells:function(a,c){return b.sources.cells(a,c);},laidOver:function(a){return b.sources.laidOver(a);},formula:function(a,c){return b.sources.formula(a,c);}},formula:{addr:function(c,a){return b.formula.addr(c,a);},spoken:function(a){return b.formula.spoken(a);}}};function m(d,c,a,b){return PORTAL.cutVersdiffTwoStatesSheet.diffLooks(d,c,a,b,f);}
function l(c,a,b){return PORTAL.cutVersdiffTwoStatesSheet.diffCompare(c,a,b,f);}
function e(a){return a.toLocaleString("en-US");}
function c(){return a(b.shell&&b.shell.lang&&b.shell.lang.now&&b.shell.lang.now()==="fr"?" : ":": ");}
function a(a){return{own:String(a)};}
function d(e,f,d){var b=f?["Taken off",c()]:[];e.forEach(function(d,c){if(c)b.push(a(", "));b.push(d);});return d?b.concat([a(" ("+d+")")]):b;}
function j(e,c){var b=[];e.forEach(function(c,e){if(e)b.push(a(", "));b=b.concat(d(c[0],c[1],c[2]));});return c?b.concat([a(", "),"and "+c+" more"]):b;}
function o(c,d){var b=c.gone(d).filter(function(a){return/\S/.test(a);}),a=b.slice(0,6).join(" \u00b7 ");return(a.length>120?a.slice(0,119)+"\u2026":a)+(b.length>6?" \u2026":"");}
function i(g,b,d){var f=[b.length===1?"Row deleted here":e(b.length)+" rows deleted here",a(c().own+b.slice(0,d).map(function(a){return o(g,a);}).join(d>3?"\n":"; "))];return b.length>d?f.concat([a(d>3?"\n":"; "),"and "+(b.length-d)+" more"]):f;}
function k(e,f,d){var b=e.before(f,d);return b===""?["Before",c(),"nothing"]:["Before",a(c().own+b)];}
function h(b){return["Worked out another way",a(". "),"Before",c()].concat(b.was.map(function(b){return typeof b==="string"?b:a(b.n);}));}
function p(g,f){var m=b.formula,j=f.key!==undefined?g.col(f.key):null,l=f.r>=0?g.row(f.r):null;if(f.k==="look")return d(f.look.names,f.look.off,f.look.where);if(f.k==="cell")return[a(g.name(f.key)+", "),"row",a(" "+(f.r+1)+". ")].concat(k(g,f.r,f.key));if(f.k==="in")return f.n>1?[e(f.n)+" rows added",a(c().own+(f.r+1)+"\u2013"+(f.r+f.n))]:["Row added",a(c().own+(f.r+1))];if(f.k==="out")return i(g,l.out,3);if(f.k==="moved")return["Row moved",a(c().own+(f.r+1)+". "),"It stood in row",a(" "+l.moved)];if(f.k==="colin")return["Column added",a(c().own+g.name(f.key))];if(f.k==="colout")return[j.out.length===1?"Column deleted here":j.out.length+" columns deleted here",a(c().own+j.out.join(", "))];return[a(g.name(f.key)+". ")].concat(h(j));}
function n(m,o,g,l){var b=o>=0?m.row(o):null,e=g!==undefined&&g!==null?m.col(g):null,j=[],f=function(b){if(j.length)j.push(a("\n"));j=j.concat(b);},p=[],n=function(a){if(p.indexOf(a)<0){p.push(a);f(d(a.names,a.off,""));}};if(b&&l!=="col"){if(b.in)f(["Row added"]);if(b.moved)f(["It stood in row",a(" "+b.moved)]);if(b.out&&(l==="row"||!(b.cells&&b.cells[g])))f(i(m,b.out,8));if(l==="row")(b.looks||[]).forEach(n);else{if(b.cells&&b.cells[g])f(k(m,o,g));((b.look||{})[g]||[]).forEach(n);}}
if(e&&l!=="row"){if(e.in)f(["Column added"]);if(l==="col"||o===0){if(e.out)f([e.out.length===1?"Column deleted here":e.out.length+" columns deleted here",a(c().own+e.out.join(", "))]);if(e.was)f(h(e));}(e.look||[]).forEach(n);}return j;}
function q(d){var a=d.counts,c=function(a){return g.said({k:"save",n:[a.c||0,a.ro||0,a.ri||0,a.co||0,a.ci||0]});},b=[];if(a.sorted)b.push(["",["Sorted"]]);else if(a.moved)b.push(["mv",g.said({k:"save",n:[0,0,0,0,0],moved:a.moved})]);if(a.cells)b.push(["cell",c({c:a.cells})]);if(a.in.rows)b.push(["in",c({ri:a.in.rows})]);if(a.out.rows)b.push(["out",c({ro:a.out.rows})]);if(a.in.cols)b.push(["in",c({ci:a.in.cols})]);if(a.out.cols)b.push(["out",c({co:a.out.cols})]);if(a.calc)b.push(["cell",[a.calc===1?"1 column worked out another way":e(a.calc)+" columns worked out another way"]]);if(d.looks.length)b.push(["look",j(d.looks.slice(0,3).map(function(a){return[a.names,a.off,a.where];}),Math.max(0,d.looks.length-3))]);return b;}
return{compare:l,looks:m,told:j,says:p,note:n,sums:q};})();PORTAL.shell&&PORTAL.shell.lang&&PORTAL.shell.lang.more&&PORTAL.shell.lang.more(PORTAL.cutVersdiffSentencesThreeLanguages.VERSDIFF_WORDS,PORTAL.cutVersdiffSentencesThreeLanguages.VERSDIFF_FRAMES);
PORTAL.verslist=(function(){"use strict";var b=PORTAL,c=b.versions,e=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function a(d,b,c){var a=document.createElement(d);Object.keys(b||{}).forEach(function(c){if(b[c]==null)return;if(c==="text")a.textContent=b[c];else a.setAttribute(c,b[c]);});(c||[]).forEach(function(b){if(b)a.appendChild(b);});return a;}
function g(a){return(a<10?"0":"")+a;}
function n(b){var a=new Date(b);return isNaN(a)?"":g(a.getHours())+":"+g(a.getMinutes());}
function f(d){var e=new Date(),a=new Date();a.setDate(a.getDate()-1);return d===c.dayOf(e)?"Today":d===c.dayOf(a)?"Yesterday":b.sources.when(d+"T12:00:00");}
function i(d){if(typeof d==="string")return b.icons.node({name:d,weight:1.9});var c="http://www.w3.org/2000/svg",a=document.createElementNS(c,"svg");a.setAttribute("viewBox","0 0 24 24");a.setAttribute("aria-hidden","true");d.forEach(function(d){var b=document.createElementNS(c,"path");b.setAttribute("d",d);a.appendChild(b);});return a;}
function d(a){return(+a||0).toLocaleString("en-US");}
var h=":host{min-height:0;height:100%;padding:0;background:none}#vs-host,#vs-grid{height:100%}#vs-grid{grid-template-rows:minmax(0,1fr);grid-auto-rows:auto;gap:0}#vs-grid>.gd-box{grid-row:1}#vs-grid .gd-esc{flex:1 1 auto;min-height:0;max-height:none}#vs-grid .gd-f,#vs-grid .gd-efoot:has(>.gd-note:empty):not(:has(>.ds-said)){display:none}";function l(z,r,y){var s=a("div",{class:"vs-sheet","data-look":"brand","data-theme":document.documentElement.getAttribute("data-theme")}),m=s.attachShadow({mode:"open"}),t=document.getElementById("css-portal"),o=a("div",{id:"vs-host"});b.sheets.put(m,"base",t?t.textContent:"");b.sheets.put(m,"own",h);if(b.shell.dress)b.shell.dress(m);if(b.shell.lang&&b.shell.lang.root)b.shell.lang.root(m);m.appendChild(o);z.appendChild(s);if(b.smallChart&&b.smallChart.heading)b.smallChart.heading(o);var k=b.sources,f=r.data,l=k.derive(f),n=b.ingest.page,c,v=function(a){return a==null||a===""?"":typeof a==="number"?a.toLocaleString("en-US",{maximumFractionDigits:4}):String(a);};var x=function(b){var a=/^(\d{4})-(\d{2})/.exec(String(b||""));return a&&e[+a[2]-1]?e[+a[2]-1]+" "+a[1]:b?String(b):"";},w=function(b){var a=k.KINDS.filter(function(a){return a[0]===b;})[0];return a?{is:a[0],what:a[1],icon:a[2]}:{is:"text"};};c=b.sheetface.of({was:null,rec:r.rec,raw:f,table:l,seen:r.seen,facts:function(a){return b.profile.one(l,a);},figure:v,month:x,count:d,wait:function(a){setTimeout(a,0);},rowsIn:function(a){return n.rowsIn((f.source&&f.source.file)||"Typed figures.csv",a,f.counted===1,k.headAt(f),f);},kind:function(a,b){return w(n.kindOf?n.kindOf(a,b,!l.month):"dim");}});var p=c.look(),u=c.sheet(p,false);c.opened(u);var g=b.grid(document.createElement("div"),{mode:"read",id:"vs-grid",sheet:u,icon:i,flat:!!r.rec.file,count:d,label:"The rows as they stood",rows:p.rows||"normal",hold:k.look.apply(c.keys,p).hold,foot:c.foot,order:c.order,offer:c.offer,chip:c.chip,rows1:l.rows.length,plain:k.headLow(f),state:{filters:{}},kinds:function(b,a){return a==null?(c.col(b)>=0?c.kind(b):null):c.kind(-1,a,[]);},kindOf:function(a,b){return c.kind(-1,a,b);},whyOrder:c.whyOrder,why:function(){return"An earlier version is only looked at. Bring it back to change it.";},none:function(){return"No rows here.";},said:{select:function(){if(y)y(g.place().at);}}});PORTAL.kpiHost.ownData(g.el,l);o.appendChild(g.el);g.foot();var q=g.el.querySelector(".gd-esc");if(q&&typeof ResizeObserver==="function")new ResizeObserver(function(){q.dispatchEvent(new Event("scroll"));}).observe(q);return{mark:function(a){g.notes(j(a,c));},go:function(a){return a.r<0?"":g.noteGo(a.r,a.key===undefined?undefined:c.slot(a.key));},key:function(a){return c.key(a);}};}
function m(c){var a=b.shell&&b.shell.lang&&b.shell.lang.t||String;return c.map(function(b){return typeof b==="string"?a(b):b.own;}).join("");}
function j(a,c){var d=function(d,c){var b=a.row(d);return b&&b.cells&&b.cells[c]?"nt-cell":b&&b.look&&b.look[c]?"nt-look":"";};return{say:function(e,d,f){return m(b.versdiff.note(a,e,d===null?null:c.key(d),f));},row:function(f){var b=a.row(f),e=null;if(!b)return null;[b.cells,b.look].forEach(function(a){Object.keys(a||{}).forEach(function(a){(e=e||{})[c.slot(a)]=d(f,a);});});return{cls:b.in?"nt-in":b.moved?"nt-mv":b.looks?"nt-look":"",cells:e,out:b.out?(b.end?"under":"over"):""};},col:function(d){var b=a.col(c.key(d));return b?{cls:b.in?"nt-in":b.was?"nt-cell":b.look?"nt-look":"",out:b.out?(b.end?"right":"left"):""}:null;}};}
function k(e){var h=a("div",{class:"vs-list",id:"vs-list",role:"listbox","aria-label":"Earlier versions",tabindex:"-1"}),q=a("div",{class:"vs-face",id:"vs-face"}),u=a("p",{class:"vs-said",id:"vs-said",role:"status"}),x=a("div",{class:"seg vs-tabs",id:"vs-tabs",role:"group","aria-label":"Tabs",hidden:""});var i=a("p",{class:"vs-what",id:"vs-what",role:"status",hidden:""}),w=a("button",{type:"button",class:"tb",id:"vs-next",text:"Next change",hidden:""}),F=a("p",{class:"vs-said vs-left",id:"vs-left",role:"status",hidden:"",text:"It has changes that are not saved. Once this version is back they do not fit it any more: open it and save them first, or go on without them."}),C=[],z=[],g=null,s=-1,m=null,y=false;var k=null,o=e.at,t=0,v=false,J=c.told(),j=a("button",{type:"button",class:"tb pz-go",id:"vs-back",text:"Bring back"}),D=a("button",{type:"button",class:"tb",text:"Close"});if(!e.tabs.some(function(a){return a.id===o;}))o=e.tabs[0].id;j.disabled=true;var p=b.win.open({title:"Earlier versions",line:a("p",{translate:"no",text:e.name}),body:a("div",{class:"vs-box"},[h,a("div",{class:"vs-side"},[a("div",{class:"vs-top"},[u,w]),F,x,i,q])]),foot:[D],cls:"up-card vs-card",id:"vs-win",full:{key:"versions",id:"vs-full"}});D.addEventListener("click",p.close);function r(b,c){c.forEach(function(c){b.appendChild(typeof c==="string"?a("span",{text:c}):a("span",{translate:"no",text:c.own}));});return b;}
function E(){i.textContent="";b.versdiff.sums(g).forEach(function(b,c){i.appendChild(r(a("span",{class:"vs-sum"},[b[0]?a("i",{class:"nt-"+b[0],"aria-hidden":"true"}):null]),b[1]));});}
function A(a){g=null;s=-1;i.textContent="";r(i,[a]);w.hidden=true;}
function I(a,c){if(!e.diff)return;i.hidden=false;A("Looking for what was changed\u2026");e.diff(o,c,z[z.indexOf(c)+1]||null).then(function(c){if(a!==t||!p.el.isConnected)return;if(typeof c==="string"||!b.versdiff.sums(c).length){A(typeof c==="string"?c:"Nothing was changed here since the version before.");return;}g=c;s=-1;w.hidden=!c.steps.length;E();if(m)m.mark(c);}).then(null,function(b){if(a!==t)return;A("Its state before is let go, so nothing can be compared.");if(window.console)console.error(b);});}
w.addEventListener("click",function(){if(!g||!m)return;s=(s+1)%g.steps.length;var a=g.steps[s];y=true;var c=m.go(a);y=false;i.textContent="";r(i,["Change "+d(s+1)+" of "+d(g.steps.length),{own:". "}].concat(b.versdiff.says(g,a),c?[{own:". "},c==="left"?"It is not among the rows that show":"It is hidden here"]:[]));});function H(c){if(!g||y)return;var a=b.versdiff.note(g,c[0],m.key(c[1]));if(a.length){i.textContent="";r(i,a.map(function(a){return a.own==="\n"?{own:". "}:a;}));}else E();}
function G(){F.hidden=!k||k.on||!C.some(function(a){return!!k.of[a];});}
function B(){G();var i=++t,c=k;Array.prototype.forEach.call(h.querySelectorAll("[role=option]"),function(a){var b=a._x===c;a.setAttribute("aria-selected",String(b));a.classList.toggle("on",b);a.tabIndex=b?0:-1;});j.disabled=c.on||v;if(c.on)j.remove();else{var n=h.querySelector(".vs-v.on"),y=n.parentNode;y.appendChild(j);j.style.gridRow=n.style.gridRow;}
u.textContent="";r(u,c.on?["This is the one in use."]:["As it stood"," "+b.unsaved.since({when:c.at})].concat(e.tabs.length>1||e.draw?[]:[", ",d(c.rows)+(c.rows===1?" row":" rows")]));var w=e.tabs.filter(function(a){return(c.miss||[]).indexOf(a.id)>=0;});if(w.length){r(u,[". ","Its state of then is let go, so it stays as it is:"]);u.appendChild(a("span",{translate:"no",text:" "+w.map(function(a){return a.name;}).join(", ")}));}
var f=e.tabs.filter(function(a){return c.of[a.id]!==undefined;});if(!f.some(function(a){return a.id===o;}))o=f[0].id;x.hidden=f.length<2;x.textContent="";f.forEach(function(b){var c=a("button",{type:"button",class:"seg-b"+(b.id===o?" on":""),"aria-pressed":String(b.id===o),translate:"no",text:b.name});c.addEventListener("click",function(){o=b.id;B();});x.appendChild(c);});q.textContent="";q.appendChild(a("p",{class:"empty",text:"Reading its rows\u2026"}));var s=function(){if(i!==t||!p.el.isConnected)return;j.disabled=true;q.textContent="";q.appendChild(a("p",{class:"empty",text:"This version could not be read. Nothing was changed."}));};m=null;I(i,c);e.see(o,c).then(function(a){if(i!==t||!p.el.isConnected)return;if(!a){s();return;}q.textContent="";m=(e.draw||l)(q,a,H)||null;if(g&&m)m.mark(g);}).then(null,function(a){s();if(window.console)console.error(a);});}
function K(b){var d=a("button",{type:"button",class:"vs-v",role:"option","data-at":b.at},[a("b",{translate:"no",text:n(b.at)}),r(a("span",{class:"vs-w"}),c.said(b.made))]),f=b.tab&&e.tabs.filter(function(a){return a.id===b.tab;})[0];d._x=b;if(b.on)d.appendChild(a("small",{class:"vs-in"},[a("span",{text:"In use"})]));if(f)d.appendChild(a("small",{},[a("span",{translate:"no",text:f.name})]));d.addEventListener("click",function(){k=b;B();});return d;}
h.addEventListener("keydown",function(d){var a=Array.prototype.slice.call(h.querySelectorAll("[role=option]")),c=a.indexOf(document.activeElement),b={ArrowDown:c+1,ArrowUp:c-1,Home:0,End:a.length-1}[d.key];if(b===undefined||c<0)return;d.preventDefault();if(a[b]){a[b].focus();a[b].click();}});j.addEventListener("click",function(){if(v||!k||k.on)return;v=j.disabled=true;e.back(k).then(function(a){v=false;if(a)p.close();else if(p.el.isConnected)j.disabled=false;});});if(e.left)e.left().then(function(a){C=a;G();},function(){});e.list().then(function(b){z=b;if(!p.el.isConnected)return;if(J)h.appendChild(a("p",{class:"vs-note",id:"vs-room",text:"This browser's room was full: the oldest versions were let go."}));c.days(b).forEach(function(b){h.appendChild(a("div",{class:"vs-day",role:"group","aria-label":f(b.day)},[a("h3",{text:f(b.day)})].concat(b.lines.map(function(c,b){var a=K(c);a.style.gridRow=b+2;return a;}))));});if(b.length<2)h.appendChild(a("p",{class:"vs-note",id:"vs-none",text:"Nothing was changed yet. Each Save and each newer file will stand here, the last of each day for 30 days."}));if(b.length){k=b[0];B();var d=h.querySelector("[role=option]");d.focus();}},function(){h.appendChild(a("p",{class:"vs-note",text:"The earlier versions could not be read in this browser."}));});return p;}
return{open:k};})();
