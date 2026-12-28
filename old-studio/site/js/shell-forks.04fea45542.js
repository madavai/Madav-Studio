
(function(){"use strict";var e=typeof window!=="undefined"?window:globalThis,n=(e.PORTAL=e.PORTAL||{});var o=/^s[a-z0-9]{1,8}$/,f=4,p=40,c=["gt","lt","ge","le"],m=40;function a(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function w(a){return typeof a==="string"?a.replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/\s+/g," ").trim().slice(0,p):"";}
function j(a,b){return typeof a==="string"&&o.test(a)&&(!Array.isArray(b)||b.indexOf(a)>=0);}
function g(d,e){if(!Array.isArray(d))return undefined;var b=[],c={};d.forEach(function(d){if(b.length>=f||!a(d)||!j(d.to,e)||c[d.to])return;c[d.to]=1;b.push({t:w(d.t)||"",to:d.to});});return b.length>=2?b:undefined;}
function r(a,b){return a==="end"?"end":j(a,b)?a:undefined;}
function i(a){if(typeof a==="string"&&a.trim()==="")return NaN;if(typeof a==="boolean"||a===null)return NaN;return+a;}
function v(b,f){if(!a(b)||c.indexOf(b.op)<0)return undefined;var d=typeof f==="function"?f(b.fg):a(b.fg)?b.fg:null;if(!d)return undefined;var e=i(b.v);if(!isFinite(e))return undefined;return{fg:d,op:b.op,v:Math.round(e*1e6)/1e6};}
function d(b,e){if(!a(b)||!a(e)||c.indexOf(b.op)<0)return null;var d=i(e.v);if(!isFinite(d))return null;return b.op==="gt"?d>b.v:b.op==="lt"?d<b.v:b.op==="ge"?d>=b.v:d<=b.v;}
function t(a,c){var b=d(a,c);return{k:b===null?"unknown":b?"in":"out",op:a&&a.op,v:a&&a.v};}
function b(b){return(Array.isArray(b)?b:[]).filter(function(b){return a(b)&&typeof b.id==="string";});}
function l(f,e){var c=[];b(f).forEach(function(b){if(!a(b.wh))return;var f=null;try{f=typeof e==="function"?e(b.wh.fg):null;}catch(a){f=null;}if(d(b.wh,f)===false)c.push(b.id);});return c;}
function h(m,j,l){var f=b(m),k=Array.isArray(l)?l:[],a=f.map(function(a){return a.id;});var i=function(b){return a.indexOf(b)>=0&&k.indexOf(b)<0;};var d=function(c){for(var b=c+1;b<a.length;b++)if(i(a[b]))return a[b];return undefined;};if(j==null)return d(-1);var e=a.indexOf(j);if(e<0)return undefined;var c=f[e];if(Array.isArray(c.fk)){var g=c.fk.filter(function(a){return a&&i(a.to);})[0];if(g)return g.to;}
if(c.nx==="end")return undefined;var h=c.nx?a.indexOf(c.nx):-1;if(h>=0)return d(h-1);return d(e);}
function u(g,i,f){var c=[],e=b(g),d={};e.forEach(function(a){d[a.id]=a;});var a=i;while(a&&c.length<m&&c.indexOf(a)<0){c.push(a);if(d[a]&&Array.isArray(d[a].fk))break;a=h(e,a,f);}
return c;}
function k(f,e){var c=b(f),a=Array.isArray(e)?e:[],d=[];c.forEach(function(g){if(!Array.isArray(g.fk)||a.indexOf(g.id)>=0)return;var b=g.fk.filter(function(b){return b&&a.indexOf(b.to)<0;}).map(function(b){return{t:b.t,to:b.to,w:u(c,b.to,a)};});if(!b.length)return;var e="";for(var f=0;f<b[0].w.length&&!e;f++){var h=b[0].w[f];if(b.every(function(a){return a.w.indexOf(h)>=0;}))e=h;}
d.push({id:g.id,join:e,choices:b.map(function(a){var b=e?a.w.indexOf(e):-1;return{t:a.t,to:a.to,steps:b>=0?a.w.slice(0,b):a.w};})});});return d;}
function s(e,c,d){var a=Array.isArray(c)?c:[],b=[];k(e,d).forEach(function(e){var d=a.indexOf(e.id);if(d<0)return;var c=a[d+1];e.choices.forEach(function(d){if(c!==undefined&&d.steps.indexOf(c)>=0)return;if(c===undefined)return;d.steps.forEach(function(c){if(a.indexOf(c)<0&&b.indexOf(c)<0)b.push(c);});});});return b;}
function q(h,i){var d=Array.isArray(h)?h:[],e=d.filter(function(b){return a(b)&&b.k==="steps"&&Array.isArray(b.steps);})[0];var c=e?l(e.steps,i):[];if(!c.length)return d.slice();var f=function(a){return JSON.parse(JSON.stringify(a));},b=[];d.forEach(function(d){if(!a(d))return;if(d===e){var h=f(d);h.steps=h.steps.filter(function(a){return c.indexOf(a.id)<0;});var i=h.steps.map(function(a){return a.id;});h.steps.forEach(function(a){if(a.fk){a.fk=g(a.fk,i.filter(function(b){return b!==a.id;}));if(!a.fk)delete a.fk;}if(a.nx&&a.nx!=="end"&&i.indexOf(a.nx)<0)delete a.nx;});if(h.steps.length)b.push(h);return;}
if(!Array.isArray(d.shows)||!d.shows.some(function(a){return c.indexOf(a)>=0;})){b.push(d);return;}
var j=d.shows.filter(function(a){return c.indexOf(a)<0;});if(!j.length)return;var k=f(d);k.shows=j;b.push(k);});return b;}
n.forks={held:q,NCH:f,OPS:c,fkClean:g,nxClean:r,whClean:v,holds:d,said:t,skipped:l,next:h,paths:k,off:s};})();
