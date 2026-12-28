
(function(){"use strict";var a=typeof window!=="undefined"?window:globalThis,l=(a.PORTAL=a.PORTAL||{});var g=0.8;function b(a){a=+a;return a>0?(a<1?a:1):0;}
function k(a,b,top){a=+a||0;b=+b||0;top=+top||0;return a>0&&b>0&&a<=b-top;}
function j(a,b){a=Math.max(1,Math.min(40,Math.floor(+a||0)));return Math.round(a*g*Math.max(0,+b||0));}
function c(a){if(!a||typeof a!=="object")return 0;var c=+a.h||0,d=+a.view||0,top=+a.top||0;if(a.track&&+a.track.h>0)return b(((+a.stick||0)+c-(+a.track.top||0))/+a.track.h);if(a.tall)return b(((+a.stick||0)-top)/Math.max(1,c-d+(+a.stick||0)));return d+c>0?b((d-top)/(d+c)):0;}
function h(f,e){var c=Array.isArray(e)?e.filter(function(a){return typeof a==="string"&&!!a;}):[],a=c.length;if(!a)return null;var d=Math.min(a,Math.floor(b(f)*(a+1)));return d>0?c[d-1]:null;}
function e(){var b=a.document&&a.document.documentElement;return!b||a.PORTAL.presenting()||b.hasAttribute("data-ed")||b.hasAttribute("data-plain-out");}
function f(a){return a.parentNode&&a.parentNode.nodeType===11?a.parentNode.host:a.parentNode;}
function p(e){var d=[];for(var b=e?f(e):null;b&&b.nodeType===1;b=f(b)){var c=a.getComputedStyle?a.getComputedStyle(b):null;if(c&&/(auto|scroll)/.test(c.overflowY+c.overflow))d.push(b);}return d;}
function i(f,e){if(!a.addEventListener||typeof e!=="function")return function(){};var c=0,d=[a].concat(p(f)),b=function(){if(c)return;c=(a.requestAnimationFrame||a.setTimeout)(function(){c=0;e();});};d.forEach(function(a){a.addEventListener("scroll",b,{passive:true});});a.addEventListener("resize",b);return function(){d.forEach(function(a){a.removeEventListener("scroll",b);});a.removeEventListener("resize",b);};}
function m(){var c=a.document,b=c&&c.querySelector(".bar");if(!b)return 0;var e=b.getBoundingClientRect(),d=a.getComputedStyle(b).position;return d==="sticky"||d==="fixed"?Math.max(0,Math.round(e.bottom)):0;}
function d(){return a.innerHeight||(a.document&&a.document.documentElement.clientHeight)||0;}
function o(g){g=g||{};var b=g.host;if(!b||!b.isConnected||e())return null;var x=b.ownerDocument||a.document,f=null,l=null,s="",t,n,o,q=-1;function u(){var a=typeof g.steps==="function"?g.steps():[];return Array.isArray(a)?a:[];}
function top(){return typeof g.top==="function"?+g.top()||0:m();}
function r(){var c=b.getBoundingClientRect(),a=f&&f.isConnected?f.getBoundingClientRect():null;return{top:c.top,h:c.height,view:d(),stick:top(),track:a?{top:a.top,h:a.height}:null,tall:!a};}
function p(){if(!b.isConnected||e()){v();return;}
var a=u().length,g=b.getBoundingClientRect().height,c=a>0&&k(g,d(),top());if(c){if(!f){f=x.createElement("div");f.className="sc-track";f.setAttribute("aria-hidden","true");b.parentNode.insertBefore(f,b.nextSibling);l=b.parentNode;s=l.style.overflow;l.style.overflow="visible";}
if(a!==q){f.style.height=j(a,d())+"px";q=a;}
b.style.position="sticky";b.style.top=top()+"px";b.style.zIndex="1";b.setAttribute("data-sc-ride","1");}else w();y();}
function w(){if(f){f.remove();f=null;}if(l){l.style.overflow=s||"";l=null;}q=-1;b.style.position="";b.style.top="";b.style.zIndex="";b.removeAttribute("data-sc-ride");}
function y(){var a=h(c(r()),u());if(a===t)return;t=a;if(typeof g.go==="function")g.go(a);}
function v(){if(o)o();o=null;w();if(b._scRide===n)delete b._scRide;}
n={k:function(){return c(r());},lay:p,stop:v,host:b};b._scRide=n;o=i(b,p);p();return n;}
function n(b){for(var a=b;a&&a.nodeType===1;a=f(a))if(a._scRide)return a._scRide.k();if(!b||typeof b.getBoundingClientRect!=="function")return 0;var e=b.getBoundingClientRect();return c({top:e.top,h:e.height,view:d()});}
l.scrolly={STEP:g,sticks:k,len:j,k:c,at:h,ride:o,of:n,ear:i,quiet:e};})();
