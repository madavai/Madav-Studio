
(function(){"use strict";var i=typeof window!=="undefined"?window:globalThis;i.PORTAL=i.PORTAL||{};var b=[["Keep",0],["Grow",10],["Cut",-100]],k=/^\d{4}-\d{2}-\d{2}$/;function e(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function f(a,b){return typeof a==="string"||typeof a==="number"?String(a).replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function o(a){a=Math.round(+a);return isFinite(a)?Math.max(-100,Math.min(200,a)):null;}
function h(a){return JSON.parse(JSON.stringify(a));}
function m(a){if(a===true||a===1||(e(a)&&!Array.isArray(a.c)))return{c:h(b)};if(!e(a))return null;var c=[],d={};a.c.slice(0,20).forEach(function(e){if(!Array.isArray(e)||c.length>=5)return;var a=f(e[0],24),b=o(e[1]);if(!a||b===null||d[a.toLowerCase()])return;d[a.toLowerCase()]=1;c.push([a,b]);});return c.length>=2?{c:c}:{c:h(b)};}
function d(c){var a=m(c);return a?a.c:h(b);}
function s(a){return d(a).map(function(a){return a[0];}).join(", ");}
function v(a){return d(a).map(function(a){return String(a[1]);}).join(", ");}
function u(h,i,j){var g=d(j),b=h==null?g.map(function(a){return a[0];}):String(h).split(",").map(function(a){return f(a,24);}).filter(Boolean);var a=i==null?g.map(function(a){return a[1];}):String(i).split(",").map(function(a){return a.trim();}).filter(function(a){return a!=="";});if(b.length<2||b.length>5)return{why:"A board has 2 to 5 columns, their names parted by commas."};if(a.some(function(a){return!/^[+-]?\d+(\.\d+)?%?$/.test(a);}))return{why:"Each column's rule is a per cent, such as 0, 10 or -100."};a=a.map(function(a){return o(parseFloat(a));});var c=b.map(function(c,b){return[c,a[b]!=null?a[b]:0];});var e=c.map(function(a){return a[0].toLowerCase();});if(e.some(function(b,a){return e.indexOf(b)!==a;}))return{why:"Each column needs a name of its own."};return{bd:{c:c}};}
function a(a){var b={p:{},at:""};if(!e(a))return b;var c=0;if(e(a.p))Object.keys(a.p).forEach(function(g){var e=f(g,120),d=Math.round(+a.p[g]);if(!e||!(d>=1&&d<=4)||c>=200)return;b.p[e]=d;c++;});if(typeof a.at==="string"&&k.test(a.at))b.at=a.at;return b;}
function x(d){var b={},c=0;if(!e(d))return b;Object.keys(d).forEach(function(e){if(c>=200||typeof e!=="string"||e.length>120||!/^[^|]{1,60}\|[\w-]{1,40}$/.test(e))return;var f=a(d[e]);if(!Object.keys(f.p).length&&!f.at)return;b[e]=f;c++;});return b;}
function g(g,d,e){var c=a(g).p[f(d,120)]||0;return c<(e||b.length)?c:0;}
function n(i,h,d,g){var c=a(i),e=f(h,120);if(!e)return c;g=g||b.length;d=Math.round(+d);if(!(d>=0&&d<g))return c;if(d)c.p[e]=d;else delete c.p[e];c.at="";return c;}
function t(e,d,a,f){a=a||b.length;var c=g(e,d,a);return n(e,d,((c+(f===-1?-1:1))%a+a)%a,a);}
function c(a){return typeof a==="number"&&isFinite(a)?a:0;}
function j(b,a){return c(b)*(100+a)/100;}
function r(h,k,i){var e=d(i),f=a(k),b={cols:e.map(function(a){return{n:a[0],p:a[1],cards:[],now:0,after:0};}),now:0,after:0};(Array.isArray(h)?h:[]).forEach(function(h){if(!h)return;var i=g(f,h.k,e.length),a=b.cols[i],d=c(h.v);a.cards.push(h.k);a.now+=d;a.after+=j(d,a.p);b.now+=d;b.after+=j(d,a.p);});return b;}
function p(d,b){var c=a(d);if(typeof b==="string"&&k.test(b))c.at=b;return c;}
function y(c){var b=a(c);b.at="";return b;}
function q(f,i,h){var b=d(h),e=a(i);return(Array.isArray(f)?f:[]).filter(Boolean).map(function(a){var d=g(e,a.k,b.length);return[String(a.n!=null?a.n:a.k),b[d][0],c(a.v),j(a.v,b[d][1])];});}
var l={en:{now:"Now",aft:"after the board",on:"Decided on",not:"Not decided"},fr:{now:"Maintenant",aft:"après le tableau",on:"Décidé le",not:"Pas décidé"},es:{now:"Ahora",aft:"tras el tablero",on:"Decidido el",not:"Sin decidir"}};function w(a,b){b=b||{};var d=l[b.lang]||l.en,f=typeof b.fmt==="function"?b.fmt:function(a){return String(Math.round(a));},e=c(a&&a.after)-c(a&&a.now);return d.now+" "+f(c(a&&a.now))+" \u00b7 "+d.aft+" "+f(c(a&&a.after))+", "+(e>0?"+":e<0?"\u2212":"")+f(Math.abs(e))+" \u00b7 "+(b.at?d.on+" "+b.at:d.not);}
i.PORTAL.board={COLS:h(b),clean:m,parse:u,names:s,rules:v,row:a,table:x,move:n,next:t,col:g,figs:r,decide:p,undecide:y,decision:q,says:w};})();
