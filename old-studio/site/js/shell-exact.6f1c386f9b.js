
(function(){"use strict";var c=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null;};function f(g,f,b){if(!c(g))throw new Error("The bridge (".concat(b.from,"): the old shared name is not there."));var d=Object.keys(f);for(var a=0;a<d.length;a+=1){var name=d[a];if(!b.carried.includes(name)&&!b.dropped.includes(name)){throw new Error("The bridge (".concat(b.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var e=b.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0);});for(var a=0;a<e.length;a+=1)i(g,f,b,e[a]);}
function i(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var b=name.split(".");var h=b.pop();var d=i;for(var a=0;a<b.length;a+=1){var e=d[b[a]];if(!c(e)&&f.where.includes(name))return;if(!c(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(b.slice(0,a+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
var b=1e4;var e=9007199254740991;function m(c){if(typeof c!=="number"||!isFinite(c))return null;var a=Math.round(c*b);return a/b===c&&Math.abs(a)<=e?a:null;}
function n(b){var a=Math.round(Math.abs(b));return b<0&&a?-a:a;}
function a(d){var a=Math.abs(d),c;if(a>=1&&a<1e3){c=a<100?100:10;var e=m(a);a=Math.round(e===null?a*c:e*c/b)/c;if(a%1)return(d<0?"-":"")+a;}
if(!(a>0&&a<1))return(d<0?"-":"")+String(Math.round(a)).replace(/\B(?=(\d{3})+(?!\d))/g,",");c=a.toFixed(4);if(!+c)c=a.toFixed(Math.min(20,Math.ceil(-Math.log(a)/Math.LN10)));c=c.replace(/\.?0+$/,"")||"0";return(d<0&&c!=="0"?"-":"")+c;}
function k(d){var b=Math.abs(d);var c=b>=10||!b?String(Math.round(b)):b.toFixed(1);if(b&&!+c)c=a(+b.toPrecision(1));return(d<0&&+c?"-":"")+c+"%";}
function g(b){return b==null?"":Math.abs(b)<1?+a(b):Math.round(b*100)/100;}
function d(b,c){var a=b.toFixed(c).split(".");a[0]=a[0].replace(/\B(?=(\d{3})+(?!\d))/g,",");return a.join(".");}
function l(g,e){if(g==null||isNaN(g))return"\u2013";var b=e.nf||"",c=e.dec===""||e.dec==null?null:+e.dec,f=Math.abs(g);if(b==="acc"&&!f)return"\u2013";var h=b==="cur"||b==="acc"||b!=="num"&&e.money?e.cur||"":"",j=b==="cur"||b==="acc"?"":e.tail||"";var i=b==="k"?d(f/1e3,c==null?1:c)+"K":b==="mil"?d(f/1e6,c==null?2:c)+"M":c==null?a(f):d(f,c);return b==="acc"?g<0?"("+h+i+")":h+i:(g<0?"-":"")+h+i+j;}
function o(a){var name=String(a==null?"":a);return/^[A-Z][^A-Z]*$/.test(name)?name.charAt(0).toLowerCase()+name.slice(1):name;}
var h={shape:l,plain:a,cell:g,pct:k,word:o,whole:n};var j={exact:h};f(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},j,{"from":"apps/bridge/src/carried/exact.ts","carried":["exact"],"dropped":[],"where":[]});})();
(function(){var b=10000,c=9007199254740991;var a=PORTAL.exact;a.S=b;a.on=true;a.counts={plain:0};function g(d){if(typeof d!=="number"||!isFinite(d))return null;var a=Math.round(d*b);return a/b===d&&Math.abs(a)<=c?a:null;}
function d(d,g){if(d==null)d=0;if(!a.on)return d+g;if(typeof g==="number"){var f=Math.round(g*b),e=d===0?0:Math.round(d*b),h=e+f;if(f/b===g&&e/b===d&&f<=c&&f>=-c&&e<=c&&e>=-c&&h<=c&&h>=-c)return h/b;}
a.counts.plain++;return d+g;}
function e(a){return a/b;}
function f(c){var b=0;for(var a=0;a<c.length;a++)b=d(b,c[a]);return b;}
a.units=g;a.add=d;a.of=e;a.sum=f;})();
PORTAL.howmade=(function(){var a={avg:["average","avg","\u00d8"],sum:["sum","sum","\u03a3"],div:["divided","div.","\u00f7"]},e=0.6;function c(){return PORTAL.shell&&PORTAL.shell.lang;}
function d(b,c,d){if(b)return b==="div"?"div":"avg";var a=PORTAL.ingest&&PORTAL.ingest.page;return a&&a.rated&&a.rated(String(c==null?"":c),d||{})?"sum":"";}
function i(a){return!a||a.way||a.made?"":a.over?"div":a.avg||a.mean?"avg":a.how||(a.sum===true?d(false,a.label,{money:a.cur}):"");}
function b(d){var b=c();return a[d].map(function(a,c){return c<2&&b&&b.t?b.t(a):a;});}
function j(a,c,d){return(c==null?"\u2013":b("div")[0]+" "+d)+" "+(c===1?a.one:a.many);}
function h(h,f){var d=h.createElement("span"),i=d.appendChild(h.createElement("i")),e=c(),g=function(){var a=b(f);d.title=a[0];d.setAttribute("aria-label",a[0]);d.setAttribute("data-s",a[1]);};d.className="howm howm-"+f;d.setAttribute("role","img");i.setAttribute("data-z",a[f][2]);if(e&&e.told)e.told(d,g);else g();return d;}
function g(b,j,i){if(!a[j]||!b)return b;var f=b.ownerDocument,d=b.querySelector("[data-acc]"),g=h(f,j),e,c;if(d&&d.children.length>1){d.style.alignItems="baseline";d.insertBefore(g,d.children[1]);return b;}
e=f.createElement("span");e.className="howm-f";while(b.firstChild)e.appendChild(b.firstChild);c=b.appendChild(f.createElement("span"));c.className="howm-b"+(i==="left"?" howm-l":"");if(i==="left"){c.appendChild(e);c.appendChild(g);}else{c.appendChild(g);c.appendChild(e);if(i==="center")c.appendChild(f.createElement("span")).className="howm-e";}return b;}
function f(c,d){return!a[c]?"":b(c).filter(function(b,a){return(a<2?b.length*e:1)<=d;})[0]||"";}
return{of:d,measure:i,words:b,told:j,lay:g,fit:f};})();
