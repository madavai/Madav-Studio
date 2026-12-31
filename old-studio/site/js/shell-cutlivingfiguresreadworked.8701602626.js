
(function(){"use strict";var a=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null;};function b(h,g,d){if(!a(h))throw new Error("The bridge (".concat(d.from,"): the old shared name is not there."));var e=Object.keys(g);for(var b=0;b<e.length;b+=1){var name=e[b];if(!d.carried.includes(name)&&!d.dropped.includes(name)){throw new Error("The bridge (".concat(d.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var f=d.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0);});for(var b=0;b<f.length;b+=1)c(h,g,d,f[b]);}
function c(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var b=0;b<c.length;b+=1){var e=d[c[b]];if(!a(e)&&f.where.includes(name))return;if(!a(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,b+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function d(a){var c=a.LIM,b=/(?:[€$£¥]\s?)?-?\d[\d,]*(?:\.\d+)?(?:\s?(?:%|[KMBkmb]n?\b))?/g;function f(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function i(f){var d=[],a;f=String(f||"");b.lastIndex=0;while((a=b.exec(f))&&d.length<c.n){var e=a[0].replace(/\s+$/,"");if(!/\d/.test(e))continue;d.push({a:a.index,b:a.index+e.length,t:e});}
return d;}
function d(d){var b=a.count(String(d||""));if(!b)return null;var c=+b.end;if(/-$/.test(b.pre)){b=Object.assign({},b,{pre:b.pre.slice(0,-1)});c=-c;}
return isFinite(c)?{v:c,c:b}:null;}
function g(a){var b="";a++;while(a>0){b=String.fromCharCode(65+(a-1)%26)+b;a=Math.floor((a-1)/26);}
return b;}
function name(a,b){return g(a)+(b||1);}
function e(b){var a=String(b);return a.indexOf(".")>=0?Math.min(4,a.length-a.indexOf(".")-1):0;}
function h(d,h,e){var a=d&&d.n?d.n[String(h)]:null,c=a&&a.lo!==void 0?a.lo:Math.min(0,e*2),b=a&&a.hi!==void 0?a.hi:e?Math.max(0,e*2):100;var f=Math.abs(b-c)||1,g=Math.pow(10,Math.floor(Math.log(f)/Math.LN10)-2);return[c,b,g];}
function j(i,g,j,m){i=i||{};g=g||[];j=j||[];var k=i.n||{},h=i.w||[],n=Math.max(g.length,h.length,1);function l(a){while(a.length<n)a.push({t:""});return a;}
var q=l(g.map(function(b,c){var a=k[String(c)];return a&&a.fm?{t:"",fm:a.fm}:{t:b&&b.v!==void 0?String(b.v):""};}));var r=l(h.map(function(b,c){var a=j[c]||{};return b.fm?{t:"",fm:b.fm}:{t:String((a.i||0)+1)};}));var b=null;try{b=typeof m==="function"?m({rows:[q,r]}):null;}catch(a){b=null;}
var o=g.map(function(g,j){var i=k[String(j)],c=b&&b[0]&&b[0][j],h=d(g&&g.t);if(!(i&&i.fm))return{v:g.v,t:h&&g.v!==void 0&&g.v!==h.v?a.write(Object.assign({},h.c,{dec:Math.max(h.c.dec||0,e(g.v))}),g.v):g.t};if(!c)return{v:void 0,t:g.t};if(typeof c.v==="number"&&h)return{v:c.v,t:a.write(h.c,c.v)};return{v:c.v,t:f(c.v)?String(c.t):String(c.v==null?"":c.t)};});var p=h.map(function(d,f){if(!d.fm){var e=Math.max(0,Math.min(d.ch.length-1,(j[f]||{}).i||0));return{v:e+1,t:d.ch[e]};}
var a=b&&b[1]&&b[1][f];return a?{v:a.v,t:String(a.t).slice(0,c.word)}:{v:void 0,t:d.t};});return{n:o,w:p};}
return{tokens:i,read:d,name:name,range:h,work:j};}
var e={cutLivingFiguresReadWorked:{livingFigures:d}};b(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},e,{"from":"apps/bridge/src/carried/living-figures-read-worked.ts","carried":["cutLivingFiguresReadWorked"],"dropped":[],"where":[]});})();
