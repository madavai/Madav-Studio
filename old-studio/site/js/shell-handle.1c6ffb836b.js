
(function(){"use strict";var b=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null};function c(i,h,a){if(!b(i))throw new Error("The bridge (".concat(a.from,"): the old shared name is not there."));var e=Object.keys(h);for(var c=0;c<e.length;c+=1){var name=e[c];if(!a.carried.includes(name)&&!a.dropped.includes(name)){throw new Error("The bridge (".concat(a.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var g=a.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0)});for(var d=0;d<g.length;d+=1)f(i,h,a,g[d]);}
function f(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var a=0;a<c.length;a+=1){var e=d[c[a]];if(!b(e)&&f.where.includes(name))return;if(!b(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,a+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function d(g){var c=g.one,a=g.fin,e=40,j=200,i=/^[\w-]{1,60}\|[\w-]{1,60}$/;function f(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function b(a){return Math.round(a*100)/100;}
function n(b,a){a=a||{};var i=isFinite(+a.f)&&+a.f>0?+a.f:1,j=g.marks(a.marks),name=typeof a.name==="function"?a.name:String,d={},h=0,f=0,e=[];(b&&b.keys||[]).forEach(function(g){var a=b.v?b.v[g]:null;if(a==null||!isFinite(+a))return;a=+a;var l=c(name(g)),k=j[l]||0;d[g]=a*i*(1+k/100);h+=d[g];f+=a;if(k)e.push([l,k]);});return{v:d,total:h,real:f,moved:e};}
function d(f){var d=[];(Array.isArray(f)?f:[]).forEach(function(f){if(d.length>=e||!Array.isArray(f)||f.length!==3)return;var g=c(f[0]),h=c(f[1]),i=b(a(f[2]));if(!g||!h||g===h||!(i>0))return;d.push([g,h,i]);});return d;}
function h(e,g){var c={};Object.keys(f(e)?e:{}).forEach(function(b){c[b]=a(e[b]);});d(g).forEach(function(a){if(c[a[0]]===void 0||c[a[1]]===void 0)return;c[a[0]]=b(c[a[0]]-a[2]);c[a[1]]=b(c[a[1]]+a[2]);});return c;}
function k(g,i,j,m,n){g=d(g);i=c(i);j=c(j);m=b(a(m));if(!i||!j||i===j||!(m>0)||!f(n)||n[i]===void 0||n[j]===void 0)return{m:g,got:0};var o=h(n,g)[i];if(!(o>0))return{m:g,got:0};var k=b(Math.min(m,o));if(!(k>0))return{m:g,got:0};var l=g[g.length-1];if(l&&l[0]===i&&l[1]===j)g[g.length-1]=[i,j,b(l[2]+k)];else{if(g.length>=e)return{m:g,got:0};g.push([i,j,k]);}
return{m:g,got:k};}
function l(c){var a={},b=0;if(!f(c))return a;Object.keys(c).forEach(function(e){if(b>=j||!i.test(e))return;var f=d(c[e]);if(!f.length)return;a[e]=f;b++;});return a;}
function m(b,d,c){b=Math.round(a(b));c=a(c);if(b<1||!(c>0))return-1;return Math.max(0,Math.min(b-1,Math.floor(a(d)/c*b)));}
return{NMOVE:e,what:n,moves:d,pour:k,poured:h,table:l,under:m};}
function g(){var a=[-50,50],d=24;function g(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function e(a){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,60);}
function b(a){a=+a;return isFinite(a)?a:0;}
function c(b){b=Math.round(+b);return isFinite(b)?Math.max(a[0],Math.min(a[1],b)):0;}
function f(a,d){a=b(a);d=b(d);return a?c((d/a-1)*100):0;}
function h(b){var a={},f=0;if(!g(b))return a;Object.keys(b).forEach(function(i){var g=e(i),h=c(b[i]);if(!g||!h||f>=d||a[g]!==void 0)return;a[g]=h;f++;});return a;}
return{LIM:a,NM:d,one:e,fin:b,pct:c,by:f,marks:h};}
var a=function(b){var a=+b;return isFinite(a)?a:0;};function e(b){b=b||{};var c=typeof b.fmt==="function"?b.fmt:function(a){return String(Math.round(a))},d=a(b.total)-a(b.real);if(b.kind==="plan")return"Plan, not data: "+(b.n===1?"1 move":a(b.n)+" moves")+" \xB7 the total stays "+c(a(b.total));return"What if "+c(a(b.total))+" \xB7 really "+c(a(b.real))+", "+(d>=0?"+":"\u2212")+c(Math.abs(d));}
var h={cutHandleSentenceIfPlan:{handleRules:d,handleSays:e,movedMarks:g}};c(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},h,{"from":"apps/bridge/src/carried/handle-sentence-if-plan.ts","carried":["cutHandleSentenceIfPlan"],"dropped":[],"where":[]});})();
(function(){"use strict";var c=typeof window!=="undefined"?window:globalThis;c.PORTAL=c.PORTAL||{};var a=c.PORTAL.cutHandleSentenceIfPlan.movedMarks();var b=c.PORTAL.cutHandleSentenceIfPlan.handleRules({one:a.one,fin:a.fin,marks:a.marks});function d(a){return c.PORTAL.cutHandleSentenceIfPlan.handleSays.apply(this,arguments);}
c.PORTAL.handle={LIM:a.LIM.slice(),NM:a.NM,NMOVE:b.NMOVE,pct:a.pct,by:a.by,marks:a.marks,what:b.what,moves:b.moves,pour:b.pour,poured:b.poured,table:b.table,under:b.under,says:d};})();
