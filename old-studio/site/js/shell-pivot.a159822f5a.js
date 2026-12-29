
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
function pivotNotes(pv, W) {
const out = [];
if (pv.cut && W.folded(false, pv.r.length - 1)) out.push("the " + pv.cut + " largest of " + W.was(false, pv.r.length - 1) + ", the rest together");
pv.r.forEach((e, d) => {
if (e.top && W.folded(false, d)) out.push((d ? "the " + e.top + " largest of each group" : "the " + e.top + " largest of " + W.was(false, d)) + (e.rest === 0 ? ", the rest not shown" : ", the rest together"));
});
return out;
}
function pivotValue(x, label, low, as) {
if (x.uname) return x.uname;
const ag = x.k ? x.ag || "count" : x.ag || "";
const base = ag === "avg" ? "Average " + low(label) : ag === "count" ? "Count of " + low(label) : ag === "diff" ? "Different " + low(label) : ag === "min" ? "Smallest " + low(label) : ag === "max" ? "Largest " + low(label) : ag === "med" ? "Middle " + low(label) : ag === "sd" ? "Spread of " + low(label) : label;
return x.as ? base + ", " + low(as) : base;
}
function pivotField(e, label, step, low) {
return label + (step && step.toLowerCase() !== String(label).toLowerCase() ? ", " + low(step) : "") + (e.w ? ", in steps of " + e.w : "");
}
function pivotSays(pv, N) {
let out = [];
const put = (t, b) => {
out.push(b ? [t, 1] : [t]);
};
const join = (list, name, sep) => {
list.forEach((e, i) => {
if (i) put(sep);
put(name(e), true);
});
};
if (!pv.v.length) put("Nothing to work out yet");
else {
put("Shows ");
join(pv.v, N.value, " and ");
}
if (pv.r.length) {
put(" for each ");
join(pv.r, N.field, ", then ");
}
if (pv.c.length) {
put(", across ");
join(pv.c, N.field, ", then ");
}
out = out.concat(pivotNarrows(pv, N));
put(".");
return out;
}
function pivotNarrows(pv, N) {
const out = [], put = (t, b) => {
out.push(b ? [t, 1] : [t]);
};
const only = pv.f.concat(pv.r, pv.c).map((e) => N.only ? N.only(e) : "").filter(Boolean);
if (only.length) {
put(", only ");
only.forEach((t, i) => {
if (i) put(" and ");
put(t, true);
});
}
pv.r.concat(pv.c).forEach((e) => {
if (e.top && (!N.cuts || N.cuts(e))) {
put(", keeping ");
put(N.words ? N.words("the " + e.top + " largest") : "the " + e.top + " largest", true);
put(" of ");
put(N.field(e), true);
}
if (e.min != null) {
put(", keeping ");
put(N.field(e), true);
put(" of at least ");
put(N.num ? N.num(e.min) : String(e.min), true);
}
});
(N.own ? N.own() : []).forEach((t) => {
put(", where ");
put(t, true);
});
return out;
}
var names = { cutPivotSaidSentences: { pivotNotes, pivotValue, pivotField, pivotSays, pivotNarrows } };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/pivot-said-sentences.ts", "carried": ["cutPivotSaidSentences"], "dropped": [], "where": [] });
})();
PORTAL.pivot=(function(){var a=PORTAL,h="\u0002",r="\u0001",c="~",l=1048576;var b={r:6,c:2,v:8,f:8,out:500,op:200},f=/^[\w.:@-]{1,40}$/;var D=[["f","Filters","Only some of the rows"],["c","Columns","Across the top"],["r","Rows","Down the side"],["v","Values","What is worked out"]];var q=[["sum","Sum"],["avg","Average"],["count","Count"],["diff","Different"],["min","Smallest"],["max","Largest"],["med","Middle"],["sd","Spread"]];var s=[["","As it is"],["row","Share of row"],["col","Share of column"],["tot","Share of all"],["par","Share of its group"],["run","Running"],["rup","Running %"],["dif","Change"],["pdf","Change %"],["rank","Rank, high first"],["rnk","Rank, low first"],["idx","Weight in the whole"]];var F={sub:1,mul:1,pct:1},G={row:1,col:1,tot:1,par:1,rup:1,pdf:1},p={},m={};q.forEach(function(a){p[a[0]]=a[1];});s.forEach(function(a){m[a[0]]=a[1];});function v(a,b){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b);}
function w(b){return a.exact&&a.exact.word?a.exact.word(b):String(b);}
function d(a){return a.k+"|"+(a.g||"")+"|"+(a.w||"");}
function g(a){return[a.m||"",a.k||"",a.op||"",a.mb||"",a.per||"",a.ag||"",a.as||""].join("|");}
function n(c,e){if(!c||typeof c!=="object"||!f.test(String(c.k==null?"":c.k)))return null;var g=String(c.k),h=e?e.day(g)||"":"m",j=e?!!e.fig(g)&&!e.dim(g)&&!h:true,d={k:g};if(e&&!h&&!j&&!e.dim(g))return null;if(h&&a.periods.offers(!e||h==="d").indexOf(c.g)>=0)d.g=c.g;if(j&&+c.w>0&&isFinite(+c.w))d.w=+c.w;if(+c.top>=1&&+c.top<=60&&Math.round(+c.top)===+c.top)d.top=+c.top;if(c.min!==""&&c.min!=null&&isFinite(+c.min))d.min=+c.min;if(c.rest===0&&(d.top||d.min!=null))d.rest=0;if(Array.isArray(c.out)){var k={},i=[];c.out.forEach(function(a){a=String(a).slice(0,120);if(!k[a]&&i.length<b.out){k[a]=1;i.push(a);}});if(i.length)d.out=i;}
return d;}
function Z(a,c){if(!a||typeof a!=="object")return null;var b;if(a.m!=null&&a.m!==""){if(!f.test(String(a.m))||(c&&!c.meas(String(a.m))))return null;b={m:String(a.m)};if(F[a.op]&&a.mb&&f.test(String(a.mb))&&String(a.mb)!==b.m&&(!c||c.meas(String(a.mb)))){b.op=String(a.op);b.mb=String(a.mb);}
else if(a.per&&f.test(String(a.per))&&String(a.per)!==b.m&&(!c||c.meas(String(a.per))))b.per=String(a.per);var d=v(a.uname,30),e=v(a.unit,8);if(d)b.uname=d;if(e&&(b.op||b.per))b.unit=e;if(!b.op&&!b.per&&p[a.ag]&&(!c||c.fig(b.m)))b.ag=a.ag;}else if(a.k!=null&&f.test(String(a.k))){if(c&&!c.dim(String(a.k)))return null;b={k:String(a.k)};if(a.ag==="diff")b.ag="diff";}
else return null;if(a.as&&m[a.as])b.as=a.as;return b;}
function j(c,f,g,e,d){var b={},a=[];(Array.isArray(c)?c:[]).forEach(function(h){var c=g(h,e);if(!c||b[d(c)]||a.length>=f)return;b[d(c)]=1;a.push(c);});return a;}
function e(a,i){if(!a||typeof a!=="object")return null;var c={r:j(a.r,b.r,n,i,d),c:j(a.c,b.r+b.c,n,i,d),v:j(a.v,b.v,Z,i,g),f:j(a.f,b.f,n,i,d)},k={};c.r.forEach(function(a){k[d(a)]=1;});c.c=c.c.filter(function(a){return!k[d(a)];}).slice(0,b.c);c.f.forEach(function(a){delete a.top;delete a.min;delete a.rest;});if(c.r.length>1&&+a.cut>=1&&+a.cut<=60&&Math.round(+a.cut)===+a.cut&&!c.r.some(function(a){return a.top||a.min!=null;}))c.cut=+a.cut;if(a.lay==="side")c.lay="side";if(a.tot===0||a.tot==="0"||a.tot===false)c.tot=0;if(a.xv==="tot")c.xv="tot";if(a.st==="shut")c.st="shut";if((c.r.length>1||c.c.length>1)&&(a.sub===0||a.sub==="0"||a.sub===false))c.sub=0;var e=a.so&&typeof a.so==="object"?a.so:null,h=e&&(e.dir===1||e.dir===-1)?e.dir:0;if(h&&e.name)c.so={name:1,dir:h};else if(h&&typeof e.c==="string"&&e.c.length<=400&&e.v>=0&&e.v<c.v.length&&Math.round(e.v)===e.v)c.so={c:e.c,v:e.v,dir:h};if(c.r.length>1&&Array.isArray(a.op)){var l={},f=[];a.op.forEach(function(a){a=String(a);if(/^\d:/.test(a)&&a.length<=400&&!l[a]&&f.length<b.op){l[a]=1;f.push(a);}});if(f.length)c.op=f;}
return c;}
function o(a){a=a&&typeof a==="object"?a:{};var c=a.split?String(a.split):a.by2?String(a.by2):"",b=[],d=[];(Array.isArray(a.dims)?a.dims:a.by?[a.by]:[]).forEach(function(a){a=String(a);if(a!==c&&!b.some(function(b){return b.k===a;}))b.push({k:a});});if(b.length===1&&+a.top)b[0].top=+a.top;var g=a.ag&&typeof a.ag==="object"?a.ag:{};if(a.m){var f={m:String(a.m),ag:g[a.m],op:a.op,mb:a.mb,per:a.per,uname:a.uname,unit:a.unit};if(a.pas)f.as=String(a.pas);d.push(f);}
(Array.isArray(a.more)?a.more:[]).forEach(function(a){if(a&&a.m)d.push({m:String(a.m),ag:g[a.m]});});return e({r:b,c:c?[{k:c,top:12}]:[],v:d,f:[],st:"shut",xv:c&&d.length>1?"tot":"",cut:b.length>1?+a.top:0});}
function Q(a){return a&&typeof a==="object"&&a.form==="pivot"?e(a.pv&&typeof a.pv==="object"?a.pv:o(a)):null;}
function A(b,d){var a={m:"",op:"",mb:"",per:"",uname:"",unit:"",dims:[],split:"",more:[],pas:"",top:0},e=function(a){return!d||!!d.dim(a)||!!d.day(a);};var c=b.v.filter(function(a){return a.m;})[0];if(c){a.m=c.m;a.op=c.op||"";a.mb=c.mb||"";a.per=c.per||"";a.uname=c.uname||"";a.unit=c.unit||"";a.pas={row:1,col:1,tot:1,run:1}[c.as]?c.as:"";}
b.r.forEach(function(b){if(e(b.k)&&a.dims.indexOf(b.k)<0)a.dims.push(b.k);});b.c.forEach(function(b){if(!a.split&&e(b.k)&&a.dims.indexOf(b.k)<0)a.split=b.k;});b.v.forEach(function(b){if(b.m&&b.m!==a.m&&!a.more.some(function(a){return a.m===b.m;}))a.more.push({m:b.m});});b.v.forEach(function(b){if(b.m&&!b.op&&!b.per&&b.ag&&b.ag!=="sum"&&!(a.ag||{})[b.m])(a.ag=a.ag||{})[b.m]=b.ag;});if(b.cut)a.top=b.cut;else if(b.r[0]&&b.r[0].top)a.top=b.r[0].top;return a;}
function i(l){var d=l.length,f=new Float64Array(d),i=new Uint8Array(d),g=a.exact.S,e=true,k=0,j=0,b,c,h;for(b=0;b<d;b++){c=l[b];if(typeof c!=="number"||!isFinite(c))continue;i[b]=1;j++;f[b]=c;if(e){h=Math.round(c*g);k+=Math.abs(h);if(h/g!==c||k>9007199254740991)e=false;}}
if(e)for(b=0;b<d;b++)f[b]=Math.round(f[b]*g);return{v:f,has:i,unit:e,gaps:j<d};}
function S(e,f){var c=new Array(e.length),d=new Array(e.length),a,b;for(a=0;a<c.length;a++){b=f(e[a]);c[a]=b?b[0]:null;d[a]=b?b[1]:null;}return[i(c),i(d)];}
function z(b,h){var g=new Int32Array(b.keys.length),e=[],d={},a,c;for(a=0;a<b.keys.length;a++){c=String(h(b.keys[a]));if(!Object.prototype.hasOwnProperty.call(d,c)){d[c]=e.length;e.push(c);}g[a]=d[c];}
var f=new Int32Array(b.at.length);for(a=0;a<f.length;a++)f[a]=b.at[a]<0?-1:g[b.at[a]];return{at:f,keys:e};}
function t(h,l){var k=h.v.length,g=new Int32Array(k),d=[],f=new Map(),m=h.unit?a.exact.S:1,i=true,c,e,b,j;for(c=0;c<k;c++){if(!h.has[c]){b=f.get("");if(b===undefined){b=d.length;f.set("",b);d.push("");}g[c]=b;continue;}j=h.v[c]/m;if(i&&j%1)i=false;e=Math.floor(j/l);b=f.get(e);if(b===undefined){b=d.length;f.set(e,b);d.push(String(Math.round(e*l*1e6)/1e6));}g[c]=b;}
return{at:g,keys:d,whole:i&&l%1===0};}
function B(e,d){var c=(d-e)||Math.abs(d)||1,b=Math.pow(10,Math.floor(Math.log(c/8)/Math.LN10)),a=c/8/b;return(a<=1?1:a<=2?2:a<=5?5:10)*b;}
function x(c,i){if(!i.length)return c;var h=new Int32Array(c.length),g=0,a,b,f,d,e;for(a=0;a<c.length;a++){e=true;for(b=0;b<i.length;b++){f=i[b];d=f.at[c[a]];if(d>=0&&f.drop[d]){e=false;break;}}if(e)h[g++]=c[a];}
return h.subarray(0,g);}
function k(a){return a.as==="dif"||a.as==="pdf";}
function T(a,c){var b=a.c[a.c.length-1];return b&&c(b)&&a.v.some(k)?a.c.filter(c):null;}
function Y(i,h,d,e){if(i.v.every(k))return{ln:d,on:null};var b=new Uint8Array(e),c=new Uint8Array(e),g=[],a;for(a=0;a<h.length;a++)b[h[a]]=1;for(a=0;a<d.length;a++)c[d[a]]=1;for(a=0;a<e;a++)if(b[a]||c[a])g.push(a);var f=i.v.map(function(a){return k(a)?c:b;});f.all=b;return{ln:Int32Array.from(g),on:f};}
function W(b,e){var d=e.length,c=Object.assign({},b,{on:e}),a;if(b.g){var g=b.none==null||b.none<0?b.g.keys.length:b.none,f=new Int32Array(d);for(a=0;a<d;a++)f[a]=e[a]?b.g.at[a]:g;c.g={at:f,keys:b.g.keys};c.none=g;return c;}
c.has=new Uint8Array(d);if(b.v)c.v=new Float64Array(d);for(a=0;a<d;a++)if(e[a]){c.has[a]=b.has?b.has[a]:1;if(b.v)c.v[a]=b.v[a];}c.gaps=true;return c;}
function aa(e,q){var f=e.r.length,p=e.c.length,v=q.fields,Q=q.add||a.exact.add,D=a.exact.S,o=q.vals,i=q.ln,d,C,B,t=q.on||null;if(t)o=o.map(function(a,b){return a&&W(a,t[b]);});if(v.length){var V=new Int32Array(i.length),X=0;for(C=0;C<i.length;C++){for(B=0;B<v.length;B++)if(v[B].at[i[C]]<0)break;if(B===v.length)V[X++]=i[C];}i=V.subarray(0,X);}
d=i.length;var O=JSON.stringify([e.r,e.c,e.v[0]||0]);function N(){return{n:1,par:[-1],key:[""],at:null,F:null,up:null,paths:[""]};}
function u(a){if(!a.paths||a.paths.length<a.n){var d=u(a.up),c=a.paths||(a.paths=[]),b;for(b=c.length;b<a.n;b++)c.push((a.up.up?d[a.par[b]]+h:"")+a.key[b]);a.find=null;}return a.paths;}
function T(b,f){if(!b.find){var c=u(b),e=b.find=new Map(),a;for(a=0;a<c.length;a++)e.set(c[a],a);}var d=b.find.get(f);return d===undefined?-1:d;}
function y(a){if(!a.kids||a.kn!==a.n){var c=a.kids=[],b;for(b=0;b<a.up.n;b++)c.push([]);for(b=0;b<a.n;b++)c[a.par[b]].push(b);a.kn=a.n;}return a.kids;}
function M(b,c){var i=c.n,q=b.n*i,f=new Int32Array(d),h=0,g=null,n=null,o=null,a,m,e,j,k;if(q<=l){h=q;for(a=0;a<d;a++)f[a]=(b.at?b.at[a]:0)*i+(c.at?c.at[a]:0);}
else{g=new Map();n=[];o=[];for(a=0;a<d;a++){j=b.at?b.at[a]:0;k=c.at?c.at[a]:0;m=j*i+k;e=g.get(m);if(e===undefined){e=h++;g.set(m,e);n.push(j);o.push(k);}f[a]=e;}}
var p=new Int32Array(h);for(a=0;a<d;a++)p[f[a]]++;return{at:f,n:h,nA:b.n,nB:i,idx:g,ka:n,kb:o,lines:p,vals:[],A:b,B:c};}
function ae(b){if(!b.occ){var c=[],a;for(a=0;a<b.n;a++)if(b.lines[a])c.push(a);b.occ=Int32Array.from(c);}return b.occ;}
function $(c,o,w,m,x){var i=w.n,n=o.n*i,e=n<=l,u=ae(c),r=u.length,v=new Int32Array(r),g=e?new Int32Array(n):[],j=e?null:new Map(),p=e?null:[],q=e?null:[],s=[],t=e?n:0,h,f,b,d,k,a;for(h=0;h<r;h++){f=u[h];if(c.idx){b=c.ka[f];d=c.kb[f];}else{b=(f/c.nB)|0;d=f-b*c.nB;}
if(x)d=m?m[d]:0;else b=m?m[b]:0;if(e)a=b*i+d;else{k=b*i+d;a=j.get(k);if(a===undefined){a=t++;j.set(k,a);g.push(0);p.push(b);q.push(d);}}
if(!g[a])s.push(a);g[a]+=c.lines[f];v[h]=a;}
return{at:null,n:t,nA:o.n,nB:i,idx:j,ka:p,kb:q,lines:e?g:Int32Array.from(g),vals:[],A:o,B:w,from:c,to:v,occ:Int32Array.from(s)};}
function E(b){if(b.at)return b.at;var c=b.A,e=b.B,g=b.nB,f=b.at=new Int32Array(d),a;if(!b.idx)for(a=0;a<d;a++)f[a]=(c.at?c.at[a]:0)*g+(e.at?e.at[a]:0);else for(a=0;a<d;a++)f[a]=b.idx.get((c.at?c.at[a]:0)*g+(e.at?e.at[a]:0));return f;}
function _(a,b,c){if(b>=a.nA||c>=a.nB)return-1;if(!a.idx)return b*a.nB+c;var d=a.idx.get(b*a.nB+c);return d===undefined?-1:d;}
function S(c,f,g){var b=ab(c,f,g),e,a;if(f.on&&!b.l){e=E(c);b.l=new Int32Array(c.n);for(a=0;a<d;a++)if(f.on[i[a]])b.l[e[a]]++;}return b;}
function ab(l,j,q){var k=l.n,g=null,m=j.v,h=j.has,c=j.ag,a={ag:c},b,f,e,n,o;if(j.g){var p=j.none==null?-1:j.none;if(c!=="diff"){a.ag="count";if(p<0){a.c=l.lines;return a;}if(l.from&&q!=null)return aa(l,I(l.from,q));g=E(l);a.c=new Int32Array(k);for(b=0;b<d;b++)if(j.g.at[i[b]]!==p)a.c[g[b]]++;return a;}
g=E(l);a.set=new Array(k);for(b=0;b<d;b++){f=j.g.at[i[b]];if(f===p)continue;e=g[b];(a.set[e]||(a.set[e]=new Set())).add(f);}return a;}
if((c==="count"||!m)&&!h){a.ag="count";a.c=l.lines;return a;}
if(l.from&&q!=null&&(c==="count"||!m||c==="min"||c==="max"||((c==="sum"||c==="avg")&&j.unit)))return aa(l,I(l.from,q));g=E(l);if(c==="count"||!m){a.ag="count";a.c=new Int32Array(k);for(b=0;b<d;b++)if(h[i[b]])a.c[g[b]]++;return a;}
if(c==="sum"||c==="avg"){a.s=new Float64Array(k);if(c==="avg"||(h&&j.gaps))a.c=new Int32Array(k);if(j.unit){a.u=new Float64Array(k);for(b=0;b<d;b++){f=i[b];a.u[g[b]]+=m[f];}for(e=0;e<k;e++)a.s[e]=a.u[e]/D;}
else for(b=0;b<d;b++){f=i[b];if(!h||h[f])a.s[g[b]]=Q(a.s[g[b]],m[f]);}
if(a.c)for(b=0;b<d;b++)if(!h||h[i[b]])a.c[g[b]]++;return a;}
if(c==="div"){a.s=new Float64Array(k);a.c=new Float64Array(k);a.k=j.by||1;[[j.two[0],a.s],[j.two[1],a.c]].forEach(function(f){var e=f[0],c=f[1],a,b;for(a=0;a<d;a++){b=i[a];if(h[b])c[g[a]]=e.unit?c[g[a]]+e.v[b]:Q(c[g[a]],e.v[b]);}if(e.unit)for(a=0;a<k;a++)c[a]/=D;});return a;}
o=j.unit?D:1;if(c==="min"||c==="max"){a.x=new Float64Array(k).fill(c==="min"?Infinity:-Infinity);for(b=0;b<d;b++){f=i[b];if(h&&!h[f])continue;n=m[f]/o;e=g[b];if(c==="min"?n<a.x[e]:n>a.x[e])a.x[e]=n;}return a;}
if(c==="diff"){a.set=new Array(k);for(b=0;b<d;b++){f=i[b];if(h&&!h[f])continue;e=g[b];(a.set[e]||(a.set[e]=new Set())).add(m[f]);}return a;}
a.list=new Array(k);for(b=0;b<d;b++){f=i[b];if(h&&!h[f])continue;e=g[b];(a.list[e]||(a.list[e]=[])).push(m[f]/o);}
return a;}
function I(d,c){if(d.vals[c])return d.vals[c];var b=o[c],e=H(c),a;for(a=0;a<c;a++)if(o[a]&&d.vals[a]&&o[a].on===b.on&&H(a)===e&&(b.g?o[a].g===b.g:!o[a].g&&o[a].v===b.v&&o[a].has===b.has&&!!o[a].unit===!!b.unit))return(d.vals[c]=d.vals[a]);return(d.vals[c]=S(d,Object.assign({},b,{ag:e}),c));}
function aa(j,c){var e=j.n,f=j.from.occ,h=j.to,g=f.length,b={ag:c.ag},a,d,i;if(c.c){b.c=new Int32Array(e);for(a=0;a<g;a++)b.c[h[a]]+=c.c[f[a]];}
if(c.u){b.u=new Float64Array(e);for(a=0;a<g;a++)b.u[h[a]]+=c.u[f[a]];b.s=new Float64Array(e);for(d=0;d<e;d++)b.s[d]=b.u[d]/D;}
if(c.l){b.l=new Int32Array(e);for(a=0;a<g;a++)b.l[h[a]]+=c.l[f[a]];}
if(c.x){b.x=new Float64Array(e).fill(c.ag==="min"?Infinity:-Infinity);for(a=0;a<g;a++){i=c.x[f[a]];d=h[a];if(c.ag==="min"?i<b.x[d]:i>b.x[d])b.x[d]=i;}}
return b;}
function Z(a,j,b){var c,e,g,f,i,d,h=a.l||j.lines;switch(a.ag){case"count":return h[b]?a.c[b]:null;case"sum":return(a.c?a.c[b]:h[b])?a.s[b]:null;case"avg":return a.c[b]?a.s[b]/a.c[b]:null;case"div":return a.c[b]?a.s[b]*a.k/a.c[b]:null;case"min":case"max":return isFinite(a.x[b])?a.x[b]:null;case"diff":return h[b]&&a.set[b]?a.set[b].size:null;}
c=a.list[b];if(!c||!c.length)return null;e=c.length;if(a.ag==="med"){if(!c.sorted){c.sort(function(a,b){return a-b;});c.sorted=1;}g=e>>1;return e%2?c[g]:(c[g-1]+c[g])/2;}
if(e<2)return null;for(f=0,d=0;d<e;d++)f+=c[d];f/=e;for(i=0,d=0;d<e;d++)i+=(c[d]-f)*(c[d]-f);return Math.sqrt(i/(e-1));}
function H(c){var a=o[c],b=e.v[c];return a.g?(b.ag==="diff"?"diff":"count"):b.ag||a.own||"sum";}
var F={},w={};function R(g,c,d){var f=g+":"+c+":"+d;if(F[f])return F[f];var e=F[f]=new Map(),a=q.ask?q.ask(g,c,d,J(b.R,c),J(b.C,d),O):null;if(!a)return e;if(!c&&!d){if(a.total!=null)e.set("0|0",a.total);return e;}
Object.keys(a.v||{}).forEach(function(f){var g=c&&d?f.indexOf(r):-1,h=c?K(b.R,c,g<0?f:f.slice(0,g)):0,i=d?K(b.C,d,g<0?f:f.slice(g+1)):0;if(h>=0&&i>=0&&a.v[f]!=null)e.set(h+"|"+i,a.v[f]);});return e;}
function K(g,e,b){var a=g[e],c=T(a,b);if(c>=0||!e)return c;var d=b.lastIndexOf(h),f=K(g,e-1,d<0?"":b.slice(0,d));if(f<0)return-1;c=a.n++;a.par.push(f);a.key.push(d<0?b:b.slice(d+1));a.paths.push(b);a.find.set(b,c);return c;}
function J(c,d){var b=[],a;for(a=1;a<=d;a++)b.push(c[a].kept||null);return b;}
function m(d,g,e,h,f){if(!o[d]){var b=R(d,g,h).get(e+"|"+f);return b===undefined?null:b;}
var a=w[g+":"+h],c=_(a,e,f);if(c<0)return null;return Z(I(a,d),a,c);}
function U(L,A,m,v,Q){var k=L[A-1],w=new Int32Array(d),t=[],p=[],C=v.keys.length+1,E=k.n*C<=l?new Int32Array(k.n*C).fill(-1):null,R=E?null:new Map(),a,s,r,n,h;if(E)for(a=0;a<d;a++){s=k.at?k.at[a]:0;r=v.at[i[a]];n=s*C+r;h=E[n];if(h<0){h=E[n]=t.length;t.push(s);p.push(v.keys[r]);}w[a]=h;}
else for(a=0;a<d;a++){s=k.at?k.at[a]:0;r=v.at[i[a]];n=s*C+r;h=R.get(n);if(h===undefined){h=t.length;R.set(n,h);t.push(s);p.push(v.keys[r]);}w[a]=h;}
var b=L[A]={n:t.length,par:t,key:p,at:w,F:v,up:k,e:m};var z=!Q&&A===f&&f>1&&e.cut?e.cut:0;if(!(m.top||m.min!=null||z)||!e.v.length||(z&&b.n<=z+1))return;var g=new Array(b.n),V=N(),G,T;if(o[0]){G=Q?M(V,b):M(b,V);T=S(G,Object.assign({},o[0],{ag:H(0)}));for(a=0;a<b.n;a++)g[a]=Z(T,G,a);}
else{var P=J(L,A-1).concat([null]),B=q.ask?(Q?q.ask(0,0,A,[],P,O+"?"):q.ask(0,A,0,P,[],O+"?")):null,U=u(b);for(a=0;a<b.n;a++)g[a]=B&&B.v&&B.v[U[a]]!=null?B.v[U[a]]:null;}
var W=y(b),F=new Int32Array(b.n).fill(-1),j=[],D=[],K=new Map(),X=u(k),x=null,I=[];if(z){x=new Uint8Array(b.n);Array.from({length:b.n},function(b,a){return a;}).sort(function(a,b){return(g[b]||0)-(g[a]||0)||a-b;}).slice(0,z).forEach(function(a){x[a]=1;});}
W.forEach(function(d,f){var b=d.slice().sort(function(a,b){return(g[b]==null?-Infinity:g[b])-(g[a]==null?-Infinity:g[a]);}),a=b;if(x)a=b.filter(function(a){return x[a];});if(m.min!=null)a=a.filter(function(a){return g[a]!=null&&g[a]>=m.min;});if(m.top&&a.length>m.top+(a.length===b.length?1:0))a=a.slice(0,m.top);if(a.length===b.length){d.forEach(function(a){F[a]=j.length;j.push(f);D.push(p[a]);});return;}
var e={};a.forEach(function(a){e[a]=1;});var i=new Set();d.forEach(function(a){if(e[a]){F[a]=j.length;j.push(f);D.push(p[a]);i.add(p[a]);}});var h=j.length;j.push(f);D.push(c);d.forEach(function(a){if(!e[a])F[a]=h;});K.set(X[f],i);if(x)I.push(h);});for(a=0;a<d;a++)w[a]=F[w[a]];b.was=b.n;b.n=j.length;b.par=j;b.key=D;b.kids=null;b.paths=null;b.find=null;if(K.size)b.kept=K;if(I.length){b.hid=new Uint8Array(b.n);I.forEach(function(a){b.hid[a]=1;});}}
var b={pv:e,n:d,F:v,nr:f,nc:p,R:[N()],C:[N()]},g;for(g=1;g<=f;g++)U(b.R,g,e.r[g-1],v[g-1],false);for(g=1;g<=p;g++)U(b.C,g,e.c[g-1],v[f+g-1],true);var z,j,n;for(j=f;j>=0;j--)for(n=p;n>=0;n--)w[j+":"+n]=j===f&&n===p?M(b.R[f],b.C[p]):j<f?$(w[(j+1)+":"+n],b.R[j],b.C[n],j?b.R[j+1].par:null,false):$(w[j+":"+(n+1)],b.R[j],b.C[n],n?b.C[n+1].par:null,true);for(z=0;z<e.v.length;z++)for(j=0;j<=f;j++)for(n=0;n<=p;n++){if(o[z])m(z,j,0,n,0);else R(z,j,n);}
var x=null,s;if(f>1&&b.R[f].hid){x=[];for(g=1;g<=f;g++)x[g]=new Uint8Array(b.R[g].n);for(s=0;s<b.R[f].n;s++)x[f][s]=b.R[f].hid[s]?0:1;for(g=f;g>1;g--)for(s=0;s<b.R[g].n;s++)if(x[g][s])x[g-1][b.R[g].par[s]]=1;}
b.R.concat(b.C).forEach(function(a){if(a.up)y(a);});Object.keys(w).forEach(function(b){var a=w[b];a.at=a.from=a.to=a.occ=a.ka=a.kb=a.A=a.B=null;a.vals.forEach(function(a){if(a)a.u=null;});});function ad(a){return a.F&&a.F.kind?a.F.kind:"word";}
function Y(b,e){var a=b.key[e];if(a===c)return"All others";var d=b.F&&b.F.names;return d?d(a):a;}
var A={};function L(e,d,c,a,f){var b=(f?"c":"r")+d+"|"+(c.length?e[d].par[c[0]]:-1)+"|"+(a?a.name?"n"+a.dir:a.v+":"+a.j+":"+a.b+":"+a.dir:"");if(!A[b]||A[b].n!==c.length){A[b]=af(e,d,c,a,f);A[b].n=c.length;}return A[b];}
function af(r,k,l,f,s){var b=r[k],p=ad(b),d="v",g=-1,n=null;if(f&&!f.name){g=f.dir;n=function(a){return m(f.v,k,a,f.j,f.b);};}
else if(p==="day")d="k";else if(p==="fig")d="f";else if(f||q.byName||!e.v.length)d="n";else n=function(a){return s?m(0,0,0,k,a):m(0,k,a,0,0);};if(d!=="v")g=f&&f.name?f.dir:1;var i={},j,h;for(j=0;j<l.length;j++){h=l[j];i[h]=d==="v"?n(h):d==="f"?+b.key[h]:d==="k"?b.key[h]:String(Y(b,h));}
var o=d==="n"&&a.names?a.names.sorter(l.map(function(a){return i[a];}),b.F&&b.F.sheet):null;return l.slice().sort(function(f,h){var j=b.key[f]===c,k=b.key[h]===c;if(j||k)return j===k?0:j?1:-1;if(d==="f"&&(b.key[f]===""||b.key[h]===""))return b.key[f]===b.key[h]?0:b.key[f]===""?1:-1;var a=i[f],e=i[h];if(d==="v"&&(a==null||e==null))return a==null?(e==null?f-h:1):-1;if(d==="k")return(a<e?-1:a>e?1:0)*g;if(d==="f")return(a-e)*g;if(d==="n")return(o?o(a,e):a.localeCompare(e))*g||f-h;return(a-e)*g||f-h;});}
b.cols=function(){var d=[],a=b.C;var f=function(b,d){return e.c[b-1].rest===0&&a[b].key[d]===c;};if(p)L(a,1,y(a[1])[0],null,true).forEach(function(b){if(f(1,b))return;if(p>1){L(a,2,y(a[2])[b],null,true).forEach(function(a){if(!f(2,a))d.push({j:2,b:a,up:b});});if(e.sub!==0)d.push({j:1,b:b,sub:true});}
else d.push({j:1,b:b,up:0});});if(!p||e.tot!==0)d.push({j:0,b:0,grand:true});return d;};b.colId=function(a){return a.grand?"*":a.j+":"+u(b.C[a.j])[a.b];};b.col=function(c){if(c==="*")return{j:0,b:0,grand:true};var e=c.indexOf(":"),a=+c.slice(0,e),d=a>=1&&a<=p?T(b.C[a],c.slice(e+1)):-1;return d<0?null:{j:a,b:d};};b.folded=function(a,c){return!!(a?b.C:b.R)[c+1].kept;};b.was=function(c,d){var a=(c?b.C:b.R)[d+1];return a.was||a.n;};b.rowId=function(a){return a.i+":"+u(b.R[a.i])[a.a];};b.opens=function(a,b){return b&&a in b?!!b[a]:(e.st==="shut")===((e.op||[]).indexOf(a)>=0);};b.look=function(a){e=a;return b;};b.label=function(a,c,d){return Y((a?b.C:b.R)[c],d);};b.keyOf=function(a,c,d){return(a?b.C:b.R)[c].key[d];};b.rows=function(d){d=d||{};var h=b.R,k=[],l=e.lay==="side"&&f>1,n=null,p=d.open||{},j=d.hit||null,i=null,a,g,o=e.sub===0;if(d.sort&&d.sort.name)n={name:1,dir:d.sort.dir||1};else if(d.sort){var m=b.col(d.sort.c);if(m&&e.v[d.sort.v])n={v:d.sort.v,j:m.j,b:m.b,dir:d.sort.dir||-1};}
if(j){i=[];for(a=1;a<=f;a++){i[a]=new Uint8Array(h[a].n);for(g=0;g<h[a].n;g++)if(j(a,g))i[a][g]=1;}
for(a=f;a>1;a--)for(g=0;g<h[a].n;g++)if(i[a][g])i[a-1][h[a].par[g]]|=2;}
(function m(a,q,d,g){if(a>f)return;L(h,a,y(h[a])[q],n,false).forEach(function(n){if((x&&!x[a][n])||(j&&!g&&!i[a][n])||(e.r[a-1].rest===0&&h[a].key[n]===c))return;var s=!!j&&!!(i[a][n]&1),r=a<f,t=a+":"+u(h[a])[n],q=r&&(j?true:b.opens(t,p));if(!l||!q){k.push({i:a,a:n,d:a-1,open:r?q:null,lead:l?d:null,bare:o&&q});if(q)m(a+1,n,null,g||s);}
else{m(a+1,n,d.concat([{i:a,a:n}]),g||s);if(!o)k.push({i:a,a:n,d:a-1,sub:true});}
if(l)d=[];});})(1,0,l?[]:null,false);if(!f||e.tot!==0)k.push({i:0,a:0,d:0,total:true});return k;};b.groups=function(){var d=[],a,c;for(a=1;a<f;a++)for(c=0;c<b.R[a].n;c++)d.push(a+":"+u(b.R[a])[c]);return d;};b.raw=function(c,b,a){return m(c,b.i,b.a,a.j,a.b);};var P={};function ac(e,f){var c=P[e],a;if(!c){c=P[e]={};for(a=0;a<d;a++)if(t[e][i[a]])c[b.C[p].at[a]]=1;}return!!c[f];}
b.shown=function(h,a,g,x){var d=e.v[h].as||"",n=m(h,a.i,a.a,g.j,g.b),f={v:n,as:G[d]?"pct":d==="idx"?"idx":d==="rank"||d==="rnk"?"rank":"",signed:d==="dif"||d==="pdf"};if(!d||(n==null&&d!=="run"&&d!=="rup"))return f;var r=function(a){return a?n/a*100:null;},l,q,p,i,o,j,s;if(d==="row")f.v=r(m(h,a.i,a.a,0,0));else if(d==="col")f.v=r(m(h,0,0,g.j,g.b));else if(d==="tot")f.v=r(m(h,0,0,0,0));else if(d==="par")f.v=r(a.i?m(h,a.i-1,b.R[a.i].par[a.a],g.j,g.b):n);else if(d==="idx"){var v=m(h,a.i,a.a,0,0),u=m(h,0,0,g.j,g.b),w=m(h,0,0,0,0);f.v=v&&u?n*w/(v*u):null;}
else if(d==="rank"||d==="rnk"){if(!a.i||b.R[a.i].key[a.a]===c){f.v=null;return f;}
l=y(b.R[a.i])[b.R[a.i].par[a.a]];for(p=1,i=0;i<l.length;i++){if(b.R[a.i].key[l[i]]===c)continue;j=m(h,a.i,l[i],g.j,g.b);if(j!=null&&(d==="rank"?j>n:j<n))p++;}f.v=p;}else{l=(x||[]).filter(function(a){return!a.sub&&!a.grand&&a.j===g.j&&a.up===g.up&&(!t||!k(e.v[h])||ac(h,a.b));});q=-1;l.forEach(function(b,a){if(b.b===g.b)q=a;});if(q<0||g.sub||g.grand){f.v=null;return f;}
if(d==="dif"||d==="pdf"){o=q?m(h,a.i,a.a,g.j,l[q-1].b):null;f.v=o==null?null:d==="dif"?n-o:o>0?(n-o)/o*100:null;if(d==="pdf"&&o!=null&&o<=0)f.dash=true;}
else{for(p=0,s=false,i=0;i<=q;i++){j=m(h,a.i,a.a,g.j,l[i].b);if(j!=null)s=true;p+=j||0;}if(!s){f.v=null;return f;}if(d==="run")f.v=p;else{for(j=p,i=q+1;i<l.length;i++)j+=m(h,a.i,a.a,g.j,l[i].b)||0;f.v=j?p/j*100:null;}}}
return f;};b.what=function(e,d,k){var g=w[e.i+":"+d.j],j=g?_(g,e.a,d.b):-1,i=[],a,c;for(a=e.i,c=e.a;a>=1;c=b.R[a].par[c],a--)i.unshift([a-1,b.R[a].key[c]]);var h=[];for(a=d.j,c=d.b;a>=1;c=b.C[a].par[c],a--)h.unshift([f+a-1,b.C[a].key[c]]);return{n:j<0?null:t?(k==null?null:b.lines(e,d,k).length):g.lines[j],row:i,col:h};};b.lines=function(j,h,k){var f=t&&(t[k]||t.all),c=b.R[j.i].at,e=b.C[h.j].at,g=[],a;for(a=0;a<d;a++)if((!f||f[i[a]])&&(!c||c[a]===j.a)&&(!e||e[a]===h.b))g.push(i[a]);return g;};return b;}
function M(a,d){var b=o(d);if(!a)return b;b.v=_(a,d,b.v);var c=function(d,e,b,c){var a={};d.forEach(function(d){e.some(function(e,f){if(a[f]||b(e)!==b(d))return false;a[f]=1;c.forEach(function(a){if(e[a]!=null&&d[a]==null)d[a]=e[a];});return true;});});};var f=(+d.top||0)===(a.cut||(a.r[0]&&a.r[0].top)||0);if(f){delete b.cut;b.r.forEach(function(a){delete a.top;});if(a.cut)b.cut=a.cut;}
c(b.r,a.r.concat(a.c),function(a){return a.k;},["g","w","min","out","rest"]);c(f?b.r:b.r.slice(1),a.r.concat(a.c),function(a){return a.k;},["top"]);c(b.c,a.c.concat(a.r),function(a){return a.k;},["g","w","min","out","top","rest"]);b.f=a.f;["lay","tot","sub","op","so"].forEach(function(c){if(a[c]!=null)b[c]=a[c];});if(a.st)b.st=a.st;else delete b.st;if(a.xv)b.xv=a.xv;else delete b.xv;return e(b);}
function _(j,d,h){var g=A(j),a=JSON.parse(JSON.stringify(j.v)),f=["m","op","mb","per","uname","unit"],b=-1,c=(Array.isArray(d.more)?d.more:[]).map(function(a){return a&&String(a.m||"");}).filter(Boolean),e=g.more.map(function(a){return a.m;});a.forEach(function(c,a){if(b<0&&c.m)b=a;});if(b<0)return h;if(f.some(function(a){return String(d[a]||"")!==String(g[a]||"");})&&h[0]){var i={};f.concat(["ag","as"]).forEach(function(c){var d=f.indexOf(c)<0?a[b][c]:h[0][c];if(d)i[c]=d;});a[b]=i;}
if(String(d.pas||"")!==String(g.pas||"")){if(d.pas)a[b].as=String(d.pas);else delete a[b].as;}
if(c.join("|")!==e.join("|")){if(c.length===e.length)e.forEach(function(e,d){if(e!==c[d])a.some(function(a,f){if(f===b||a.m!==e)return false;a.m=c[d];return true;});});else{a=a.filter(function(a,d){return d===b||!a.m||e.indexOf(a.m)<0||c.indexOf(a.m)>=0;});c.forEach(function(b){if(e.indexOf(b)<0)a.push({m:b});});}}
return a;}
function u(c,h){var e=new Int32Array(c.length),f=[],j=new Map(),a,g,d,b,i=typeof h==="function"?h:null;for(a=0;a<c.length;a++){g=c[a]?i?i(c[a]):c[a][h]:undefined;if(g==null){e[a]=-1;continue;}d=String(g);b=j.get(d);if(b===undefined){b=f.length;j.set(d,b);f.push(d);}e[a]=b;}
return{at:e,keys:f};}
function K(b){var e=a.periods,d=b.every;function n(a){a=Math.round(a*1e6)/1e6;return a;}
function f(a){return b.once("pvc|"+a,function(){var f=b.fig(a),e=new Array(d.length),c;for(c=0;c<e.length;c++)e[c]=f(d[c]);return i(e);});}
function j(c){if(c.w)return c.w;return b.once("pvw|"+c.k,function(){var d=f(c.k),h=d.unit?a.exact.S:1,e=Infinity,g=-Infinity,b;for(b=0;b<d.v.length;b++)if(d.has[b]){e=Math.min(e,d.v[b]/h);g=Math.max(g,d.v[b]/h);}return isFinite(e)?B(e,g):1;});}
function g(a,d){var c=b.name(a.k,d);return b.kind(a.k)==="day"?e.key(c,a.g||"m"):String(c);}
function k(a){return a.g==="w"||a.g==="d"?(b.kind(a.k)==="day"&&b.day&&b.day(a.k))||null:null;}
function m(a,i){if(b.kind(a.k)==="fig"){var h=b.fig(a.k),d=j(a);return function(b){var a=h(b);return typeof a==="number"&&isFinite(a)?String(n(Math.floor(a/d)*d)):"";};}
var c=k(a),f=i||b.raw(a.k);return function(h){var d=c?c(h):null,b;if(d!=null)return e.key(e.day(d),a.g);b=f(h);return b==null?null:g(a,b);};}
function o(m,p){var j=new Int32Array(d.length),l=[],k={},o=new Map(),n=b.raw(m.k),a,i,h,f,c;for(a=0;a<j.length;a++){i=p(d[a]);h=i==null?"m"+n(d[a]):Math.floor(i);f=o.get(h);if(f===undefined){c=i==null?g(m,n(d[a])):e.key(e.day(h),m.g);if(!Object.prototype.hasOwnProperty.call(k,c)){k[c]=l.length;l.push(c);}o.set(h,f=k[c]);}j[a]=f;}
return{at:j,keys:l};}
function l(a){return b.once("pvg|"+a.k+"|"+(a.g||"")+"|"+(a.w||""),function(){var h=b.kind(a.k),c,l;if(h==="fig"){var i=j(a),m=function(c){c=n(c);return c%1?String(c):b.fmt(a.k,c);};c=t(f(a.k),i);c.kind="fig";c.names=function(d){return d===""?"Not given":c.whole?(i===1?b.fmt(a.k,+d):b.fmt(a.k,+d)+" to "+b.fmt(a.k,+d+i-1)):m(+d)+" to "+m(+d+i);};return c;}
l=k(a);c=l?o(a,l):z((b.groups&&b.groups(a.k))||u(d,b.raw(a.k)),function(b){return g(a,b);});c.kind=h;if(h==="word"&&b.sheet)c.sheet=b.sheet(a.k);if(h==="day")c.names=function(a){return(/^\d{4}-\d\d$/.test(a)&&b.month&&b.month(a))||e.name(a);};return c;});}
function q(d,a,b){return function(g,f){var e=d.map(function(a){return m(a,b?b(a,g,f):null);});return function(i){var f="",d,g,b;for(b=0;b<e.length;b++){d=e[b](i);if(d==null)return null;g=a[b]&&a[b].get(f);if(g&&!g.has(d))d=c;f+=(b?h:"")+d;}return f;};};}
function p(c,a){var b=[];a.f.concat(a.r,a.c).forEach(function(e){if(!(e.out||[]).length)return;var a=l(e),d=new Uint8Array(a.keys.length),c=false;a.keys.forEach(function(a,b){if(e.out.indexOf(a)>=0){d[b]=1;c=true;}});if(c)b.push({at:a.at,drop:d});});return x(c,b);}
return{group:l,line:m,path:q,column:f,step:j,narrow:p};}
function P(c,b){return a.cutPivotSaidSentences.pivotNotes.apply(this,arguments);}
function L(b){var c=b.keys.slice();return b.kind==="day"?c.sort():c.sort(b.kind==="fig"?function(a,b){return a===""||b===""?(a===b?0:a===""?1:-1):a-b;}:(a.names&&a.names.sorter(c,b.sheet))||function(a,b){return a.localeCompare(b);});}
function $(b,c){return a.cutPivotSaidSentences.pivotValue(b,c,w,b.as?m[b.as]:"");}
function J(b,c){return a.cutPivotSaidSentences.pivotField(b,c,b.g?a.periods.word(b.g):"",w);}
function V(c,b){return a.cutPivotSaidSentences.pivotSays.apply(this,arguments);}
function O(c,b){return a.cutPivotSaidSentences.pivotNarrows.apply(this,arguments);}
var H=/(^|[^a-z])(countr(y|ies)|region|city|cities|state|province|market|territor(y|ies)|site|location|place|area|zone|continent|pays|pa[i\u00ed]s|r[e\u00e9]gi[o\u00f3]n|ville|ciudad)([^a-z]|$)/i;function U(g){g=g||[];var f=g.filter(function(a){return a.kind==="word"&&a.n>1;}),c=g.filter(function(a){return a.kind==="day";})[0],i=g.filter(function(a){return a.kind==="fig"||a.kind==="own";})[0],d=[];if(!i)return d;var b=function(b){var a=Object.assign({},i.v||{m:i.k});if(b)a.as=b;return a;},h=function(a,b){return a.n-b.n;},a=function(c,b){var a={k:c.k};if(b)a.g=b;return a;};var k=f.filter(function(a){return a.place||H.test(a.label);}).sort(h).slice(0,2),o=f.filter(function(a){return a.n<=200;}).sort(function(a,b){return b.n-a.n;})[0],l=f.filter(function(a){return a.n<=8;}).sort(h)[0];var m=f.slice().sort(h).slice(0,2);if(k.length)d.push({id:"place",name:"By place",pv:{r:k.map(function(b){return a(b);}),c:c?[a(c,"q")]:[],v:[b()],f:[]}});if(c)d.push({id:"time",name:"Over time",pv:{r:[a(c,"y"),a(c,"q")],c:l?[a(l)]:[],v:l?[b(),b("row")]:[b()],f:[]}});if(o)d.push({id:"best",name:"The best",pv:{r:[a(o)],c:[],v:[b(),b("tot"),b("rank")],f:[]}});if(c&&c.years>1&&m.length)d.push({id:"two",name:"Year on year",pv:{r:m.map(function(b){return a(b);}),c:[a(c,"y")],v:[b(),b("pdf")],f:[]}});var j=f.filter(function(a){return a.n<=8&&k.indexOf(a)<0;}).sort(h)[0],n=j?f.filter(function(a){return a!==j&&a.n<=200;}).sort(function(a,b){return b.n-a.n;})[0]:null;if(d.length<3&&n)d.push({id:"cross",name:"Two ways",pv:{r:[a(n)],c:[a(j)],v:[b()],f:[]}});return d.map(function(a){a.pv=e(a.pv);return a;});}
var E={r:"Rows holds six fields at most.",c:"Columns holds two fields at most.",v:"Values holds eight at most.",f:"Filters holds eight at most."};function y(l,h,i,j,p){var b=h.field?null:(l[h.box]||[])[h.ix],g=h.field,n=!g&&h.box===i,c,f,e;if(!g&&!b)return{why:"It is no longer there."};if(n)return{part:b};if(g){c=g.k;f=g.kind;}
else if(h.box==="v"){if(b.k){c=b.k;f="word";}else if(!b.op&&!b.per&&j.fig(b.m)){c=b.m;f="fig";}else{c=b.m;f="own";}}
else{c=b.k;f=j.day(c)?"day":j.dim(c)?"word":"fig";}
if(i==="v"){if(f==="day")return{why:"A date groups the rows or the columns: it is not worked out as a value."};if(g&&g.v)return{part:Object.assign({},g.v)};return{part:f==="word"?{k:c}:{m:c}};}
if(f==="own")return{why:"This measure is worked out from the rows: it cannot group them."};if(b&&h.box!=="v"){e={k:b.k};["g","w","out"].forEach(function(a){if(b[a]!=null)e[a]=b[a];});if(i!=="f")["top","min","rest"].forEach(function(a){if(b[a]!=null)e[a]=b[a];});}
else e={k:c};var o=(i==="f"?l.f:l.r.concat(l.c)).filter(function(a){return a!==b;}),k=function(a){return o.some(function(b){return d(b)===d(a);});};if(f==="day"&&!e.g)e.g="y";if(k(e)&&f==="day"){var m=a.periods.offers(j.day(c)==="d").filter(function(a){return!k({k:e.k,g:a});})[0];if(m)e.g=m;}
if(k(e))return{why:i==="f"?"It already filters this pivot.":"It already stands in Rows or Columns."};return{part:e};}
function C(e,d,a,f,g){var c=y(e,d,a,f,g);if(c.why)return c.why;if(!(d.box===a&&!d.field)&&e[a].length>=b[a])return E[a];return"";}
function N(o,b,a,f,l,q){var p=C(o,b,a,l,q);if(p)return{why:p};var i=JSON.parse(JSON.stringify(o)),c=JSON.parse(JSON.stringify(y(o,b,a,l,q).part)),h=i[a],m,k=-1;if(!b.field)i[b.box].splice(b.ix,1);if(a==="r"||b.box==="r")delete i.op;if(a==="v"&&(b.field||b.box!=="v")){var j=["","tot","row","col","rank"].filter(function(b){var a=Object.assign({},c);if(b)a.as=b;else delete a.as;return!h.some(function(b){return g(b)===g(a);});});if(!j.length)return{why:"It already stands in Values, shown every way that is offered at once."};if(j[0])c.as=j[0];else delete c.as;}
f=f==null||f>h.length?h.length:Math.max(0,f);h.splice(f,0,c);m=a==="v"?g(c):d(c);var n=e(i,l);n[a].forEach(function(b,c){if((a==="v"?g(b):d(b))===m)k=c;});return k<0?{why:"It cannot stand there."}:{pv:n,ix:k};}
function X(h,e){var a=JSON.parse(JSON.stringify(h)),g=a.st==="shut",f=(e&&e.open)||{},c={},d;if(e&&e.own){if(e.sort)a.so=JSON.parse(JSON.stringify(e.sort));else delete a.so;}
(a.op||[]).forEach(function(a){c[a]=1;});Object.keys(f).forEach(function(a){if(!!f[a]===g)c[a]=1;else delete c[a];});d=Object.keys(c);if(d.length>b.op){if(g)delete a.st;else a.st="shut";d=Object.keys(f).filter(function(a){return!c[a];});}
if(d.length)a.op=d;else delete a.op;return a;}
function R(d,b,c){var a=JSON.parse(JSON.stringify(d));a[b].splice(c,1);if(b==="r")delete a.op;return e(a);}
function I(a){var b=function(b){var a=Object.assign({},b);delete a.rest;return a;};return{r:a.r.map(b),c:a.c.map(b),v:a.v,f:a.f,cut:a.cut||0};}
return{LIM:b,BOXES:D,AGS:q,SHOWS:s,REST:c,SEP:h,CUT:r,clean:e,read:o,of:Q,slots:A,merge:M,group:u,column:i,pairs:S,regroup:z,bins:t,step:B,narrow:x,fields:K,listed:L,notes:P,periods:T,two:Y,work:aa,valueName:$,fieldName:J,says:V,narrows:O,ready:U,why:C,move:N,stand:X,out:R,core:I};})();
PORTAL.pivotDraw=function(a){"use strict";var p=PORTAL.pivot,b=a.h,c=a.pv,d=a.W,e=a.st,u=a.put,x=a.base,L=a.group,l=a.vals,ae=c.r.concat(c.c),o=c.r.length,j=c.c.length,G=c.v.length;var T=["M4 5h16l-6 7v6l-4 2v-8z"];function s(a){return JSON.parse(JSON.stringify(a));}
function I(){return e.own?e.sort:c.so||null;}
function q(a){return p.fieldName(a,x(a.k));}
function Y(){var b=function(c){var b=String(c).trim(),d=a.t?a.t(b):b;return String(c).replace(b,function(){return d;});};var d=p.narrows(c,{field:q,only:function(a){return(a.out||[]).length?b(X(a)):"";},words:b,num:a.grouped,own:function(){return a.own?a.own():[];},cuts:function(a){return L(a).keys.length>a.top;}}).map(function(a){return a[1]?a[0]:b(a[0]);}).join("").replace(/^,\s*/,"");return d&&d.charAt(0).toUpperCase()+d.slice(1)+".";}
function D(b){var a=c.v[b];return p.valueName(a,a.k?x(a.k):l[b].label);}
function S(f,d){if(d.v==null)return d.dash?"\u2013":"";var h=c.v[f],b=d.v,g=d.signed&&b>0?"+":"",e=h.k?"count":h.ag||"";if(d.as==="pct")return(b<0?"":g)+a.pct(b);if(d.as==="idx")return b.toFixed(2);if(d.as==="rank")return String(b);if(e==="count"||e==="diff")return g+a.grouped(b);return g+((e==="avg"||e==="sd"||e==="med")&&!l[f].cur&&!l[f].avg&&PORTAL.figures.mid(b)||l[f].fmt(b));}
function F(b){var a=d.F[b[0]];return b[1]===p.REST?"All others":a&&a.names?a.names(b[1]):b[1];}
function P(h,g){var b=d.what(h,g||{j:0,b:0}),f=g?b.row.concat(b.col):b.row,e=[],c=f.length>0;f.forEach(function(b){var d=b[1]===p.REST?null:a.pair(ae[b[0]],b[1]);if(d)e.push(d);else c=false;});return c?e:null;}
var k=b("div",{cls:"wg-body wg-pvb"}),J=b("input",{type:"search",cls:"wg-pvq",placeholder:"Search the rows","aria-label":"Search the rows",value:e.q});var t=b("div",{cls:"wg-pvfb",role:"group","aria-label":"Filters"}),g=b("div",{cls:"heat-wrap wg-pvw"}),n=b("div",{cls:"wg-pvft",role:"status"}),ab=b("div",{cls:"wg-pvbar"},[J]);if(a.n)g.style.maxHeight=(a.n+3)*34+"px";J.addEventListener("input",function(){e.q=J.value;C();});if(o>1)[["Open all",true],["Shut all",false]].forEach(function(f){var g=b("button",{type:"button",cls:"btn wg-pvoa",text:f[0]});g.addEventListener("click",function(){e.open={};if((c.st==="shut")===f[1]||c.op){if(a.editing()){var b=s(c);if(f[1])delete b.st;else b.st="shut";delete b.op;u(b);return;}d.groups().forEach(function(a){e.open[a]=f[1];});}C();});ab.appendChild(g);});function O(a,b,c){return!!((a.out||[]).length||a.min!=null||(a.top&&b!=="f"&&d.folded(b==="c",c)));}
function X(d){var b=L(d),c=b.keys.filter(function(a){return d.out.indexOf(a)<0;});return c.length>2?a.grouped(c.length)+" kept":c.map(function(a){return b.names?b.names(a):a;}).join(", ")||"none";}
function ak(b){return[(b.out||[]).length?X(b):b.top||b.min!=null?"":"All",b.top?"top "+b.top:"",b.min!=null?"at least "+a.grouped(b.min):""].filter(Boolean).join(", ");}
function Q(j,k,f,d){var i=s(c),g=i[j][k];Object.keys(f).forEach(function(a){if(f[a]==null)delete g[a];else g[a]=f[a];});if(d){var h=a.root().querySelector(".wg-pvfl"),b=h&&h.getBoundingClientRect();d.stood=b?{x:b.left,y:b.top,h:b.height}:null;e.again=d;}u(i);}
function M(b){if(a.hand)a.hand(b);}
function N(n,g,i,r,s){var d=c[g][i],h=L(d),k=p.listed(h),f=(d.out||[]).slice(),l=r||{};function m(a){Q(g,i,{out:a.length&&a.length<k.length?a:null},{box:g,ix:i,K:l,chip:n.hasAttribute("data-chip")});}
var j=g==="f"||!G?[]:[null,{head:"Or keep only"}].concat([3,5,10].map(function(a){return{t:"Top "+a,on:d.top===a,role:"menuitemradio",fn:function(){Q(g,i,{top:d.top===a?null:a});}};}));if(j.length){var e=b("input",{type:"number",cls:"wg-pvmin",placeholder:"At least","aria-label":"At least",value:d.min==null?"":String(d.min)}),o=PORTAL.ticks.figure(e);e.addEventListener("change",function(){Q(g,i,{min:e.value.trim()===""||!isFinite(PORTAL.ticks.value(e))?null:PORTAL.ticks.value(e)});});e.addEventListener("click",function(a){a.stopPropagation();});j.push(o);}
return PORTAL.ticks.open({by:n,again:true,stood:s,host:a.root(),side:"end",cls:"wg-hpop wg-pvfl",label:"Filter "+q(d),many:a.low(x(d.k))+" values",own:h.kind==="word",none:"Nothing to choose from.",keep:l,list:k.map(function(a){return[a,null,h.names?h.names(a):a];}),on:function(a){return f.length>0&&f.indexOf(a)<0;},toggle:function(a){m(!f.length?k.filter(function(b){return b!==a;}):f.indexOf(a)>=0?f.filter(function(b){return b!==a;}):f.concat([a]));},clear:function(){m([]);},below:j});}
function E(e,f){var g=c[e][f],d=b("button",{type:"button",cls:"wg-pvfun"+(O(g,e,f)?" on":""),title:"Filter "+q(g),"aria-label":"Filter "+q(g),"aria-haspopup":"menu","data-f":e+f},[a.icon(T)]);d.addEventListener("click",function(a){a.stopPropagation();if(PORTAL.menu.of(d)){PORTAL.menu.shut(PORTAL.menu.of(d).el);return;}N(d,e,f);M(e+":"+f);});return d;}
function ag(){t.textContent="";t.appendChild(b("span",{cls:"wg-pvfl0"},[a.icon(T),b("span",{text:"Filters"})]));(a.tileOwn||[]).forEach(function(c){var d=c.drop?b("button",{type:"button",cls:"wg-pvfx",title:"Take this filter off","aria-label":"Take this filter off"},[a.icon(["M6 6l12 12","M18 6L6 18"])]):null;if(d)d.addEventListener("click",c.drop);t.appendChild(b("span",{cls:"wg-pvfc on"},[b("span",{},[b("span",{text:c.label}),b("b",{text:c.names.length>2?a.grouped(c.names.length)+" kept":c.names.join(", "),translate:"no"})]),d]));});["f","r","c"].forEach(function(d){c[d].forEach(function(g,e){if(d!=="f"&&!O(g,d,e))return;var f=b("button",{type:"button","aria-haspopup":"menu","data-f":d+e,"data-chip":"1"},[b("span",{text:x(g.k)}),b("b",{text:ak(g),translate:"no"})]),h=b("button",{type:"button",cls:"wg-pvfx",title:"Take this filter off","aria-label":"Take this filter off"},[a.icon(["M6 6l12 12","M18 6L6 18"])]);f.addEventListener("click",function(a){a.stopPropagation();if(PORTAL.menu.of(f)){PORTAL.menu.shut(PORTAL.menu.of(f).el);return;}N(f,d,e);});h.addEventListener("click",function(){var a=s(c);if(d==="f")a.f.splice(e,1);else{delete a[d][e].out;delete a[d][e].top;delete a[d][e].min;}u(a);});t.appendChild(b("span",{cls:"wg-pvfc"+(O(g,d,e)?" on":"")},[f,h]));});});var f=a.dims.filter(function(a){return!c.f.some(function(b){return b.k===a.key;});});if(f.length&&c.f.length<p.LIM.f){var d=b("button",{type:"button",cls:"btn wg-pvfa",text:"Add a filter","aria-haspopup":"menu"});d.addEventListener("click",function(b){b.stopPropagation();if(PORTAL.menu.of(d)){PORTAL.menu.shut(PORTAL.menu.of(d).el);return;}
PORTAL.menu.open({by:d,host:a.root(),cls:"wg-hpop wg-pvfm",label:"Filter by",rows:[{head:"Filter by"}].concat(f.map(function(b){return{t:b.key==="month"?a.base("month"):b.label,own:true,fn:function(){var d=s(c),f={k:b.key};if(a.day(b.key))f.g="y";d.f.push(f);e.again={box:"f",ix:d.f.length-1,K:{}};u(d);}};}))});});t.appendChild(d);}}
var f=d.cols(),v=c.lay==="side"&&o>1,B=v?o:1,H=d.rg||(d.rg={}),h=[],K=-1,R=-1,i=null,w=0;function r(a){return c.xv==="tot"&&j&&!a.grand?[0]:c.v.map(function(b,a){return a;});}
function aj(l,k){var h=l+":"+k;if(H[h])return H[h];var e=Infinity,g=-Infinity,b,c,a,i=f.filter(function(a){return!a.sub&&(!a.grand||!j);});for(b=0;b<d.R[k].n;b++)for(c=0;c<i.length;c++){a=d.shown(l,{i:k,a:b},i[c],f).v;if(a!=null){if(a<e)e=a;if(a>g)g=a;}}
return(H[h]=isFinite(e)?[e,g]:[0,0]);}
function ah(d,n,g,m,k){if(!a.cf||k.v==null||k.as==="rank"||g.total||g.sub||g.open===true||m.sub||(m.grand&&j)||(n&&c.xv==="tot"))return;var h=aj(n,g.i),i=h[0],e=h[1],l=k.v,f=(l-i)/((e-i)||1);if(a.cf==="bars"){d.classList.add("wg-db");d.style.setProperty("--w",(e>0?Math.max(0,Math.min(1,l/e))*100:0).toFixed(1)+"%");}
else if(a.cf==="scale")d.classList.add("wg-pvsc"),d.style.background="color-mix(in srgb, var(--acc) "+(Math.max(0,Math.min(1,f))*55).toFixed(0)+"%, transparent)";else d.insertBefore(b("i",{cls:"wg-ic "+(f>2/3?"up":f<1/3?"dn":"mid"),"aria-hidden":"true"}),d.firstChild);}
function an(c,e){var b=0,a=-1;f.forEach(function(f){r(f).forEach(function(g){if(a<0&&d.colId(f)===c&&g===e)a=b;b++;});});return a;}
function ac(a){var b=function(){if(!a.isConnected||!a.tHead||!a.tHead.rows[0])return;var b=0;[].forEach.call(a.tHead.rows[0].querySelectorAll("th.wg-pvrh"),function(d,c){if(c)a.style.setProperty("--l"+c,b+"px");b+=d.offsetWidth;});a.style.setProperty("--lw",b+"px");};b();(window.requestAnimationFrame||setTimeout)(b);}
function $(d,h){var i=b("button",{type:"button",cls:"wg-pvs"});if(a.still)i.setAttribute("data-s",d==="@"?"@":String(an(d,h)));var f=I(),k=f&&(d==="@"?!!f.name:f.c===d&&f.v===h),j=k?f.dir:0,g=d==="@"?1:-1;if(k)i.classList.add((d==="@"?-j:j)<0?"dn":"up");i.addEventListener("click",function(){var b=!k?(d==="@"?{name:1,dir:g}:{c:d,v:h,dir:g}):j===g?(d==="@"?{name:1,dir:-g}:{c:d,v:h,dir:-g}):null;if(a.editing()){var f=s(c);if(b)f.so=b;else delete f.so;e.own=false;e.sort=null;u(f);M(d==="@"?"r:0":"v:"+h);return;}
e.sort=b;e.own=true;C();M(d==="@"?"r:0":"v:"+h);});return i;}
function ai(){var s=c.xv!=="tot"&&G>1&&j>0,k=j?j+(s?1:0):1,g=[],m,e,h;for(m=0;m<k;m++)g.push(b("tr"));(v?c.r.map(function(b,a){return[a];}):[c.r.map(function(b,a){return a;})]).forEach(function(d,f){e=b("th",{scope:"col",rowspan:String(k),cls:"wg-pvrh"});if(!o)e.appendChild(b("span",{text:"All "+a.recs[1]}));d.forEach(function(a,d){if(d)e.appendChild(b("span",{cls:"wg-pvthen",text:" \u00b7 "}));if(!f&&!d){h=$("@",0);h.textContent=q(c.r[a]);h.title=q(c.r[a])+": click to sort";e.appendChild(h);}else e.appendChild(b("span",{text:q(c.r[a])}));e.appendChild(E("r",a));});g[0].appendChild(e);});function p(c,g,a,f){e=b("th",{scope:"col",cls:"num"});h=$(d.colId(c),g);h.textContent=a;h.title=(f||a)+": click to sort";e.appendChild(h);return e;}
function n(h,i,m,d){var f=r(h);if(f.length===1||c.xv==="tot")f.forEach(function(f,b){e=p(h,f,b?D(f):h.grand&&G>1&&j?"Total "+a.low(c.v[0].k?x(c.v[0].k):l[0].label):i,b?"":m);e.setAttribute("rowspan",String(k-d));if(b)e.classList.add("wg-xh");g[d].appendChild(e);});else{g[d].appendChild(b("th",{scope:"colgroup",cls:"num wg-pvg",colspan:String(f.length),rowspan:String(k-1-d),title:m||i},[b("span",{cls:"wg-pvgl",text:i})]));f.forEach(function(a){g[k-1].appendChild(p(h,a,D(a)));});}
return g[d].lastChild;}
if(!j)c.v.forEach(function(b,a){g[0].appendChild(p({grand:true},a,D(a)));});else{var i={};f.forEach(function(a,m){var top=a.sub?a.b:a.up,k=m?f[m-1]:null,c;if(a.grand){n(a,"Total","Total",0);return;}
if(j===1){c=n(a,d.label(true,1,a.b),"",0);if(!i[0]){i[0]=1;c.insertBefore(E("c",0),c.firstChild);}return;}
if(!k||k.grand||(k.sub?k.b:k.up)!==top){var l=0,h=m;while(h<f.length&&!f[h].grand&&(f[h].sub?f[h].b:f[h].up)===top){l+=r(f[h]).length;h++;}
e=b("th",{scope:"colgroup",cls:"num wg-pvg",colspan:String(l)},[b("span",{cls:"wg-pvgl",text:d.label(true,1,top)})]);if(!i[0]){i[0]=1;e.insertBefore(E("c",0),e.firstChild);}g[0].appendChild(e);}
c=n(a,a.sub?"Total":d.label(true,2,a.b),a.sub?d.label(true,1,a.b)+", total":"",1);if(!a.sub&&!i[1]){i[1]=1;c=s?g[1].lastChild:c;c.insertBefore(E("c",1),c.firstChild);}});}
return b("thead",{},g);}
function aa(i,g,h){var f=b("button",{type:"button",cls:"wg-tg"+(g?" open":""),"aria-expanded":g?"true":"false",text:h,title:(g?"Close ":"Open ")+h});f._g=d.rowId(i);f.addEventListener("click",function(){var b=f._g;if(a.editing()&&(c.op||[]).length<p.LIM.op){var d=s(c),h=(d.op||[]).filter(function(a){return a!==b;});if((!g)!==(c.st!=="shut"))h.push(b);if(h.length)d.op=h;else delete d.op;delete e.open[b];e.back=b;u(d);return;}
e.open[b]=!g;C(true);});return f;}
function Z(g,t){var h=b("tr"),j=g.total?"Total":d.label(false,g.i,g.a),q,i,o=c.sub===0&&g.open!=null;if(g.total){h.className="sum";h.appendChild(b("th",{scope:"row",colspan:String(B),text:"Total"}));}
else if(g.sub){h.className="wg-sub wg-pvsub";h.appendChild(b("th",{scope:"row",colspan:String(B),text:j+" total",style:"--d:"+g.d}));}
else{var n=g.open!=null,k=n?null:P(g),s=k&&k.every(function(b){return a.isOn(b[0],b[1]);});h.className=(n&&!v?"wg-sub":"")+(s?" picked":"");var p=function(){if(n)return aa(g,g.open,j);if(!k)return b("span",{text:j});var c=b("button",{type:"button",text:j,title:"Show only "+j});a.press(c,function(){a.pick(k);});if(a.mark)c._mk=a.mark(k,a.lines?function(){y({r:g,c:{j:0,b:0}});}:null);return c;};if(!v){q=b("th",{scope:"row",cls:g.d?"wg-kid":"",style:"--d:"+g.d},[p()]);h.appendChild(q);}
else for(i=0;i<B;i++){var m=(g.lead||[]).filter(function(a){return a.i===i+1;})[0];h.appendChild(b("th",{scope:"row",cls:i?"wg-pvsd":""},m?[aa(m,true,d.label(false,m.i,m.a))]:i===g.d?[p()]:[]));}}
f.forEach(function(i,j){r(i).forEach(function(m,p){var k=d.shown(m,g,i,f),n=b("td",{cls:"num"+(i.sub||i.grand?(p&&c.xv==="tot"?" wg-xv":" tot"):"")+(k.signed&&k.v?(k.v>0?" wg-up":" wg-dn"):""),text:g.bare?"":S(m,k),tabindex:"-1","data-c":t+"|"+j+"|"+m});if(k.dash)n.title="From nought or below, a change in percent says nothing.";if(a.still&&k.v!=null)n.setAttribute("data-n",String(Math.round(k.v*1e6)/1e6));if(o&&a.still)n.setAttribute("data-v",S(m,k));if(e.at&&e.at.v===m&&e.at.c===d.colId(i)&&e.at.r===(g.sub?"=":"")+(g.total?"0:":d.rowId(g)))n.classList.add("wg-at");if(!o)ah(n,m,g,i,k);if((g.total||g.sub||g.open!=null)&&k.v!=null&&!k.as&&!c.v[m].ag&&!g.bare&&l[m])PORTAL.howmade.lay(n,l[m].how==null?PORTAL.howmade.measure(l[m]):l[m].how);h.appendChild(n);});});return h;}
function _(a){return b("tr",{cls:"wg-pvsp","aria-hidden":"true"},[b("td",{colspan:String(B+f.reduce(function(b,a){return b+r(a).length;},0)),style:"height:"+Math.round(a*(w||30))+"px"})]);}
function V(b,c){var a;i.textContent="";if(b)i.appendChild(_(b));for(a=b;a<c;a++)i.appendChild(Z(h[a],a));if(c<h.length)i.appendChild(_(h.length-c));K=b;R=c;}
function ad(){if(h.length<=200)return;if(!w){var c=i.querySelector("tr:not(.wg-pvsp)");w=(c&&c.offsetHeight)||30;}
var a=Math.max(0,Math.floor(g.scrollTop/w)-30),b=Math.min(h.length,a+Math.ceil((g.clientHeight||440)/w)+60);if(a!==K||b!==R)V(a,b);}
g.addEventListener("scroll",ad,{passive:true});function z(d){var a=(d.getAttribute("data-c")||"").split("|"),c=h[+a[0]],b=f[+a[1]];return c&&b?{r:c,c:b,v:+a[2]}:null;}
function A(b){var a=z(b);if(!a)return;e.at={r:(a.r.sub?"=":"")+(a.r.total?"0:":d.rowId(a.r)),c:d.colId(a.c),v:a.v};Array.prototype.forEach.call(g.querySelectorAll('td.wg-at, td[tabindex="0"]'),function(a){a.classList.remove("wg-at");a.setAttribute("tabindex","-1");});b.classList.add("wg-at");b.setAttribute("tabindex","0");W(a);}
function y(b){if(!a.lines)return;var f=d.what(b.r,b.c,b.v),e=f.row.concat(f.col).map(F),c=d.lines(b.r,b.c,b.v);if(!c.length)return;a.lines(c,a.title+(e.length?": "+e.join(", "):""),"The "+a.recs[1]+" that make this figure");}
function W(c){n.textContent="";if(!c){n.appendChild(b("span",{cls:"muted",text:"Press a figure to see what it is made of. Press a heading to sort."}));return;}
var e=d.what(c.r,c.c,c.v),h=e.row.concat(e.col).map(F),k=S(c.v,d.shown(c.v,c.r,c.c,f));n.appendChild(b("b",{text:h.join(", ")||"Everything",translate:"no"}));n.appendChild(b("span",{cls:"wg-pvfv",text:D(c.v)+" "+(k||"\u2013"),translate:"no"}));if(e.n!=null&&a.count)e.n=a.count(d.lines(c.r,c.c,c.v));if(e.n!=null){n.appendChild(b("span",{text:"from"}));n.appendChild(b("span",{text:a.grouped(e.n)+" "+a.recs[e.n===1?0:1]}));}
var g=b("button",{type:"button",cls:"btn wg-pvsee",text:"See the rows"});g.disabled=!e.n||!a.lines;if(!a.lines)g.title="A downloaded presentation holds the figures. The rows behind them open in the app.";g.addEventListener("click",function(){y(c);});n.appendChild(g);var j=P(c.r,c.c);if(j){var i=b("button",{type:"button",cls:"btn wg-pvonly",text:"Filter the page",title:"Show only "+h.join(", ")});a.press(i,function(){a.pick(j);});n.appendChild(i);}}
if(a.mark)g._mkAt=function(e){var c=e.closest?e.closest("td[data-c]"):null,b=c&&z(c);if(!b)return null;A(c);return a.mark(P(b.r,b.c),a.lines&&d.lines(b.r,b.c,b.v).length?function(){y(b);}:null);};g.addEventListener("click",function(b){var a=b.target.closest?b.target.closest("td[data-c]"):null;if(a)A(a);});g.addEventListener("dblclick",function(a){var b=a.target.closest?a.target.closest("td[data-c]"):null,c=b&&z(b);if(c){a.stopPropagation();a.preventDefault();A(b);y(c);}});g.addEventListener("keydown",function(a){var b=a.target.closest?a.target.closest("td[data-c]"):null;if(!b)return;var d=b.parentNode,f=Array.prototype.indexOf.call(d.children,b),c=null;if(a.key==="Enter"||a.key===" "){a.preventDefault();A(b);if(a.key==="Enter")y(z(b));return;}
if(a.key==="ArrowRight")c=b.nextElementSibling;else if(a.key==="ArrowLeft")c=b.previousElementSibling;else if(a.key==="ArrowDown"||a.key==="ArrowUp"){var e=a.key==="ArrowDown"?d.nextElementSibling:d.previousElementSibling;c=e&&e.children[f+e.children.length-d.children.length];}
if(c&&c.matches("td[data-c]")){a.preventDefault();A(c);c.focus();}});function am(p){var k={},b=o,j,g=-1,m=0;d.groups().forEach(function(a){k[a]=true;});j=d.rows({open:k,sort:I()});var l=function(a){return j.filter(function(b){return b.total||b.i<=a;}).length<=3000;};while(b>1&&!l(b))b--;h=j.filter(function(a){return a.total||a.i<=b;});i.textContent="";var f={},n=function(a,e){var b=function(a){return String(d.label(false,a.i,a.a));},c=b(a);if(!f[a.d])f[a.d]=PORTAL.names.places(e,h.filter(function(b){return!b.total&&b.d===a.d;}).map(b));return PORTAL.filters&&PORTAL.filters.bare(c)===""?1e12:f[a.d].get(c);};h.forEach(function(a,l){var k=a.total?"":d.rowId(a),j=!a.total&&a.i<b;if(!a.total){a.open=j?d.opens(k,e.open):null;a.bare=c.sub===0&&!!a.open;}
var f=Z(a,l);if(a.total){i.appendChild(f);return;}
f.setAttribute("data-d",String(a.d));var h=d.F&&d.F[a.d]&&d.F[a.d].sheet;if(Array.isArray(h))f.setAttribute("data-ord",String(n(a,h)));else if(h)f.setAttribute("data-fig","1");if(g>=0&&a.d>g)f.hidden=true;else{g=j&&!a.open?a.d:-1;m++;}
i.appendChild(f);});p.setAttribute("data-live","1");if(b<o)a.note("this file holds its first "+b+" levels of rows");}
function C(n){var l=e.q.trim().toLowerCase(),p=n?g.scrollTop:0,c=b("table",{cls:"wg-pv"+(v?" wg-pvside":"")});h=d.rows({open:e.open,sort:I(),hit:l?function(b,a){return String(d.label(false,b,a)).toLowerCase().indexOf(l)>=0;}:null});k._pvSays=Y;k._pvRows=h.length;i=b("tbody");c.appendChild(ai());c.appendChild(i);K=R=-1;if(a.still&&!v&&o>1){am(c);g.textContent="";g.appendChild(c);ac(c);return;}
V(0,Math.min(h.length,h.length<=200?h.length:120));if(l&&!h.some(function(a){return!a.total;})){i.textContent="";i.appendChild(b("tr",{},[b("td",{colspan:String(B+f.reduce(function(b,a){return b+r(a).length;},0)),cls:"muted",text:"No row has that in its name."})]));}
g.textContent="";g.appendChild(c);var m=i.querySelector("td[data-c]");if(m)m.setAttribute("tabindex","0");ac(c);if(n)g.scrollTop=p;ad();var j=c.tHead.rows;if(j.length>1)(window.requestAnimationFrame||setTimeout)(function(){var top=0,a,b;for(a=0;a<j.length;a++){if(a)for(b=0;b<j[a].cells.length;b++)j[a].cells[b].style.top=top+"px";top+=j[a].offsetHeight;}});}
ag();C();var U=g.querySelector("td.wg-at");W(U?z(U):null);k.appendChild(ab);k.appendChild(t);k.appendChild(g);k.appendChild(n);if(e.back){var af=e.back;e.back=null;(window.requestAnimationFrame||setTimeout)(function(){[].some.call(k.querySelectorAll(".wg-tg"),function(a){if(a._g!==af)return false;a.focus({preventScroll:true});return true;});});}
if(e.again){var m=e.again;e.again=null;(window.requestAnimationFrame||setTimeout)(function(){var a=m.chip!==false&&k.querySelector('[data-chip][data-f="'+m.box+m.ix+'"]')||k.querySelector('[data-f="'+m.box+m.ix+'"]');if(!a||!a.isConnected)return;N(a,m.box,m.ix,m.K,m.stood);});}
function al(){return{head:(o?c.r.map(q):["All "+a.recs[1]]).concat([].concat.apply([],f.map(function(a){var b=a.grand?["Total"]:d.what({i:0,a:0},a).col.map(F).concat(a.sub?["total"]:[]);return r(a).map(function(a){return(b.join(" ")+(G>1||!j?" "+D(a):"")).trim();});}))),rows:function(){return h.filter(function(a){return!a.sub;}).map(function(b){var e=b.total?["Total"]:d.what(b,{j:0,b:0}).row.map(F),a=c.r.map(function(b,a){return e[a]||"";});if(!o)a=["Total"];return a.concat([].concat.apply([],f.map(function(a){return r(a).map(function(e){var c=d.shown(e,b,a,f).v;return PORTAL.exact.cell(c);});})));});}};}
return{node:k,narrowed:Y,sheet:al};};
