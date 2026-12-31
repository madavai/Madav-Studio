
(function(){"use strict";var a=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null;};function e(i,h,b){if(!a(i))throw new Error("The bridge (".concat(b.from,"): the old shared name is not there."));var e=Object.keys(h);for(var c=0;c<e.length;c+=1){var name=e[c];if(!b.carried.includes(name)&&!b.dropped.includes(name)){throw new Error("The bridge (".concat(b.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var f=b.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0);});for(var d=0;d<f.length;d+=1)g(i,h,b,f[d]);}
function g(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var b=0;b<c.length;b+=1){var e=d[c[b]];if(!a(e)&&f.where.includes(name))return;if(!a(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,b+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function c(a){var b=a.reduce(function(a,b){return a+b;},0)/Math.max(1,a.length),c=Math.sqrt(a.reduce(function(c,a){return c+(a-b)*(a-b);},0)/Math.max(1,a.length));return a.map(function(a){return c?(a-b)/c:0;});}
function d(a){if(!a||a.list.length<3)return-1;var e=c(a.list.map(function(a){return a.x;})),f=c(a.list.map(function(a){return a.y;}));var d=-1,b=-1;a.list.forEach(function(g,a){var c=e[a]*e[a]+f[a]*f[a];if(c>b+1e-9){b=c;d=a;}});return b>0?d:-1;}
function b(c){var b=c.slice().sort(function(a,b){return a-b;}),a=b.length;return a?a%2?b[(a-1)/2]:(b[a/2-1]+b[a/2])/2:0;}
function i(a){return{x:b(a.list.map(function(a){return a.x;})),y:b(a.list.map(function(a){return a.y;}))};}
function f(b,a,g){b+=Math.floor((a-1)/12);a=((a-1)%12+12)%12+1;if(a<=2)b--;var d=Math.floor(b/400),c=b-d*400,f=(a+9)%12,e=Math.floor((153*f+2)/5)+g-1;return d*146097+c*365+Math.floor(c/4)-Math.floor(c/100)+e;}
var h={cutBlocksForecastOutlier:{apart:d,civil:f,quads:i}};e(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},h,{"from":"apps/bridge/src/carried/blocks-forecast-outlier.ts","carried":["cutBlocksForecastOutlier"],"dropped":[],"where":[]});})();
