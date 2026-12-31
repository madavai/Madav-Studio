
(function(){"use strict";var b=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null;};function f(i,h,a){if(!b(i))throw new Error("The bridge (".concat(a.from,"): the old shared name is not there."));var e=Object.keys(h);for(var c=0;c<e.length;c+=1){var name=e[c];if(!a.carried.includes(name)&&!a.dropped.includes(name)){throw new Error("The bridge (".concat(a.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var f=a.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0);});for(var d=0;d<f.length;d+=1)g(i,h,a,f[d]);}
function g(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var a=0;a<c.length;a+=1){var e=d[c[a]];if(!b(e)&&f.where.includes(name))return;if(!b(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,a+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
var a={in:[1,2,0.1,0.1,0.5,1,0.5,0.1],cm:[2.54,2,0.1,0.2,1,1,0.5,0.1],pt:[72,1,1,6,36,72,36,6]};var c=function(a){return Math.round(a*100)/100;};var e=Object.keys(a);function d(name){var c=Object.prototype.hasOwnProperty.call(a,name)?name:"in",b=a[c];return{name:c,k:b[0],dec:b[1],step:b[2],snap:b[3],grid:b[4],fig:b[5],mid:b[6],tick:b[7]};}
function h(j,name,f){var a=d(name),b=typeof j==="number"?j:NaN;if(!isFinite(b))return NaN;var i=c(b);if(typeof f==="number"&&isFinite(f)&&c(f/a.k)===i)return f;for(var e=0;e<=a.dec;e++){var g=Math.pow(10,e),h=Math.round(b*a.k*g)/g;if(c(h/a.k)===i)return h;}
return Math.round(b*a.k*Math.pow(10,a.dec))/Math.pow(10,a.dec);}
function j(c,name){var b=d(name),a=typeof c==="number"?c:NaN;return isFinite(a)?a/b.k:NaN;}
var i={"canvas.UNITS":e,"canvas.unit":d,"canvas.inUnit":h,"canvas.ofUnit":j};f(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},i,{"from":"apps/bridge/src/carried/canvas-guides-units.ts","carried":["canvas.UNITS","canvas.unit","canvas.inUnit","canvas.ofUnit"],"dropped":[],"where":[]});})();
