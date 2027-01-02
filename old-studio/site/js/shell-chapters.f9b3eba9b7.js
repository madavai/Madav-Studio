
(function(){"use strict";var a=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null};function b(i,h,b){if(!a(i))throw new Error("The bridge (".concat(b.from,"): the old shared name is not there."));var f=Object.keys(h);for(var c=0;c<f.length;c+=1){var name=f[c];if(!b.carried.includes(name)&&!b.dropped.includes(name)){throw new Error("The bridge (".concat(b.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var g=b.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0)});for(var e=0;e<g.length;e+=1)d(i,h,b,g[e]);}
function d(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var b=0;b<c.length;b+=1){var e=d[c[b]];if(!a(e)&&f.where.includes(name))return;if(!a(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,b+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function c(b){var d=/^[A-Za-z0-9_.:-]{1,80}$/;function a(a){return Array.isArray(a)?a.filter(function(a){return a!=null&&a!=="";}).map(String).slice(0,200):[];}
function c(c){var e=b.fOf();if(e)return e(c);if(!c)return null;var d={},g=0;Object.keys(c.F||{}).forEach(function(e){var b=a(c.F[e]);if(b.length){d[e]=b;g++;}});var f=a(c.months);return g||f.length?{months:f,F:d}:null;}
function f(h,j,k){var g=h&&typeof h==="object"&&h.f&&typeof h.f==="object"&&!Array.isArray(h.f)?h.f:null,f={months:[],F:{}},i=0;if(g)Object.keys(g).forEach(function(c){var e=b.rule(g[c])?g[c]:a(g[c]);if(Array.isArray(e)&&!e.length||!d.test(c))return;i++;if(c==="month"&&Array.isArray(e))f.months=e;else f.F[c]=e;});if(i&&k)return c(f);var e=null;try{e=j&&typeof j.get==="function"?j.get():null;}catch(a){e=null;}
if(i&&e){if(!f.months.length&&!f.F.month){f.months=e.months||[];if(e.F&&e.F.month)f.F.month=e.F.month;}
Object.keys(e.F||{}).forEach(function(a){if(a!=="month"&&!f.F[a])f.F[a]=e.F[a];});}
return c(i?f:e);}
function e(c){var a=b.core();return!a||!a.row("chap")?true:a.allowed("chap",a.surface(c));}
return{view:f,on:e};}
var h=String.fromCharCode(1);var g=String.fromCharCode(2);function f(d){var c=6e3,h=/^[A-Za-z][\w|-]{0,89}$/,g=/^[a-z0-9]{4,12}$/;function a(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function b(a,b){return typeof a==="string"||typeof a==="number"?String(a).replace(/[\u0000-\u001f]/g," ").slice(0,b):"";}
function e(c){if(!a(c))return null;var e={},i={},j={},f=a(c.f)?c.f:{},m=function(b,a){a=d.filter(a);if(!h.test(b)||!a||Array.isArray(a)&&!a.length)return;i[b]=a;};Object.keys(a(f.F)?f.F:{}).slice(0,40).forEach(function(a){m(a,f.F[a]);});if(Array.isArray(f.months)&&f.months.length&&!i.month)m("month",f.months);if(a(c.f)){e.f={months:[],F:i};Object.keys(i).forEach(function(d){var e=a(c.l)&&Object.prototype.hasOwnProperty.call(c.l,d)?b(c.l[d],200):"";if(e)j[d]=e;});if(Object.keys(j).length)e.l=j;}
if(typeof c.t==="string")e.t=b(c.t,24);if(c.w===""||g.test(String(c.w||"-")))e.w=c.w;if(e.w&&b(c.n,40))e.n=b(c.n,40);var k={},l=0;if(a(c.c))Object.keys(c.c).slice(0,40).forEach(function(d){var a=c.c[d];if(!/^[A-Za-z][\w-]{0,60}$/.test(d))return;if(typeof a==="number"&&isFinite(a)){k[d]=a;l++;}else if(typeof a==="string"&&a){k[d]=b(a,80);l++;}});if(l)e.c=k;return Object.keys(e).length?e:null;}
function f(a){a=e(a);var b=d.anywhere();if(!a||!b||JSON.stringify(a).length>c)return"";return b.pack(a);}
function l(a){var b=d.anywhere();if(!b||typeof a!=="string"||!a||a.length>c*4)return null;return e(b.unpack(a));}
function k(b){var a=/^#(page-[a-z0-9]{4,12})\?view=([^&]*)$/.exec(String(b||""));return a?{key:a[1],code:a[2]}:null;}
function i(b,c,d){var a=f(d);return b&&a&&/^page-[a-z0-9]{4,12}$/.test(c)?b+"#"+c+"?view="+a:"";}
function j(a){a=a||{};if(a.file)return"";if(!a.inClaude&&/^(https?|file):$/.test(a.protocol||""))return String(a.href||"").replace(/[?#].*$/,"");var b=d.anywhere();return b?b.baseOf({own:a.own}):"";}
return{MOST:c,clean:e,code:f,read:l,of:k,address:i,base:j};}
var e={cutChaptersViewShownLinked:{chartViews:c,viewLinks:f}};b(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},e,{"from":"apps/bridge/src/carried/chapters-view-shown-linked.ts","carried":["cutChaptersViewShownLinked"],"dropped":[],"where":[]});})();
(function(){"use strict";var b=typeof window!=="undefined"?window:globalThis;b.PORTAL=b.PORTAL||{};var f=b.PORTAL.cutChaptersViewShownLinked.chartViews({fOf:function(){var a=b.PORTAL.sviews;return a&&a.fOf;},rule:function(c){var a=b.PORTAL.filters;return a&&a.rule(c);},core:function(){var a=b.PORTAL.core;return a&&a.tab?{row:a.row,allowed:a.allowed,surface:a.surface}:null;}});var c={view:f.view,on:f.on};if(typeof document==="undefined"){b.PORTAL.chapters=c;return;}
var a=null;function h(){return(location.hash||"").replace(/^#/,"");}
function d(c){var a=b.PORTAL.saved;return a&&a.board?a.board[c]||null:null;}
function m(c){var a=b.PORTAL.shell&&b.PORTAL.shell.say;if(a)a(c);}
function l(){e(true);if(!a)return;var b=document.createElement("button");b.type="button";b.className="chap-back";b.id="chap-back";var c=a.name?"Back to "+a.name:"Back";b.title=c;b.setAttribute("aria-label",c);b.innerHTML='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';var d=document.createElement("span");d.textContent=c;b.appendChild(d);b.addEventListener("click",function(a){a.preventDefault();g();});document.body.appendChild(b);}
function e(c){var b=document.getElementById("chap-back");if(b)b.remove();if(!c)a=null;}
function k(){if(!a||!a.pend)return;var b=d(a.from);if(!b||!b.set)return;try{b.set(a.pend);}catch(a){}a.pend=null;}
function j(e){e=e||{};var c=String(e.from||""),g=b.PORTAL.farWhere?b.PORTAL.farWhere(c):null;if(!c||!g)return false;var i=d(c),n=h(),j=b.PORTAL.shell&&b.PORTAL.shell.title;a={from:c,to:g[0].replace(/^#/,""),back:n,was:i&&i.now?JSON.parse(JSON.stringify(i.now)):null,pend:e.view||null,name:e.name||(j?j(n):"")||""};var f=b.PORTAL.shell&&b.PORTAL.shell.present;if(!(b.PORTAL.presenting()&&f&&f.goTo&&!g[1]&&f.goTo(a.to)))b.PORTAL.farGo(c);setTimeout(function(){k();if(a)l();},160);if(!e.view)m("Its page, as it stands");return true;}
function g(){if(!a)return false;var c=a,g=d(c.from);if(g&&g.set&&c.was!==undefined){try{g.set(c.was||{months:[],F:{}});}catch(a){}}
e();var f=b.PORTAL.shell&&b.PORTAL.shell.present;if(!(b.PORTAL.presenting()&&f&&f.goTo&&f.goTo(c.back)))location.hash="#"+c.back;return true;}
function i(b){return a&&a.pend&&a.from===b?a.pend:null;}
window.addEventListener("hashchange",function(){if(a&&h()!==a.to)e();});c.go=j;c.back=g;c.first=i;c.now=function(){return a?{from:a.from,back:a.back}:null;};b.PORTAL.chapters=c;})();
