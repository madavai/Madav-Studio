
(function(){"use strict";var a=typeof window!=="undefined"?window:globalThis;a.PORTAL=a.PORTAL||{};var c={n:6,t:80,w:168,gap:8};function name(c){var b=a.PORTAL.canvas;return b&&b.partName?b.partName(c):"";}
function j(b){if(typeof b!=="string")return"";var a=b.replace(/\r\n?/g,"\n").split("\n").map(function(a){return a.replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim();}).filter(Boolean).slice(0,2);return a.join("\n").slice(0,c.t);}
function d(d){if(!Array.isArray(d))return null;var a=[],b={};d.forEach(function(e){if(a.length>=c.n||!e||typeof e!=="object")return;var d=name(e.p),f=j(e.t);if(!d||!f||b[d])return;b[d]=1;a.push({p:d,t:f});});return a.length?a:null;}
function g(f,e){var a={};(Array.isArray(e)?e:[]).forEach(function(c){var b=name(c);if(b)a[b]=1;});var c=[],b=0;(d(f)||[]).forEach(function(d,e){if(a[d.p])c.push({p:d.p,t:d.t,i:e});else b++;});return{on:c,hid:b};}
function b(a){return Math.round(a*10)/10;}
function i(a,b){return a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;}
function f(l){l=l||{};var k=l.box||{w:0,h:0},a=l.mark||{x:0,y:0,w:0,h:0},q=l.note||{w:c.w,h:24},m=c.gap,v=Array.isArray(l.taken)?l.taken:[];var h=Math.min(q.w,Math.max(40,k.w-2*4)),e=q.h,p=a.w>a.h*1.6&&a.h<k.h/4,g,f,d;function j(c,b,a){return Math.max(b,Math.min(a,c));}
function n(b){if(b==="right"){f=a.x+a.w+m;d=a.y+a.h/2-e/2;}
else if(b==="below"){f=a.x+a.w/2-h/2;d=a.y+a.h+m;}
else{f=a.x+a.w/2-h/2;d=a.y-m-e;}
f=j(f,4,Math.max(4,k.w-h-4));d=j(d,4,Math.max(4,k.h-e-4));}
var w=p?["right","above","below"]:["above","below","right"];g=w[0];n(g);if(!p&&a.y-m-e<4){g="below";n(g);}
if(p&&a.x+a.w+m+h>k.w-4){g="above";n(g);}
for(var u=0;u<8&&v.some(function(a){return i({x:f,y:d,w:h,h:e},a);});u++){d=g==="below"?d+e+4:d-e-4;d=j(d,4,Math.max(4,k.h-e-4));}
var o=j(f+h/2,a.x,a.x+a.w),t=j(d+e/2,a.y,a.y+a.h),r=j(o,f,f+h),s=d+e<=a.y?d+e:d>=a.y+a.h?d:d+e/2;if(g==="right"){r=f;s=j(t,d,d+e);o=a.x+a.w;}
return{x:b(f),y:b(d),w:b(h),h:b(e),ax:b(r),ay:b(s),bx:b(o),by:b(t),side:g};}
var e="http://www.w3.org/2000/svg";function h(b,k,i){i=i||{};if(!b||typeof b.querySelectorAll!=="function")return null;var h=b.ownerDocument||a.document;function l(){var j=b.querySelector(":scope > .co-lay"),q=d(b._co);if(!q){if(j)j.remove();return null;}
var r=Array.prototype.filter.call(b.querySelectorAll("[data-mb]"),function(a){return!(j&&j.contains(a));}),t=r.map(function(a){return a.getAttribute("data-mb");}),k=g(q,t);if(!j){j=h.createElement("div");j.className="co-lay";j.setAttribute("aria-hidden","false");b.appendChild(j);}
if(a.getComputedStyle&&a.getComputedStyle(b).position==="static")b.style.position="relative";j.textContent="";var n=b.getBoundingClientRect(),o=b.offsetWidth?n.width/b.offsetWidth:1,p={w:b.offsetWidth||n.width,h:b.offsetHeight||n.height},s=[];var l=h.createElementNS(e,"svg");l.setAttribute("class","co-arrows");l.setAttribute("width",String(Math.round(p.w)));l.setAttribute("height",String(Math.round(p.h)));l.setAttribute("aria-hidden","true");j.appendChild(l);k.on.forEach(function(k){var m=r.filter(function(a){return name(a.getAttribute("data-mb"))===k.p;})[0];if(!m)return;var i=m.getBoundingClientRect(),q={x:(i.left-n.left)/o,y:(i.top-n.top)/o,w:i.width/o,h:i.height/o};var a=h.createElement("div");a.className="co-note";a.setAttribute("translate","no");a.setAttribute("data-co",k.p);a.setAttribute("role","note");a.textContent=k.t;a.style.maxWidth=c.w+"px";j.appendChild(a);var b=f({box:p,mark:q,note:{w:Math.min(c.w,a.offsetWidth+1),h:a.offsetHeight},taken:s});s.push(b);a.style.left=b.x+"px";a.style.top=b.y+"px";a.style.width=b.w+"px";var d=h.createElementNS(e,"line");d.setAttribute("x1",b.ax);d.setAttribute("y1",b.ay);d.setAttribute("x2",b.bx);d.setAttribute("y2",b.by);l.appendChild(d);var g=h.createElementNS(e,"circle");g.setAttribute("cx",b.bx);g.setAttribute("cy",b.by);g.setAttribute("r","2.5");l.appendChild(g);});if(k.hid){var m=h.createElement("span");m.className="co-hid";m.setAttribute("data-hid",String(k.hid));m.textContent=typeof i.hidSaid==="function"?i.hidSaid(k.hid):k.hid+(k.hid===1?" note hidden":" notes hidden");m.title=typeof i.hidWhy==="function"?i.hidWhy():"Its point is filtered out; it comes back with it";j.appendChild(m);}
return k;}
b._co=k;var j=function(){var a=b._coObs;if(a)a.disconnect();var c=null;try{c=l();}finally{if(a&&b._co)a.observe(b,{childList:true,subtree:true});}return c;};if(d(k)&&!b._coObs&&a.MutationObserver)b._coObs=new a.MutationObserver(function(){if(b._coT)return;b._coT=a.requestAnimationFrame?a.requestAnimationFrame(function(){b._coT=0;j();}):setTimeout(function(){b._coT=0;j();},16);});if(!d(k)&&b._coObs){b._coObs.disconnect();b._coObs=null;}
return j();}
a.PORTAL.callouts={LIM:c,clean:d,ways:g,place:f,lay:h};})();
