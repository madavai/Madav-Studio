
(function(){"use strict";var a=typeof window!=="undefined"?window:globalThis;a.PORTAL=a.PORTAL||{};var u=/^[\w-]{1,60}$/,m=/^f[a-z0-9]{3,10}$/,f={kpi:20000,t:40,list:400};var i=["open","left","date","time","rate"],j={s:1,m:60,h:3600,d:86400},l=/^(\d{4})-(\d{2})-(\d{2})$/;var n={en:["January","February","March","April","May","June","July","August","September","October","November","December"],fr:["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"],es:["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"]};function b(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function E(d){try{var a=JSON.stringify(d);if(!a||a.length>f.kpi)return null;var c=JSON.parse(a);return b(c)?c:null;}catch(a){return null;}}
function w(a){var c={ck:a.ck};if(typeof a.i==="string"&&m.test(a.i))c.i=a.i;if(a.ck==="left"){var b=l.exec(String(a.to||""));if(!b||+b[2]<1||+b[2]>12||+b[3]<1||+b[3]>31)return null;c.to=a.to;}
if(a.ck==="rate"){var d=typeof a.r==="number"&&isFinite(a.r)?Math.max(0,Math.min(1e9,a.r)):1;c.r=Math.round(d*1000)/1000;c.per=j[a.per]?a.per:"s";}
return c;}
function v(a){if(b(a)&&i.indexOf(a.ck)>=0)return w(a);if(!b(a)||typeof a.from!=="string"||!u.test(a.from))return null;var d=E(a.kpi);if(!d)return null;var c={from:a.from,kpi:d};if(typeof a.i==="string"&&m.test(a.i))c.i=a.i;if(a.whl)c.whl=1;return c;}
function t(c){var a=c&&b(c.all)?c.all.s:null;if(typeof a!=="string")return null;a=a.replace(/[\u0000-\u001f]/g," ").trim().slice(0,f.t);return a||null;}
function d(a){return a.i?"i:"+a.i:a.ck?"c:"+JSON.stringify(a):"d:"+a.from+JSON.stringify(a.kpi);}
function r(d,c,f){d-=c<=2?1:0;var b=Math.floor(d/400),a=d-b*400,e=Math.floor((153*(c+(c>2?-3:9))+2)/5)+f-1;return b*146097+a*365+Math.floor(a/4)-Math.floor(a/100)+e;}
function e(a){return(a<10?"0":"")+a;}
function A(d,a){var b=String(d),c=a==="fr"?"\u202f":a==="es"?".":",";return b.replace(/\B(?=(\d{3})+(?!\d))/g,c);}
function q(c,a,s){if(!b(c)||i.indexOf(c.ck)<0||!b(a))return"";var g=n[s]?s:"en",d=Math.max(0,Math.floor(((+a.ms||0)-(+a.open||0))/1000));if(c.ck==="open"){var k=Math.floor(d/3600),m=Math.floor((d%3600)/60),p=d%60;return k?k+":"+e(m)+":"+e(p):m+":"+e(p);}
if(c.ck==="time")return e(+a.h||0)+":"+e(+a.mi||0);if(c.ck==="date"){var o=n[g][Math.max(1,Math.min(12,+a.mo||1))-1],h=+a.d||1,q=+a.y||2000;return g==="es"?h+" de "+o+" de "+q:h+" "+o+" "+q;}
if(c.ck==="left"){var f=l.exec(String(c.to||""));if(!f)return"";return String(Math.max(0,r(+f[1],+f[2],+f[3])-r(+a.y||2000,+a.mo||1,+a.d||1)));}
var t=j[c.per]||1,u=typeof c.r==="number"?c.r:1;return A(Math.floor(u*d/t),g);}
function B(a,c){if(!Array.isArray(a))return a;return a.map(function(a){if(!b(a)||!Array.isArray(a.runs)||!a.runs.some(function(a){return a&&b(a.fg);}))return a;var g={},f=[];a.runs.forEach(function(e,l){if(!e||!b(e.fg)){f.push(e);return;}
var h=d(e.fg),i=l>0?a.runs[l-1]:null;if(g[h]&&i&&b(i.fg)&&d(i.fg)===h)return;if(g[h]&&e.fg.i)return;g[h]=1;var k=typeof c==="function"?c(e.fg):null,j={};Object.keys(e).forEach(function(a){j[a]=e[a];});if(typeof k==="string"&&k)j.t=k;f.push(j);});var e={};Object.keys(a).forEach(function(b){e[b]=a[b];});e.runs=f;e.t=f.map(function(a){return a.t||"";}).join("");return e;});}
function D(e){var a=[],c={};(Array.isArray(e)?e:[]).forEach(function(e){(e&&Array.isArray(e.runs)?e.runs:[]).forEach(function(e){if(!e||!b(e.fg))return;var f=d(e.fg);if(c[f])return;c[f]=1;a.push({fg:e.fg,t:e.t||""});});});return a;}
function y(e,h,b){var c=(Array.isArray(e)?e:[]).filter(function(a){return Array.isArray(a)&&typeof a[0]==="string";});var d=c.filter(function(a){return a[0]===b;}),g=c.filter(function(a){return a[0]!==b;}),a=[];d.concat(g).forEach(function(c){var d=[];try{d=h(c[0])||[];}catch(a){d=[];}
d.forEach(function(d){if(a.length>=f.list||!d||!d.spec||!d.name)return;a.push({from:c[0],page:String(c[1]||c[0]),own:!!c[2],here:c[0]===b,name:String(d.name),spec:d.spec});});});return a;}
function z(c,d,e){var a=function(a){try{return(e(a)||[]).map(function(a){return a.s;});}catch(a){return[];}};var b=a(d);if(!b.length)return c.slice();return c.filter(function(d){var c=a(d.name+" "+d.page);return b.every(function(a){return c.some(function(b){return b.indexOf(a)===0;});});});}
var g=0;function H(){var a=new Date();if(!g)g=a.getTime();return{ms:a.getTime(),open:g,y:a.getFullYear(),mo:a.getMonth()+1,d:a.getDate(),h:a.getHours(),mi:a.getMinutes()};}
function s(d){var c=a.PORTAL,e=null;if(b(d)&&d.ck){var g=c.shell&&c.shell.lang&&c.shell.lang.now?c.shell.lang.now():"en";return q(d,H(),g)||null;}
if(!b(d)||typeof c.farWake!=="function")return null;try{e=c.farWake(d.from);}catch(a){e=null;}
if(!e||typeof e.figs!=="function")return null;var f=function(){return e.figs({id:"fig",kpi:d.kpi},false);};try{return t(c.figs.under?c.figs.under(d.from,e,f,!!d.whl):f());}catch(a){return null;}}
function G(g){var f=a.PORTAL,e=null;if(!b(g)||typeof f.farWake!=="function")return null;try{e=f.farWake(g.from);}catch(a){e=null;}
if(!e||typeof e.figs!=="function")return null;var d=null;try{d=e.figs({id:"fig",kpi:g.kpi},false);}catch(a){d=null;}
var c=d&&b(d.all)?d.all:null;if(!c||typeof c.v!=="number"||!isFinite(c.v))return null;return{v:c.v,s:typeof c.s==="string"?c.s:""};}
var o=0,p={};function C(e,a){if(!e||!b(a))return;var c=d(a);p[c]=a;e.setAttribute("data-fgk",c);if(a.ck)F();}
var c=0;function F(){if(c||!a.setInterval)return;c=a.setInterval(function(){if(!h(true)){a.clearInterval(c);c=0;}},1000);}
function x(){if(c)h(true);}
function h(d){var b=a.document,c=a.PORTAL;if(!b||!b.querySelectorAll)return;var f=[b];Array.prototype.forEach.call(b.querySelectorAll("[data-view], #ed-slide, #ed-dash"),function(a){if(a.shadowRoot)f.push(a.shadowRoot);});var e=0;f.forEach(function(a){Array.prototype.forEach.call(a.querySelectorAll(d?'.cv-fg[data-fgk^="c:"], .cv-fg[data-fgk^="i:"]':".cv-fg"),function(a){var b=p[a.getAttribute("data-fgk")||""];if(!b||(d&&!b.ck))return;e++;if(d&&c.endless&&!c.endless.sees(a,x))return;if(a.closest&&a.closest(".ed-typing"))return;var f=s(b);if(f&&a.textContent!==f)a.textContent=f;});});return e;}
function k(a){clearTimeout(o);o=setTimeout(h,a);}
if(a.document&&a.addEventListener&&!a.__figPaint){a.__figPaint=1;a.addEventListener("hashchange",function(){g=Date.now();k(600);});a.document.addEventListener("click",function(){k(300);},true);a.document.addEventListener("change",function(){k(300);},true);}
a.PORTAL.figs={LIM:f,CLOCKS:i,PERS:j,clock:q,clean:v,text:t,key:d,live:B,of:D,entries:y,find:z,now:s,val:G,mark:C,paint:h};})();
