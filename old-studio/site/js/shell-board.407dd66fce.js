
(function(){"use strict";var b=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null};function f(i,h,a){if(!b(i))throw new Error("The bridge (".concat(a.from,"): the old shared name is not there."));var e=Object.keys(h);for(var c=0;c<e.length;c+=1){var name=e[c];if(!a.carried.includes(name)&&!a.dropped.includes(name)){throw new Error("The bridge (".concat(a.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var f=a.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0)});for(var d=0;d<f.length;d+=1)g(i,h,a,f[d]);}
function g(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var a=0;a<c.length;a+=1){var e=d[c[a]];if(!b(e)&&f.where.includes(name))return;if(!b(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,a+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function d(a){var d=/^\d{4}-\d{2}-\d{2}$/;function c(a){return typeof a==="number"&&isFinite(a)?a:0;}
function b(b,a){return c(b)*(100+a)/100;}
function g(g,i,h){var e=a.cols(h),f=a.row(i),d={cols:e.map(function(a){return{n:a[0],p:a[1],cards:[],now:0,after:0};}),now:0,after:0};(Array.isArray(g)?g:[]).forEach(function(i){if(!i)return;var j=a.col(f,i.k,e.length),g=d.cols[j],h=c(i.v);g.cards.push(i.k);g.now+=h;g.after+=b(h,g.p);d.now+=h;d.after+=b(h,g.p);});return d;}
function e(e,b){var c=a.row(e);if(typeof b==="string"&&d.test(b))c.at=b;return c;}
function h(c){var b=a.row(c);b.at="";return b;}
function f(f,h,g){var d=a.cols(g),e=a.row(h);return(Array.isArray(f)?f:[]).filter(Boolean).map(function(f){var g=a.col(e,f.k,d.length);return[String(f.n!=null?f.n:f.k),d[g][0],c(f.v),b(f.v,d[g][1])];});}
return{figs:g,decide:e,undecide:h,decision:f};}
var a=function(a){return typeof a==="number"&&isFinite(a)?a:0};var c={en:{now:"Now",aft:"after the board",on:"Decided on",not:"Not decided"},fr:{now:"Maintenant",aft:"apr\xE8s le tableau",on:"D\xE9cid\xE9 le",not:"Pas d\xE9cid\xE9"},es:{now:"Ahora",aft:"tras el tablero",on:"Decidido el",not:"Sin decidir"}};function e(b,d){d=d||{};var e=c[d.lang]||c.en,g=typeof d.fmt==="function"?d.fmt:function(a){return String(Math.round(a))},f=a(b&&b.after)-a(b&&b.now);return e.now+" "+g(a(b&&b.now))+" \xB7 "+e.aft+" "+g(a(b&&b.after))+", "+(f>0?"+":f<0?"\u2212":"")+g(Math.abs(f))+" \xB7 "+(d.at?e.on+" "+d.at:e.not);}
var h={cutBoardFootWordsThree:{boardRules:d,boardSays:e}};f(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},h,{"from":"apps/bridge/src/carried/board-foot-words-three.ts","carried":["cutBoardFootWordsThree"],"dropped":[],"where":[]});})();
(function(){"use strict";var b=typeof window!=="undefined"?window:globalThis;b.PORTAL=b.PORTAL||{};var a=[["Keep",0],["Grow",10],["Cut",-100]],m=/^\d{4}-\d{2}-\d{2}$/;function c(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function e(a,b){return typeof a==="string"||typeof a==="number"?String(a).replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function l(a){a=Math.round(+a);return isFinite(a)?Math.max(-100,Math.min(200,a)):null;}
function h(a){return JSON.parse(JSON.stringify(a));}
function j(b){if(b===true||b===1||(c(b)&&!Array.isArray(b.c)))return{c:h(a)};if(!c(b))return null;var d=[],f={};b.c.slice(0,20).forEach(function(c){if(!Array.isArray(c)||d.length>=5)return;var a=e(c[0],24),b=l(c[1]);if(!a||b===null||f[a.toLowerCase()])return;f[a.toLowerCase()]=1;d.push([a,b]);});return d.length>=2?{c:d}:{c:h(a)};}
function g(c){var b=j(c);return b?b.c:h(a);}
function n(a){return g(a).map(function(a){return a[0];}).join(", ");}
function q(a){return g(a).map(function(a){return String(a[1]);}).join(", ");}
function p(h,i,j){var f=g(j),b=h==null?f.map(function(a){return a[0];}):String(h).split(",").map(function(a){return e(a,24);}).filter(Boolean);var a=i==null?f.map(function(a){return a[1];}):String(i).split(",").map(function(a){return a.trim();}).filter(function(a){return a!=="";});if(b.length<2||b.length>5)return{why:"A board has 2 to 5 columns, their names parted by commas."};if(a.some(function(a){return!/^[+-]?\d+(\.\d+)?%?$/.test(a);}))return{why:"Each column's rule is a per cent, such as 0, 10 or -100."};a=a.map(function(a){return l(parseFloat(a));});var c=b.map(function(c,b){return[c,a[b]!=null?a[b]:0];});var d=c.map(function(a){return a[0].toLowerCase();});if(d.some(function(b,a){return d.indexOf(b)!==a;}))return{why:"Each column needs a name of its own."};return{bd:{c:c}};}
function d(a){var b={p:{},at:""};if(!c(a))return b;var d=0;if(c(a.p))Object.keys(a.p).forEach(function(g){var f=e(g,120),c=Math.round(+a.p[g]);if(!f||!(c>=1&&c<=4)||d>=200)return;b.p[f]=c;d++;});if(typeof a.at==="string"&&m.test(a.at))b.at=a.at;return b;}
function s(e){var a={},b=0;if(!c(e))return a;Object.keys(e).forEach(function(c){if(b>=200||typeof c!=="string"||c.length>120||!/^[^|]{1,60}\|[\w-]{1,40}$/.test(c))return;var f=d(e[c]);if(!Object.keys(f.p).length&&!f.at)return;a[c]=f;b++;});return a;}
function i(g,c,f){var b=d(g).p[e(c,120)]||0;return b<(f||a.length)?b:0;}
function k(i,h,c,g){var b=d(i),f=e(h,120);if(!f)return b;g=g||a.length;c=Math.round(+c);if(!(c>=0&&c<g))return b;if(c)b.p[f]=c;else delete b.p[f];b.at="";return b;}
function o(e,d,b,f){b=b||a.length;var c=i(e,d,b);return k(e,d,((c+(f===-1?-1:1))%b+b)%b,b);}
var f=b.PORTAL.cutBoardFootWordsThree.boardRules({cols:g,row:d,col:i});function r(a,c){return b.PORTAL.cutBoardFootWordsThree.boardSays.apply(this,arguments);}
b.PORTAL.board={COLS:h(a),clean:j,parse:p,names:n,rules:q,row:d,table:s,move:k,next:o,col:i,figs:f.figs,decide:f.decide,undecide:f.undecide,decision:f.decision,says:r};})();
