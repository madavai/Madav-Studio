
(function(){"use strict";var a=typeof window!=="undefined"?window:globalThis;a.PORTAL=a.PORTAL||{};var r=/^[\w-]{1,60}$/,j=/^f[a-z0-9]{3,10}$/,e={kpi:20000,t:40,list:400};var i=a.PORTAL.cutFigsDatesClock.CLOCKS,k=a.PORTAL.cutFigsDatesClock.CLOCK_PER,q=/^(\d{4})-(\d{2})-(\d{2})$/;function b(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function A(d){try{var a=JSON.stringify(d);if(!a||a.length>e.kpi)return null;var c=JSON.parse(a);return b(c)?c:null;}catch(a){return null;}}
function t(a){var c={ck:a.ck};if(typeof a.i==="string"&&j.test(a.i))c.i=a.i;if(a.ck==="left"){var b=q.exec(String(a.to||""));if(!b||+b[2]<1||+b[2]>12||+b[3]<1||+b[3]>31)return null;c.to=a.to;}
if(a.ck==="rate"){var d=typeof a.r==="number"&&isFinite(a.r)?Math.max(0,Math.min(1e9,a.r)):1;c.r=Math.round(d*1000)/1000;c.per=k[a.per]?a.per:"s";}
return c;}
function s(a){if(b(a)&&i.indexOf(a.ck)>=0)return t(a);if(!b(a)||typeof a.from!=="string"||!r.test(a.from))return null;var d=A(a.kpi);if(!d)return null;var c={from:a.from,kpi:d};if(typeof a.i==="string"&&j.test(a.i))c.i=a.i;if(a.whl)c.whl=1;return c;}
function p(c){var a=c&&b(c.all)?c.all.s:null;if(typeof a!=="string")return null;a=a.replace(/[\u0000-\u001f]/g," ").trim().slice(0,e.t);return a||null;}
function d(a){return a.i?"i:"+a.i:a.ck?"c:"+JSON.stringify(a):"d:"+a.from+JSON.stringify(a.kpi);}
function n(c,b,d){return a.PORTAL.cutFigsDatesClock.clock.apply(this,arguments);}
function x(a,c){if(!Array.isArray(a))return a;return a.map(function(a){if(!b(a)||!Array.isArray(a.runs)||!a.runs.some(function(a){return a&&b(a.fg);}))return a;var g={},f=[];a.runs.forEach(function(e,l){if(!e||!b(e.fg)){f.push(e);return;}
var h=d(e.fg),i=l>0?a.runs[l-1]:null;if(g[h]&&i&&b(i.fg)&&d(i.fg)===h)return;if(g[h]&&e.fg.i)return;g[h]=1;var k=typeof c==="function"?c(e.fg):null,j={};Object.keys(e).forEach(function(a){j[a]=e[a];});if(typeof k==="string"&&k)j.t=k;f.push(j);});var e={};Object.keys(a).forEach(function(b){e[b]=a[b];});e.runs=f;e.t=f.map(function(a){return a.t||"";}).join("");return e;});}
function z(e){var a=[],c={};(Array.isArray(e)?e:[]).forEach(function(e){(e&&Array.isArray(e.runs)?e.runs:[]).forEach(function(e){if(!e||!b(e.fg))return;var f=d(e.fg);if(c[f])return;c[f]=1;a.push({fg:e.fg,t:e.t||""});});});return a;}
function v(f,h,b){var c=(Array.isArray(f)?f:[]).filter(function(a){return Array.isArray(a)&&typeof a[0]==="string";});var d=c.filter(function(a){return a[0]===b;}),g=c.filter(function(a){return a[0]!==b;}),a=[];d.concat(g).forEach(function(c){var d=[];try{d=h(c[0])||[];}catch(a){d=[];}
d.forEach(function(d){if(a.length>=e.list||!d||!d.spec||!d.name)return;a.push({from:c[0],page:String(c[1]||c[0]),own:!!c[2],here:c[0]===b,name:String(d.name),spec:d.spec});});});return a;}
function w(c,d,e){var a=function(a){try{return(e(a)||[]).map(function(a){return a.s;});}catch(a){return[];}};var b=a(d);if(!b.length)return c.slice();return c.filter(function(d){var c=a(d.name+" "+d.page);return b.every(function(a){return c.some(function(b){return b.indexOf(a)===0;});});});}
var f=0;function D(){var a=new Date();if(!f)f=a.getTime();return{ms:a.getTime(),open:f,y:a.getFullYear(),mo:a.getMonth()+1,d:a.getDate(),h:a.getHours(),mi:a.getMinutes()};}
function o(d){var c=a.PORTAL,e=null;if(b(d)&&d.ck){var g=c.shell&&c.shell.lang&&c.shell.lang.now?c.shell.lang.now():"en";return n(d,D(),g)||null;}
if(!b(d)||typeof c.farWake!=="function")return null;try{e=c.farWake(d.from);}catch(a){e=null;}
if(!e||typeof e.figs!=="function")return null;var f=function(){return e.figs({id:"fig",kpi:d.kpi},false);};try{return p(c.figs.under?c.figs.under(d.from,e,f,!!d.whl):f());}catch(a){return null;}}
function C(g){var f=a.PORTAL,e=null;if(!b(g)||typeof f.farWake!=="function")return null;try{e=f.farWake(g.from);}catch(a){e=null;}
if(!e||typeof e.figs!=="function")return null;var d=null;try{d=e.figs({id:"fig",kpi:g.kpi},false);}catch(a){d=null;}
var c=d&&b(d.all)?d.all:null;if(!c||typeof c.v!=="number"||!isFinite(c.v))return null;return{v:c.v,s:typeof c.s==="string"?c.s:""};}
var l=0,m={};function y(e,a){if(!e||!b(a))return;var c=d(a);m[c]=a;e.setAttribute("data-fgk",c);if(a.ck)B();}
var c=0;function B(){if(c||!a.setInterval)return;c=a.setInterval(function(){if(!g(true)){a.clearInterval(c);c=0;}},1000);}
function u(){if(c)g(true);}
function g(d){var b=a.document,c=a.PORTAL;if(!b||!b.querySelectorAll)return;var f=[b];Array.prototype.forEach.call(b.querySelectorAll("[data-view], #ed-slide, #ed-dash"),function(a){if(a.shadowRoot)f.push(a.shadowRoot);});var e=0;f.forEach(function(a){Array.prototype.forEach.call(a.querySelectorAll(d?'.cv-fg[data-fgk^="c:"], .cv-fg[data-fgk^="i:"]':".cv-fg"),function(a){var b=m[a.getAttribute("data-fgk")||""];if(!b||(d&&!b.ck))return;e++;if(d&&c.endless&&!c.endless.sees(a,u))return;if(a.closest&&a.closest(".ed-typing"))return;var f=o(b);if(f&&a.textContent!==f)a.textContent=f;});});return e;}
function h(a){clearTimeout(l);l=setTimeout(g,a);}
if(a.document&&a.addEventListener&&!a.__figPaint){a.__figPaint=1;a.addEventListener("hashchange",function(){f=Date.now();h(600);});a.document.addEventListener("click",function(){h(300);},true);a.document.addEventListener("change",function(){h(300);},true);}
a.PORTAL.figs={LIM:e,CLOCKS:i,PERS:k,clock:n,clean:s,text:p,key:d,live:x,of:z,entries:v,find:w,now:o,val:C,mark:y,paint:g};})();
