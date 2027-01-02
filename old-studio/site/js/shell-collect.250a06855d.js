
(function(){"use strict";var a=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null};function c(i,h,b){if(!a(i))throw new Error("The bridge (".concat(b.from,"): the old shared name is not there."));var f=Object.keys(h);for(var c=0;c<f.length;c+=1){var name=f[c];if(!b.carried.includes(name)&&!b.dropped.includes(name)){throw new Error("The bridge (".concat(b.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var g=b.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0)});for(var e=0;e<g.length;e+=1)d(i,h,b,g[e]);}
function d(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var b=0;b<c.length;b+=1){var e=d[c[b]];if(!a(e)&&f.where.includes(name))return;if(!a(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,b+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function b(){var d=40;function m(a,b){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b);}
function f(a){return/^[a-z0-9][a-z0-9-]{0,60}$/.test(String(a||""));}
function b(a){if(!a||typeof a!=="object"||Array.isArray(a)||!f(a.from))return null;var b={from:String(a.from)};if(/^[\w-]{1,40}$/.test(String(a.std||"")))b.std=String(a.std);else if(a.kpi&&typeof a.kpi==="object"&&!Array.isArray(a.kpi)){var c="";try{c=JSON.stringify(a.kpi);}catch(a){return null;}
if(c.length>6e3)return null;b.kpi=JSON.parse(c);["id","tab","at","over","hide","shows","se","pk"].forEach(function(a){delete b.kpi[a];});}else return null;var d=m(a.name,80);if(d)b.name=d;if(f(a.at))b.at=String(a.at);return b;}
function c(a){return a.from+""+(a.std?"s"+a.std:"k"+JSON.stringify(a.kpi));}
function a(a){var g=a&&typeof a==="object"&&Array.isArray(a.list)?a.list:[],f={},e=[];g.forEach(function(h){var a=b(h);if(!a||e.length>=d)return;var g=c(a);if(f[g])return;f[g]=1;e.push(a);});return{list:e,keep:a&&a.keep?1:0};}
function e(f,g){var d=b(g);if(!d)return false;var e=c(d);return a(f).list.some(function(a){return c(a)===e;});}
function h(g,h){var c=a(g),f=b(h);if(!f||e(c,f))return{b:c,added:false,full:false};if(c.list.length>=d)return{b:c,added:false,full:true};c.list.push(f);return{b:c,added:true,full:false};}
function i(g,h){var d=a(g),e=b(h);if(!e)return d;var f=c(e);d.list=d.list.filter(function(a){return c(a)!==f;});return d;}
function j(c){var b=a(c);b.list=[];return b;}
function k(c,d){var b=a(c);b.keep=d?1:0;return b;}
function g(c){var b={};a(c).list.forEach(function(a){b[a.at||a.from]=1;});return Object.keys(b).length;}
function l(c){var d=a(c).list.length,b=g(c);return d+" from "+b+(b===1?" dashboard":" dashboards");}
function n(e,d){var a=b(e);if(!a)return null;var c={id:String(d||""),type:"far",from:a.from,size:"w6"};if(a.std){c.std=a.std;if(a.name)c.name=a.name;}else{c.kpi=a.kpi;if(a.kpi.size&&/^w(3|4|5|6|8|9|12)$/.test(String(a.kpi.size)))c.size=a.kpi.size;delete c.kpi.size;}
return c;}
return{MAX:d,one:b,sig:c,clean:a,has:e,add:h,drop:i,empty:j,keeping:k,pages:g,says:l,tile:n};}
var e={cutCollectPieceCleaned:{basketPieces:b}};c(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},e,{"from":"apps/bridge/src/carried/collect-piece-cleaned.ts","carried":["cutCollectPieceCleaned"],"dropped":[],"where":[]});})();
(function(){var c=(window.PORTAL=window.PORTAL||{});var a=c.cutCollectPieceCleaned.basketPieces(),d=a.clean;var b=c.cutKeepingAppAlone.basketKept({small:function(){return localStorage;},clean:d,one:a.one,sig:a.sig,told:function(){document.dispatchEvent(new CustomEvent("portal:basket"));}});c.collect={KEY:b.KEY,MAX:a.MAX,clean:d,count:b.count,holds:b.holds,has:a.has,add:a.add,drop:a.drop,empty:a.empty,keeping:a.keeping,pages:a.pages,says:a.says,tile:a.tile,read:b.read,keep:b.keep};})();
