
(function(){"use strict";var b=typeof window!=="undefined"?window:globalThis;b.PORTAL=b.PORTAL||{};var j=/^[A-Za-z0-9_.:-]{1,80}$/;function e(a){return Array.isArray(a)?a.filter(function(a){return a!=null&&a!=="";}).map(String).slice(0,200):[];}
function h(a){var c=b.PORTAL.sviews;if(c&&c.fOf)return c.fOf(a);if(!a)return null;var d={},g=0;Object.keys(a.F||{}).forEach(function(c){var b=e(a.F[c]);if(b.length){d[c]=b;g++;}});var f=e(a.months);return g||f.length?{months:f,F:d}:null;}
function q(f,i,k){var d=f&&typeof f==="object"&&f.f&&typeof f.f==="object"&&!Array.isArray(f.f)?f.f:null,c={months:[],F:{}},g=0;if(d)Object.keys(d).forEach(function(a){var h=b.PORTAL.filters,f=h&&h.rule(d[a])?d[a]:e(d[a]);if((Array.isArray(f)&&!f.length)||!j.test(a))return;g++;if(a==="month"&&Array.isArray(f))c.months=f;else c.F[a]=f;});if(g&&k)return h(c);var a=null;try{a=i&&typeof i.get==="function"?i.get():null;}catch(b){a=null;}
if(g&&a){if(!c.months.length&&!c.F.month){c.months=a.months||[];if(a.F&&a.F.month)c.F.month=a.F.month;}
Object.keys(a.F||{}).forEach(function(b){if(b!=="month"&&!c.F[b])c.F[b]=a.F[b];});}
return h(g?c:a);}
function n(c){var a=b.PORTAL.core;return!a||!a.tab||!a.row("chap")?true:a.allowed("chap",a.surface(c));}
var c={view:q,on:n};if(typeof document==="undefined"){b.PORTAL.chapters=c;return;}
var a=null;function i(){return(location.hash||"").replace(/^#/,"");}
function d(c){var a=b.PORTAL.saved;return a&&a.board?a.board[c]||null:null;}
function p(c){var a=b.PORTAL.shell&&b.PORTAL.shell.say;if(a)a(c);}
function o(){f(true);if(!a)return;var b=document.createElement("button");b.type="button";b.className="chap-back";b.id="chap-back";var c=a.name?"Back to "+a.name:"Back";b.title=c;b.setAttribute("aria-label",c);b.innerHTML='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';var d=document.createElement("span");d.textContent=c;b.appendChild(d);b.addEventListener("click",function(a){a.preventDefault();g();});document.body.appendChild(b);}
function f(c){var b=document.getElementById("chap-back");if(b)b.remove();if(!c)a=null;}
function m(){if(!a||!a.pend)return;var b=d(a.from);if(!b||!b.set)return;try{b.set(a.pend);}catch(a){}a.pend=null;}
function l(e){e=e||{};var c=String(e.from||""),g=b.PORTAL.farWhere?b.PORTAL.farWhere(c):null;if(!c||!g)return false;var h=d(c),k=i(),j=b.PORTAL.shell&&b.PORTAL.shell.title;a={from:c,to:g[0].replace(/^#/,""),back:k,was:h&&h.now?JSON.parse(JSON.stringify(h.now)):null,pend:e.view||null,name:e.name||(j?j(k):"")||""};var f=b.PORTAL.shell&&b.PORTAL.shell.present;if(!(b.PORTAL.presenting()&&f&&f.goTo&&!g[1]&&f.goTo(a.to)))b.PORTAL.farGo(c);setTimeout(function(){m();if(a)o();},160);if(!e.view)p("Its page, as it stands");return true;}
function g(){if(!a)return false;var c=a,g=d(c.from);if(g&&g.set&&c.was!==undefined){try{g.set(c.was||{months:[],F:{}});}catch(a){}}
f();var e=b.PORTAL.shell&&b.PORTAL.shell.present;if(!(b.PORTAL.presenting()&&e&&e.goTo&&e.goTo(c.back)))location.hash="#"+c.back;return true;}
function k(b){return a&&a.pend&&a.from===b?a.pend:null;}
window.addEventListener("hashchange",function(){if(a&&i()!==a.to)f();});c.go=l;c.back=g;c.first=k;c.now=function(){return a?{from:a.from,back:a.back}:null;};b.PORTAL.chapters=c;})();
