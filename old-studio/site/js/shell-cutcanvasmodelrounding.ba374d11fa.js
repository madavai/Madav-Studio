
(function(){"use strict";var a=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null;};function c(h,g,c){if(!a(h))throw new Error("The bridge (".concat(c.from,"): the old shared name is not there."));var e=Object.keys(g);for(var b=0;b<e.length;b+=1){var name=e[b];if(!c.carried.includes(name)&&!c.dropped.includes(name)){throw new Error("The bridge (".concat(c.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var f=c.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0);});for(var b=0;b<f.length;b+=1)d(h,g,c,f[b]);}
function d(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var b=0;b<c.length;b+=1){var e=d[c[b]];if(!a(e)&&f.where.includes(name))return;if(!a(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,b+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function b(j,a){if(!isFinite(j))return String(j);var p=j<0,h=Math.abs(j).toFixed(Math.min(100,a+60)),k=h.indexOf("."),i=h.slice(0,k),l=h.slice(k+1);var m=l.slice(0,a),g=l.slice(a);var d;if(g.charAt(0)>"5")d=true;else if(g.charAt(0)<"5")d=false;else if(/[1-9]/.test(g.slice(1)))d=true;else{var o=a?m.charAt(a-1):i.charAt(i.length-1);d=+o%2===1;}
var b=(i+m).split("").map(Number);if(d){var c=b.length-1;while(c>=0){if(b[c]===9){b[c]=0;c--;}else{b[c]++;break;}}
if(c<0)b.unshift(1);}
var e=b.join(""),q=e.slice(0,e.length-a).replace(/^0+(?=\d)/,"")||"0",n=a?e.slice(e.length-a):"";var f=q+(a?"."+n:"");return p&&/[1-9]/.test(f)?"-"+f:f;}
function f(c){var a=b(c,3).replace(/0+$/,"").replace(/\.$/,"");return a===""||a==="-0"?"0":a;}
function e(b){var a=parseInt(b,10);if(isNaN(a))throw new Error("not a number: "+b);return a;}
var g={cutCanvasModelRounding:{fixed:b,int:e,n:f}};c(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},g,{"from":"apps/bridge/src/carried/canvas-model-rounding.ts","carried":["cutCanvasModelRounding"],"dropped":[],"where":[]});})();
