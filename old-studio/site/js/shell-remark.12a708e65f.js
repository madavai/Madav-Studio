
(function(){"use strict";var a=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null};function b(i,h,b){if(!a(i))throw new Error("The bridge (".concat(b.from,"): the old shared name is not there."));var f=Object.keys(h);for(var d=0;d<f.length;d+=1){var name=f[d];if(!b.carried.includes(name)&&!b.dropped.includes(name)){throw new Error("The bridge (".concat(b.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var g=b.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0)});for(var e=0;e<g.length;e+=1)c(i,h,b,g[e]);}
function c(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var b=0;b<c.length;b+=1){var e=d[c[b]];if(!a(e)&&f.where.includes(name))return;if(!a(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,b+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function e(m){var h=["half","big","rise","fall"];var g={remHalf:"{n} alone is more than half of {t}: {p}.",remBig:"{n} is the largest of {t}: {v}, {p} of the whole.",remRise:"{n} rose fastest in {t}: up {p} in {m}, from {a} to {b}.",remFall:"{n} fell the most in {t}: down {p} in {m}, from {a} to {b}."};function b(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function c(a){return typeof a==="number"&&isFinite(a)?a:null;}
function a(a,b){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b||120);}
function d(b,a){return String(b||"").replace(/\{(\w+)\}/g,function(c,b){return a[b]!=null?String(a[b]):"";});}
function f(c,b){var a=Math.round(Math.abs(c)*100);return b==="fr"?a+"\xA0%":a+"%";}
function e(c,d){var a=c&&b(c.frames)?c.frames[d]:"";return typeof a==="string"&&a?a:g[d];}
function l(b,f){if(f){var e=c(b.w);if(e!=null)return[e,a(b.ws!=null?b.ws:b.w,40)];}
var d=Array.isArray(b.v)?c(b.v[b.v.length-1]):null;return d==null?[null,""]:[d,a(Array.isArray(b.s)?b.s[b.s.length-1]:d,40)];}
function j(m,q){var h=m&&b(m.F)?m.F:null,k=[];if(!h||!Array.isArray(h.rows))return k;var u=q&&q.lang,y=Array.isArray(h.months)?h.months:[],w=y.length,v=a(m.name,80)||a(h.m,80);var r=h.rows.filter(function(c){return b(c)&&a(c.n,80);});if(r.length<2)return k;var j=r.map(function(a){return l(a,w);}),n=0;j.forEach(function(a){if(a[0]!=null&&a[0]>0)n+=a[0];});var t=h.all&&c(h.all.v);if(t!=null&&t>n)n=t;var i=-1;j.forEach(function(a,b){if(a[0]!=null&&(i<0||a[0]>j[i][0]))i=b;});if(i>=0&&n>0&&j[i][0]>0){var x=j[i][0]/n,p=a(r[i].n,80);if(x>0.5)k.push({id:m.id,part:p,kind:"half",said:d(e(q,"remHalf"),{n:p,t:v,p:f(x,u),v:j[i][1]})});else k.push({id:m.id,part:p,kind:"big",said:d(e(q,"remBig"),{n:p,t:v,p:f(x,u),v:j[i][1]})});}
if(w>=2){var g=w-1,z=a(Array.isArray(h.names)?h.names[g]:y[g],40),s=null,o=null;r.forEach(function(a){var d=Array.isArray(a.v)?c(a.v[g-1]):null,e=Array.isArray(a.v)?c(a.v[g]):null;if(d==null||e==null||d===0||Array.isArray(a.no)&&(a.no.indexOf(g)>=0||a.no.indexOf(g-1)>=0))return;var b=(e-d)/Math.abs(d),f={r:a,ch:b};if(b>0&&(!s||b>s.ch))s=f;if(b<0&&(!o||b<o.ch))o=f;});[[s,"rise","remRise"],[o,"fall","remFall"]].forEach(function(i){var h=i[0];if(!h)return;var b=h.r,j=a(b.n,80),c=Array.isArray(b.s)?b.s:[];k.push({id:m.id,part:j,kind:i[1],said:d(e(q,i[2]),{n:j,t:v,p:f(h.ch,u),m:z,a:a(c[g-1]!=null?c[g-1]:b.v[g-1],40),b:a(c[g]!=null?c[g]:b.v[g],40)})});});}
return k;}
function i(c,d){var a=[];(Array.isArray(c)?c:[]).forEach(function(c){if(b(c)&&typeof c.id==="string"&&c.id)j(c,d).forEach(function(b){a.push(b);});});return a;}
function k(d){var c=(Array.isArray(d)?d:[]).map(function(a){return[a.id,a.kind,a.part,a.said].join("");}).join(""),a=5381;for(var b=0;b<c.length;b++)a=(a*33^c.charCodeAt(b))>>>0;return"r"+a.toString(36);}
function name(c){var d;return b(c)?a(c.nm||b(c.kpi)&&(c.k==="chart"&&(d=m.farTitle())?d(c):c.kpi.title)||"",80):"";}
return{KINDS:h,F0:g,facts:i,sig:k,name:name};}
var d={cutRemarkLargestRiserFell:{remarkRules:e}};b(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},d,{"from":"apps/bridge/src/carried/remark-largest-riser-fell.ts","carried":["cutRemarkLargestRiserFell"],"dropped":[],"where":[]});})();
(function(){"use strict";var c=typeof window!=="undefined"?window:globalThis,b=(c.PORTAL=c.PORTAL||{});var d=9,e=40,i=400;var a=b.cutRemarkLargestRiserFell.remarkRules({farTitle:function(){return b.farTitle;}}),f=a.facts,g=a.sig;function k(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function j(a){a=String(a||"");return a.length<=e?a:a.slice(0,e-1).replace(/\s+\S*$/,"")+"…";}
function h(c,b){var a=f(c,b).slice(0,d);return{steps:a.map(function(a){return{name:j(a.said),nt:a.said.slice(0,i)};}),lit:a.map(function(a){return[a.id];}),pk:a.map(function(b){var a={};a[b.id]=[b.part];return a;}),facts:a,sig:g(a)};}
function l(c,e,f,d){d=d||{};if(!k(c)||c.by!=="rem"||!b.stepby)return false;var a=h(f,d);if(!a.steps.length)return false;if(c.rs===a.sig&&Array.isArray(c.steps)&&c.steps.length===a.steps.length)return false;b.stepby.put(c,e,a.steps,a.lit,a.pk,d.newId);c.rs=a.sig;return true;}
b.remark={KINDS:a.KINDS,MAX:d,F0:a.F0,facts:f,steps:h,sig:g,stage:l,name:a.name};})();
