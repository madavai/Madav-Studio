
(function(){"use strict";var a=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null};function d(i,h,b){if(!a(i))throw new Error("The bridge (".concat(b.from,"): the old shared name is not there."));var f=Object.keys(h);for(var c=0;c<f.length;c+=1){var name=f[c];if(!b.carried.includes(name)&&!b.dropped.includes(name)){throw new Error("The bridge (".concat(b.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var g=b.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0)});for(var d=0;d<g.length;d+=1)e(i,h,b,g[d]);}
function e(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var b=0;b<c.length;b+=1){var e=d[c[b]];if(!a(e)&&f.where.includes(name))return;if(!a(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,b+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function c(b){var a=+b;return isFinite(a)&&a>0?a:0;}
function b(g){var d=(Array.isArray(g)?g:[]).map(c),b=d.reduce(function(a,b){return a+b;},0),a=[],f=0;if(!(b>0))return{total:0,parts:[]};var e=-1;d.forEach(function(b,a){if(b>0)e=a;});d.forEach(function(c,d){if(!(c>0))return;f+=c;a.push({i:d,v:c,top:d===e?100:Math.round(f/b*1e4)/100});});a.forEach(function(c,b){c.z=a.length-b;});return{total:b,parts:a};}
function i(e){var d=Array.isArray(e)?e:[],c=b(d),a=b(d.map(function(a){return-a;}));return{up:c,down:a,hi:c.total,lo:a.total?-a.total:0};}
function j(b){var a=0;return(Array.isArray(b)?b:[]).map(function(b){a+=c(b);return a;});}
function g(c){var b=[];for(var a=Math.max(0,Math.floor(+c||0))-1;a>=0;a--)b.push(a);return b;}
var h={parts:b,signed:i,tops:j,order:g};var f={stack:h};d(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},f,{"from":"apps/bridge/src/carried/stack.ts","carried":["stack"],"dropped":[],"where":[]});})();
