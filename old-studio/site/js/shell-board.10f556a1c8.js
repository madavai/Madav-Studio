
(function(){"use strict";var b=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null};function g(i,g,a){if(!b(i))throw new Error("The bridge (".concat(a.from,"): the old shared name is not there."));var e=Object.keys(g);for(var c=0;c<e.length;c+=1){var name=e[c];if(!a.carried.includes(name)&&!a.dropped.includes(name)){throw new Error("The bridge (".concat(a.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var f=a.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0)});for(var d=0;d<f.length;d+=1)h(i,g,a,f[d]);}
function h(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var a=0;a<c.length;a+=1){var e=d[c[a]];if(!b(e)&&f.where.includes(name))return;if(!b(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,a+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function e(a){var d=/^\d{4}-\d{2}-\d{2}$/;function c(a){return typeof a==="number"&&isFinite(a)?a:0;}
function b(b,a){return c(b)*(100+a)/100;}
function g(g,i,h){var e=a.cols(h),f=a.row(i),d={cols:e.map(function(a){return{n:a[0],p:a[1],cards:[],now:0,after:0};}),now:0,after:0};(Array.isArray(g)?g:[]).forEach(function(i){if(!i)return;var j=a.col(f,i.k,e.length),g=d.cols[j],h=c(i.v);g.cards.push(i.k);g.now+=h;g.after+=b(h,g.p);d.now+=h;d.after+=b(h,g.p);});return d;}
function e(e,b){var c=a.row(e);if(typeof b==="string"&&d.test(b))c.at=b;return c;}
function h(c){var b=a.row(c);b.at="";return b;}
function f(f,h,g){var d=a.cols(g),e=a.row(h);return(Array.isArray(f)?f:[]).filter(Boolean).map(function(f){var g=a.col(e,f.k,d.length);return[String(f.n!=null?f.n:f.k),d[g][0],c(f.v),b(f.v,d[g][1])];});}
return{figs:g,decide:e,undecide:h,decision:f};}
function d(){var a=[["Keep",0],["Grow",10],["Cut",-100]],k=/^\d{4}-\d{2}-\d{2}$/;function b(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function c(a,b){return typeof a==="string"||typeof a==="number"?String(a).replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function j(a){a=Math.round(+a);return isFinite(a)?Math.max(-100,Math.min(200,a)):null;}
function e(a){return JSON.parse(JSON.stringify(a));}
function g(d){if(d===true||d===1||b(d)&&!Array.isArray(d.c))return{c:e(a)};if(!b(d))return null;var f=[],g={};d.c.slice(0,20).forEach(function(d){if(!Array.isArray(d)||f.length>=5)return;var a=c(d[0],24),b=j(d[1]);if(!a||b===null||g[a.toLowerCase()])return;g[a.toLowerCase()]=1;f.push([a,b]);});return f.length>=2?{c:f}:{c:e(a)};}
function d(c){var b=g(c);return b?b.c:e(a);}
function l(a){return d(a).map(function(a){return a[0];}).join(", ");}
function o(a){return d(a).map(function(a){return String(a[1]);}).join(", ");}
function n(h,i,k){var g=d(k),b=h==null?g.map(function(a){return a[0];}):String(h).split(",").map(function(a){return c(a,24);}).filter(Boolean);var a=i==null?g.map(function(a){return a[1];}):String(i).split(",").map(function(a){return a.trim();}).filter(function(a){return a!=="";});if(b.length<2||b.length>5)return{why:"A board has 2 to 5 columns, their names parted by commas."};if(a.some(function(a){return!/^[+-]?\d+(\.\d+)?%?$/.test(a);}))return{why:"Each column's rule is a per cent, such as 0, 10 or -100."};a=a.map(function(a){return j(parseFloat(a));});var e=b.map(function(c,b){return[c,a[b]!=null?a[b]:0];});var f=e.map(function(a){return a[0].toLowerCase();});if(f.some(function(b,a){return f.indexOf(b)!==a;}))return{why:"Each column needs a name of its own."};return{bd:{c:e}};}
function f(a){var d={p:{},at:""};if(!b(a))return d;var e=0;if(b(a.p))Object.keys(a.p).forEach(function(g){var f=c(g,120),b=Math.round(+a.p[g]);if(!f||!(b>=1&&b<=4)||e>=200)return;d.p[f]=b;e++;});if(typeof a.at==="string"&&k.test(a.at))d.at=a.at;return d;}
function p(d){var a={},c=0;if(!b(d))return a;Object.keys(d).forEach(function(b){if(c>=200||typeof b!=="string"||b.length>120||!/^[^|]{1,60}\|[\w-]{1,40}$/.test(b))return;var e=f(d[b]);if(!Object.keys(e.p).length&&!e.at)return;a[b]=e;c++;});return a;}
function h(g,d,e){var b=f(g).p[c(d,120)]||0;return b<(e||a.length)?b:0;}
function i(i,h,d,g){var b=f(i),e=c(h,120);if(!e)return b;g=g||a.length;d=Math.round(+d);if(!(d>=0&&d<g))return b;if(d)b.p[e]=d;else delete b.p[e];b.at="";return b;}
function m(e,d,b,f){b=b||a.length;var c=h(e,d,b);return i(e,d,((c+(f===-1?-1:1))%b+b)%b,b);}
return{COLS:e(a),clean:g,cols:d,names:l,rules:o,parse:n,row:f,table:p,col:h,move:i,next:m};}
var a=function(a){return typeof a==="number"&&isFinite(a)?a:0};var c={en:{now:"Now",aft:"after the board",on:"Decided on",not:"Not decided"},fr:{now:"Maintenant",aft:"apr\xE8s le tableau",on:"D\xE9cid\xE9 le",not:"Pas d\xE9cid\xE9"},es:{now:"Ahora",aft:"tras el tablero",on:"Decidido el",not:"Sin decidir"}};function f(b,d){d=d||{};var e=c[d.lang]||c.en,g=typeof d.fmt==="function"?d.fmt:function(a){return String(Math.round(a))},f=a(b&&b.after)-a(b&&b.now);return e.now+" "+g(a(b&&b.now))+" \xB7 "+e.aft+" "+g(a(b&&b.after))+", "+(f>0?"+":f<0?"\u2212":"")+g(Math.abs(f))+" \xB7 "+(d.at?e.on+" "+d.at:e.not);}
var i={cutBoardFootWordsThree:{boardCards:d,boardRules:e,boardSays:f}};g(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},i,{"from":"apps/bridge/src/carried/board-foot-words-three.ts","carried":["cutBoardFootWordsThree"],"dropped":[],"where":[]});})();
(function(){"use strict";var b=typeof window!=="undefined"?window:globalThis;b.PORTAL=b.PORTAL||{};var a=b.PORTAL.cutBoardFootWordsThree.boardCards();var c=b.PORTAL.cutBoardFootWordsThree.boardRules({cols:a.cols,row:a.row,col:a.col});function d(a,c){return b.PORTAL.cutBoardFootWordsThree.boardSays.apply(this,arguments);}
b.PORTAL.board={COLS:a.COLS,clean:a.clean,parse:a.parse,names:a.names,rules:a.rules,row:a.row,table:a.table,move:a.move,next:a.next,col:a.col,figs:c.figs,decide:c.decide,undecide:c.undecide,decision:c.decision,says:d};})();
