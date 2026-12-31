
(function(){"use strict";var b=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null;};function c(i,h,a){if(!b(i))throw new Error("The bridge (".concat(a.from,"): the old shared name is not there."));var f=Object.keys(h);for(var c=0;c<f.length;c+=1){var name=f[c];if(!a.carried.includes(name)&&!a.dropped.includes(name)){throw new Error("The bridge (".concat(a.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var g=a.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0);});for(var d=0;d<g.length;d+=1)e(i,h,a,g[d]);}
function e(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var a=0;a<c.length;a+=1){var e=d[c[a]];if(!b(e)&&f.where.includes(name))return;if(!b(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,a+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
var a=function(b){var a=+b;return isFinite(a)?a:0;};function d(b){b=b||{};var c=typeof b.fmt==="function"?b.fmt:function(a){return String(Math.round(a));},d=a(b.total)-a(b.real);if(b.kind==="plan")return"Plan, not data: "+(b.n===1?"1 move":a(b.n)+" moves")+" \xB7 the total stays "+c(a(b.total));return"What if "+c(a(b.total))+" \xB7 really "+c(a(b.real))+", "+(d>=0?"+":"\u2212")+c(Math.abs(d));}
var f={cutHandleSentenceIfPlan:{handleSays:d}};c(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},f,{"from":"apps/bridge/src/carried/handle-sentence-if-plan.ts","carried":["cutHandleSentenceIfPlan"],"dropped":[],"where":[]});})();
(function(){"use strict";var d=typeof window!=="undefined"?window:globalThis;d.PORTAL=d.PORTAL||{};var g=[-50,50],j=24,h=40,n=200,m=/^[\w-]{1,60}\|[\w-]{1,60}$/;function e(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function b(a){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,60);}
function a(a){a=+a;return isFinite(a)?a:0;}
function c(a){return Math.round(a*100)/100;}
function i(a){a=Math.round(+a);return isFinite(a)?Math.max(g[0],Math.min(g[1],a)):0;}
function o(b,c){b=a(b);c=a(c);return b?i((c/b-1)*100):0;}
function k(c){var a={},d=0;if(!e(c))return a;Object.keys(c).forEach(function(g){var e=b(g),f=i(c[g]);if(!e||!f||d>=j||a[e]!==undefined)return;a[e]=f;d++;});return a;}
function t(c,a){a=a||{};var h=isFinite(+a.f)&&+a.f>0?+a.f:1,i=k(a.marks),name=typeof a.name==="function"?a.name:String,d={},g=0,f=0,e=[];((c&&c.keys)||[]).forEach(function(j){var a=c.v?c.v[j]:null;if(a==null||!isFinite(+a))return;a=+a;var l=b(name(j)),k=i[l]||0;d[j]=a*h*(1+k/100);g+=d[j];f+=a;if(k)e.push([l,k]);});return{v:d,total:g,real:f,moved:e};}
function f(e){var d=[];(Array.isArray(e)?e:[]).forEach(function(e){if(d.length>=h||!Array.isArray(e)||e.length!==3)return;var f=b(e[0]),g=b(e[1]),i=c(a(e[2]));if(!f||!g||f===g||!(i>0))return;d.push([f,g,i]);});return d;}
function l(d,g){var b={};Object.keys(e(d)?d:{}).forEach(function(c){b[c]=a(d[c]);});f(g).forEach(function(a){if(b[a[0]]===undefined||b[a[1]]===undefined)return;b[a[0]]=c(b[a[0]]-a[2]);b[a[1]]=c(b[a[1]]+a[2]);});return b;}
function p(d,g,i,m,n){d=f(d);g=b(g);i=b(i);m=c(a(m));if(!g||!i||g===i||!(m>0)||!e(n)||n[g]===undefined||n[i]===undefined)return{m:d,got:0};var o=l(n,d)[g];if(!(o>0))return{m:d,got:0};var j=c(Math.min(m,o));if(!(j>0))return{m:d,got:0};var k=d[d.length-1];if(k&&k[0]===g&&k[1]===i)d[d.length-1]=[g,i,c(k[2]+j)];else{if(d.length>=h)return{m:d,got:0};d.push([g,i,j]);}
return{m:d,got:j};}
function r(c){var a={},b=0;if(!e(c))return a;Object.keys(c).forEach(function(d){if(b>=n||!m.test(d))return;var e=f(c[d]);if(!e.length)return;a[d]=e;b++;});return a;}
function s(b,d,c){b=Math.round(a(b));c=a(c);if(b<1||!(c>0))return-1;return Math.max(0,Math.min(b-1,Math.floor(a(d)/c*b)));}
function q(a){return d.PORTAL.cutHandleSentenceIfPlan.handleSays.apply(this,arguments);}
d.PORTAL.handle={LIM:g.slice(),NM:j,NMOVE:h,pct:i,by:o,marks:k,what:t,moves:f,pour:p,poured:l,table:r,under:s,says:q};})();
