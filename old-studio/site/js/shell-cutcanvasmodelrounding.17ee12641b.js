
(function(){"use strict";var a=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null};function c(i,h,b){if(!a(i))throw new Error("The bridge (".concat(b.from,"): the old shared name is not there."));var f=Object.keys(h);for(var c=0;c<f.length;c+=1){var name=f[c];if(!b.carried.includes(name)&&!b.dropped.includes(name)){throw new Error("The bridge (".concat(b.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var g=b.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0)});for(var d=0;d<g.length;d+=1)e(i,h,b,g[d]);}
function e(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var b=0;b<c.length;b+=1){var e=d[c[b]];if(!a(e)&&f.where.includes(name))return;if(!a(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,b+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function b(j,a){if(!isFinite(j))return String(j);var p=j<0,h=Math.abs(j).toFixed(Math.min(100,a+60)),k=h.indexOf("."),i=h.slice(0,k),l=h.slice(k+1);var m=l.slice(0,a),g=l.slice(a);var d;if(g.charAt(0)>"5")d=true;else if(g.charAt(0)<"5")d=false;else if(/[1-9]/.test(g.slice(1)))d=true;else{var o=a?m.charAt(a-1):i.charAt(i.length-1);d=+o%2===1;}
var b=(i+m).split("").map(Number);if(d){var c=b.length-1;while(c>=0){if(b[c]===9){b[c]=0;c--;}else{b[c]++;break;}}
if(c<0)b.unshift(1);}
var e=b.join(""),q=e.slice(0,e.length-a).replace(/^0+(?=\d)/,"")||"0",n=a?e.slice(e.length-a):"";var f=q+(a?"."+n:"");return p&&/[1-9]/.test(f)?"-"+f:f;}
function g(c){var a=b(c,3).replace(/0+$/,"").replace(/\.$/,"");return a===""||a==="-0"?"0":a;}
function f(b){var a=parseInt(b,10);if(isNaN(a))throw new Error("not a number: "+b);return a;}
function d(b){function d(a){var c={};Object.keys(a).slice(0,60).forEach(function(d){if(d.length<=200&&!/[\u0000-\u001f]/.test(d)&&d!=="__proto__"&&typeof a[d]==="string"&&b.HEX.test(a[d]))c[d]=a[d].toUpperCase();});return c;}
function c(e){var c=a(e,0);["colors","pc"].forEach(function(a){if(b.isObj(e[a]))c[a]=d(e[a]);});if(b.isObj(e.hand)&&Array.isArray(e.hand["*"])){c.hand=b.isObj(c.hand)?c.hand:{};c.hand["*"]=a(e.hand["*"],1);}
return c;}
function a(b,d){if(b===null||typeof b==="boolean")return b;if(typeof b==="number")return isFinite(b)?b:void 0;if(typeof b==="string")return b.slice(0,600);if(d>=6||typeof b!=="object")return void 0;if(Array.isArray(b)){var c=[];b.slice(0,60).forEach(function(b){b=a(b,d+1);if(b!==void 0)c.push(b);});return c;}
var e={};Object.keys(b).slice(0,60).forEach(function(c){if(!/^[A-Za-z_$][\w$-]{0,39}$/.test(c)||c==="__proto__"||c==="constructor"||c==="prototype")return;var f=a(b[c],d+1);if(f!==void 0)e[c]=f;});return e;}
return{chartPlain:c,plain:a};}
var h={cutCanvasModelRounding:{chartCleaner:d,fixed:b,int:f,n:g}};c(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},h,{"from":"apps/bridge/src/carried/canvas-model-rounding.ts","carried":["cutCanvasModelRounding"],"dropped":[],"where":[]});})();
