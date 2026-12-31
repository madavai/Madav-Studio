
(function(){"use strict";var a=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null;};function e(h,f,c){if(!a(h))throw new Error("The bridge (".concat(c.from,"): the old shared name is not there."));var d=Object.keys(f);for(var b=0;b<d.length;b+=1){var name=d[b];if(!c.carried.includes(name)&&!c.dropped.includes(name)){throw new Error("The bridge (".concat(c.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var e=c.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0);});for(var b=0;b<e.length;b+=1)g(h,f,c,e[b]);}
function g(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var b=0;b<c.length;b+=1){var e=d[c[b]];if(!a(e)&&f.where.includes(name))return;if(!a(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,b+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
var f=function(a){return typeof a==="number"&&isFinite(a);};function b(a){return Math.round(a*1e3)/1e3;}
function m(a){return f(a.w)?a.w:a.v.reduce(function(a,b){return a+b;},0);}
function i(a){return/^(\d{4})-(\d{2})$/.exec(a);}
function c(b,a,g){b+=Math.floor((a-1)/12);a=((a-1)%12+12)%12+1;if(a<=2)b--;var d=Math.floor(b/400),c=b-d*400,f=(a+9)%12,e=Math.floor((153*f+2)/5)+g-1;return d*146097+c*365+Math.floor(c/4)-Math.floor(c/100)+e;}
function h(f,i){var g=i.rows.slice(0,10),e=i.months.length,d=function(a){return e>=1?a.v[e-1]||0:m(a);},a={};if(f&&f.tg>0){var h=f.tg;g.forEach(function(c){var b=d(c);a[c.n]=b>=h?"ok":b>=h*0.9?"warn":"bad";});return{by:"tg",st:a};}
var c=g.map(function(a,b){return{n:a.n,v:d(a),i:b};}).sort(function(a,b){return b.v-a.v||a.i-b.i;}),b=c.length;c.forEach(function(d,c){a[d.n]=c<Math.ceil(b/3)?"ok":c<b-Math.floor(b/3)?"warn":"bad";});return{by:"rank",st:a};}
function d(b){var a=i(b||"");return a?c(+a[1],+a[2]+1,1)-c(+a[1],+a[2],1):0;}
function k(c){var a=c.months.length,j=a?c.months[a-1]:"",g=d(j);if(!g)return null;var f=c.tot.v[a-1]||0,e=f/g,i=Math.abs(e),h=i>=1||!f?"day":i*7>=1?"week":"month",k=h==="day"?e:h==="week"?e*7:f;return{day:b(e),per:b(k),span:h,days:g,month:c.names[a-1]||j,v:f,s:c.tot.s[a-1]||""};}
function l(j,c){var f=c.months.length,l=Math.max(0,f-3);var k=0,e=0;if(!f)return null;for(var a=l;a<f;a++){var i=d(c.months[a]);if(i){k+=(c.tot.v[a]||0)/i;e++;}}
if(!e)return null;var h=k/e,g=j&&j.tg>0?j.tg:Math.max(0,c.all.v);if(!(h>0)||!(g>0))return null;return{on:g,pace:b(h),days:Math.round(g/h*10)/10};}
var j={cutBlocksRecordsPaceStock:{lampOf:h,rateOf:k,stockOf:l}};e(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},j,{"from":"apps/bridge/src/carried/blocks-records-pace-stock.ts","carried":["cutBlocksRecordsPaceStock"],"dropped":[],"where":[]});})();
