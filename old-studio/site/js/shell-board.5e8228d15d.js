
(function(){"use strict";var b=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null;};function e(h,g,c){if(!b(h))throw new Error("The bridge (".concat(c.from,"): the old shared name is not there."));var d=Object.keys(g);for(var a=0;a<d.length;a+=1){var name=d[a];if(!c.carried.includes(name)&&!c.dropped.includes(name)){throw new Error("The bridge (".concat(c.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var e=c.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0);});for(var a=0;a<e.length;a+=1)f(h,g,c,e[a]);}
function f(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var a=0;a<c.length;a+=1){var e=d[c[a]];if(!b(e)&&f.where.includes(name))return;if(!b(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,a+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
var a=function(a){return typeof a==="number"&&isFinite(a)?a:0;};var c={en:{now:"Now",aft:"after the board",on:"Decided on",not:"Not decided"},fr:{now:"Maintenant",aft:"apr\xE8s le tableau",on:"D\xE9cid\xE9 le",not:"Pas d\xE9cid\xE9"},es:{now:"Ahora",aft:"tras el tablero",on:"Decidido el",not:"Sin decidir"}};function d(b,d){d=d||{};var e=c[d.lang]||c.en,g=typeof d.fmt==="function"?d.fmt:function(a){return String(Math.round(a));},f=a(b&&b.after)-a(b&&b.now);return e.now+" "+g(a(b&&b.now))+" \xB7 "+e.aft+" "+g(a(b&&b.after))+", "+(f>0?"+":f<0?"\u2212":"")+g(Math.abs(f))+" \xB7 "+(d.at?e.on+" "+d.at:e.not);}
var g={cutBoardFootWordsThree:{boardSays:d}};e(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},g,{"from":"apps/bridge/src/carried/board-foot-words-three.ts","carried":["cutBoardFootWordsThree"],"dropped":[],"where":[]});})();
(function(){"use strict";var f=typeof window!=="undefined"?window:globalThis;f.PORTAL=f.PORTAL||{};var b=[["Keep",0],["Grow",10],["Cut",-100]],k=/^\d{4}-\d{2}-\d{2}$/;function d(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function e(a,b){return typeof a==="string"||typeof a==="number"?String(a).replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function n(a){a=Math.round(+a);return isFinite(a)?Math.max(-100,Math.min(200,a)):null;}
function h(a){return JSON.parse(JSON.stringify(a));}
function l(a){if(a===true||a===1||(d(a)&&!Array.isArray(a.c)))return{c:h(b)};if(!d(a))return null;var c=[],f={};a.c.slice(0,20).forEach(function(d){if(!Array.isArray(d)||c.length>=5)return;var a=e(d[0],24),b=n(d[1]);if(!a||b===null||f[a.toLowerCase()])return;f[a.toLowerCase()]=1;c.push([a,b]);});return c.length>=2?{c:c}:{c:h(b)};}
function c(c){var a=l(c);return a?a.c:h(b);}
function r(a){return c(a).map(function(a){return a[0];}).join(", ");}
function u(a){return c(a).map(function(a){return String(a[1]);}).join(", ");}
function t(h,i,j){var g=c(j),b=h==null?g.map(function(a){return a[0];}):String(h).split(",").map(function(a){return e(a,24);}).filter(Boolean);var a=i==null?g.map(function(a){return a[1];}):String(i).split(",").map(function(a){return a.trim();}).filter(function(a){return a!=="";});if(b.length<2||b.length>5)return{why:"A board has 2 to 5 columns, their names parted by commas."};if(a.some(function(a){return!/^[+-]?\d+(\.\d+)?%?$/.test(a);}))return{why:"Each column's rule is a per cent, such as 0, 10 or -100."};a=a.map(function(a){return n(parseFloat(a));});var d=b.map(function(c,b){return[c,a[b]!=null?a[b]:0];});var f=d.map(function(a){return a[0].toLowerCase();});if(f.some(function(b,a){return f.indexOf(b)!==a;}))return{why:"Each column needs a name of its own."};return{bd:{c:d}};}
function a(a){var b={p:{},at:""};if(!d(a))return b;var c=0;if(d(a.p))Object.keys(a.p).forEach(function(g){var f=e(g,120),d=Math.round(+a.p[g]);if(!f||!(d>=1&&d<=4)||c>=200)return;b.p[f]=d;c++;});if(typeof a.at==="string"&&k.test(a.at))b.at=a.at;return b;}
function w(e){var b={},c=0;if(!d(e))return b;Object.keys(e).forEach(function(d){if(c>=200||typeof d!=="string"||d.length>120||!/^[^|]{1,60}\|[\w-]{1,40}$/.test(d))return;var f=a(e[d]);if(!Object.keys(f.p).length&&!f.at)return;b[d]=f;c++;});return b;}
function g(g,d,f){var c=a(g).p[e(d,120)]||0;return c<(f||b.length)?c:0;}
function m(i,h,d,g){var c=a(i),f=e(h,120);if(!f)return c;g=g||b.length;d=Math.round(+d);if(!(d>=0&&d<g))return c;if(d)c.p[f]=d;else delete c.p[f];c.at="";return c;}
function s(e,d,a,f){a=a||b.length;var c=g(e,d,a);return m(e,d,((c+(f===-1?-1:1))%a+a)%a,a);}
function j(a){return typeof a==="number"&&isFinite(a)?a:0;}
function i(b,a){return j(b)*(100+a)/100;}
function q(f,k,h){var d=c(h),e=a(k),b={cols:d.map(function(a){return{n:a[0],p:a[1],cards:[],now:0,after:0};}),now:0,after:0};(Array.isArray(f)?f:[]).forEach(function(f){if(!f)return;var h=g(e,f.k,d.length),a=b.cols[h],c=j(f.v);a.cards.push(f.k);a.now+=c;a.after+=i(c,a.p);b.now+=c;b.after+=i(c,a.p);});return b;}
function o(d,b){var c=a(d);if(typeof b==="string"&&k.test(b))c.at=b;return c;}
function x(c){var b=a(c);b.at="";return b;}
function p(e,h,f){var b=c(f),d=a(h);return(Array.isArray(e)?e:[]).filter(Boolean).map(function(a){var c=g(d,a.k,b.length);return[String(a.n!=null?a.n:a.k),b[c][0],j(a.v),i(a.v,b[c][1])];});}
function v(a,b){return f.PORTAL.cutBoardFootWordsThree.boardSays.apply(this,arguments);}
f.PORTAL.board={COLS:h(b),clean:l,parse:t,names:r,rules:u,row:a,table:w,move:m,next:s,col:g,figs:q,decide:o,undecide:x,decision:p,says:v};})();
