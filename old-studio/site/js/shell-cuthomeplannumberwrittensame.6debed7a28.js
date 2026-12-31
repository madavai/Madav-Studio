
(function(){"use strict";var a=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null;};function e(h,g,c){if(!a(h))throw new Error("The bridge (".concat(c.from,"): the old shared name is not there."));var d=Object.keys(g);for(var b=0;b<d.length;b+=1){var name=d[b];if(!c.carried.includes(name)&&!c.dropped.includes(name)){throw new Error("The bridge (".concat(c.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var e=c.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0);});for(var b=0;b<e.length;b+=1)f(h,g,c,e[b]);}
function f(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var b=0;b<c.length;b+=1){var e=d[c[b]];if(!a(e)&&f.where.includes(name))return;if(!a(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,b+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function b(b){var a=Math.max(0,Math.min(1,+b||0));return 1-Math.pow(1-a,2);}
function c(a,c){if(!a)return"";var b=(+c||0).toFixed(a.dec);if(a.sep)b=b.replace(/\B(?=(\d{3})+(?!\d))/g,",");return a.pre+b+a.post;}
function d(a,d){if(!a)return"";if(+d>=1)return a.text;return c(a,a.end*b(d));}
var g={cutHomeplanNumberWrittenSame:{at:d,ease:b,write:c}};e(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},g,{"from":"apps/bridge/src/carried/homeplan-number-written-same.ts","carried":["cutHomeplanNumberWrittenSame"],"dropped":[],"where":[]});})();
