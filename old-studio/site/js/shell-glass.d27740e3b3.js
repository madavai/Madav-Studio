
(function(){"use strict";var c=typeof window!=="undefined"?window:globalThis;c.PORTAL=c.PORTAL||{};var r="A year before",h="No year before here",s="A lens: the same figures a year before, under the pointer";var I="Move the pointer over a chart, or drag a finger on it: the lens shows the same figures a year before.";var i="A lens needs figures of a year before.";var H="Both years stand in this chart already.";var L=["tn","hd","sl","what","wa","wb","shows","se","pk","co","mo","rc","on","fx","memo","sk","bd","lit","drill"];function a(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function l(a){return JSON.parse(JSON.stringify(a));}
function e(a){return typeof a==="string"&&/^\d{4}-\d\d$/.test(a);}
function B(c,b){var a={};(Array.isArray(b)?b:[]).forEach(function(b){a[b]=1;});return(Array.isArray(c)?c:[]).filter(e).map(function(a){return(+a.slice(0,4)-1)+a.slice(4);}).filter(function(b,d,c){return a[b]&&c.indexOf(b)===d;});}
function t(b){var a={};(Array.isArray(b)?b:[]).forEach(function(b){a[b]=1;});return Object.keys(a).some(function(b){return e(b)&&a[(+b.slice(0,4)-1)+b.slice(4)];});}
function o(b){var a=[];try{a=b.things()||[];}catch(b){a=[];}
return!a.length||a.some(function(c){var a=null;try{a=b.eng(c.from);}catch(b){a=null;}return!a||!a.months||t(a.months());});}
function u(b){return a(b)&&!!b.ap&&a(b.f)&&Object.keys(b.f).length>0;}
var G={columns:1,line:1,area:1,bars:1,combo:1,mix:1,table:1,heat:1,waterfall:1,radar:1,stock:1};function j(b){return a(b)&&(b.form==="spark"||(G[b.form]===1&&((Array.isArray(b.dims)&&b.dims.indexOf("month")>=0)||b.split==="month")));}
function C(c,h,f){var d=a(c)&&a(c.f)?c.f.month:null,g=Array.isArray(d)?d.filter(e):a(d)?x(d,f):[];if(g.length)return g;var i=!u(c)&&a(h)&&Array.isArray(h.months)?h.months.filter(e):[];if(i.length)return i;var b=(Array.isArray(f)?f:[]).filter(e).sort();if(j(c))return b;var k=b.length?b[b.length-1].slice(0,4):"";return b.filter(function(a){return a.slice(0,4)===k;});}
function w(b){var a=l(b);L.forEach(function(b){delete a[b];});return a;}
function x(b,a){return c.PORTAL.filters?c.PORTAL.filters.months(b,(Array.isArray(a)?a:[]).filter(e).sort(),c.PORTAL.kpiHost&&c.PORTAL.kpiHost.present()):[];}
function E(b,d){var c={months:[],F:{}};if(!a(b))return c;if(Array.isArray(b.months))c.months=b.months.filter(e);if(a(b.F))Object.keys(b.F).forEach(function(e){if(Array.isArray(b.F[e]))c.F[e]=b.F[e].map(String);else if(a(b.F[e])&&e==="month"&&d)c.months=x(b.F[e],d);else if(a(b.F[e]))c.F[e]=l(b.F[e]);});return c;}
function F(b,c){c=c||{};if(!a(b))return{why:""};if(b.sy)return{why:H};var d=w(b),f=E(c.view,c.months),g=C(b,f,c.months),e=B(g,c.months);if(!e.length)return{why:h};if(u(b)||(a(b.f)&&b.f.month)){d.f=d.f||{};d.f.month=e;}else f.months=e;if(j(b))d._yb=g;return{d:d,view:f};}
function m(b,c){if(!a(b)||!a(c)||b.k!==c.k)return null;var d={k:b.k};["lo","hi","b","l","r","l2","ll","lr","l2l"].forEach(function(a){var e=b[a],f=c[a];if(typeof e==="number"||typeof f==="number")d[a]=typeof e!=="number"?f:typeof f!=="number"?e:a==="lo"||a.length>1&&a.charAt(0)==="l"&&a!=="l2"?Math.min(e,f):Math.max(e,f);});if(b.log!==undefined)d.log=!!b.log&&!!c.log;return d;}
function y(a,b){return JSON.stringify(m(a,a))===JSON.stringify(b);}
var d={NAME:r,NONE:h,TIP:s,WHY:i,shift:B,able:t,reach:o,stands:C,byMonth:j,join:m,way:F};var b=false,f=[];function n(d,b,c){var a=document.createElement(d);if(b)a.className=b;if(c!=null)a.textContent=c;return a;}
function k(a){return!!a&&(!c.PORTAL.core||c.PORTAL.core.allowed("glass",a.where==="slides"?"slides":"dashboards"));}
function g(b){var a=b&&b._glNow;if(!a)return;if(a.under)a.under.remove();if(a.layer)a.layer.remove();if(a.ring)a.ring.remove();if(a.node)a.node.classList.remove("gl-over");b._glNow=null;}
function D(e,c){var d=c.composedPath?c.composedPath():[c.target],a=[];try{a=e.things()||[];}catch(b){a=[];}
for(var b=0;b<a.length;b++)if(a[b]&&a[b].node&&d.indexOf(a[b].node)>=0)return a[b];return null;}
var K=".cols, .list, .wg-spbox, .wg-heat, .wg-radar, .wg-body";var q=":scope > .wg-body, :scope > .list, :scope > div:has(> .tbl-wrap)",J=".v, .val, .axis small, .wg-spends, .wg-fig b, .wg-heat td";function A(b){var a=b&&[].filter.call(b.querySelectorAll(K),function(a){return!!a._sc;})[0];return a?a._sc:null;}
function z(a){return[].map.call(a.querySelectorAll(J),function(a){return a.textContent.replace(/\D/g,"");}).join();}
function M(B,i,a){var g=null,d=null,c={why:""},b={id:a.id,node:a.node,layer:null,under:null,ring:n("div","gl-ring"),say:null},s=("gl-"+a.id).slice(0,40);function k(c,d){var b=g.lens();b.put(d);try{return i.draw?i.draw({id:s,from:a.from,kpi:c,name:a.name||""},b):g.pin({id:s,kpi:c},b);}catch(a){return null;}}
function u(a,b){a=l(a);if(b)a._sc=b;return a;}
function t(e,f){var b=n("div","gl-layer"+(f||""));b.setAttribute("aria-hidden","true");b.setAttribute("inert","");e.classList.add("gl-in");b.appendChild(e);var c=a.node.querySelector(":scope > .panel-head"),d=e.querySelector(":scope > .panel-head");if(c&&d)d.style.minHeight=c.offsetHeight+"px";return b;}
function x(d){a.node.appendChild(d);if(i.fit){try{i.fit(d);}catch(a){}}var c=a.node.querySelector(q),b=d.firstChild.querySelector(q);if(c&&b&&c.offsetTop>b.offsetTop)b.style.marginTop=(parseFloat(getComputedStyle(b).marginTop)||0)+c.offsetTop-b.offsetTop+"px";return c;}
try{g=i.eng(a.from);d=g&&g.about?g.about({id:a.id,kpi:a.kpi||undefined,std:a.std||undefined},true):null;}catch(a){d=null;}
if(d&&d.d){try{c=F(d.d,{months:d.months,view:i.view(a.from)});}catch(a){c={why:""};}}
if(c.d){if(c.d._yb)c.d._at="wg-"+a.id;var f=k(c.d,c.view),o=A(a.node),v=A(f),e=m(o,v),j=null;if(f&&e&&!y(o,e)){j=k(Object.assign(u(w(d.d),e),{_at:"wg-"+a.id}),E(i.view(a.from),d.months));if(!j||z(j)!==z(a.node)){j=null;e=o;}}
if(f&&e&&!y(v,e))f=k(u(c.d,e),c.view)||f;if(f){b.layer=t(f);if(j)b.under=t(j," gl-under");}}
b.say=n("span","gl-say",b.layer?r:c.why||h);b.ring.appendChild(b.say);if(!b.layer)b.ring.classList.add("gl-none");if(getComputedStyle(a.node).position==="static")a.node.style.position="relative";a.node.classList.add("gl-over");if(b.under){var p=x(b.under);b.under.style.clipPath="inset("+(p?p.offsetTop:0)+"px 0 0 0)";}if(b.layer)x(b.layer);a.node.appendChild(b.ring);B._glNow=b;return b;}
function O(b,i,j){var a=b.node,c=a.getBoundingClientRect();if(!c.width||!c.height)return;var g=a.offsetWidth/c.width,h=a.offsetHeight/c.height,e=Math.max(0,Math.min(a.offsetWidth,(i-c.left)*g)),f=Math.max(0,Math.min(a.offsetHeight,(j-c.top)*h));var d=Math.round(Math.max(44,Math.min(170,Math.min(a.offsetWidth,a.offsetHeight)*0.3)));if(b.layer)b.layer.style.clipPath="circle("+d+"px at "+Math.round(e)+"px "+Math.round(f)+"px)";b.ring.style.left=Math.round(e)+"px";b.ring.style.top=Math.round(f)+"px";b.ring.style.width=b.ring.style.height=2*d+"px";}
function v(c,e,f,h){var d=c._glL,a=c._glNow;if(!b||!k(d)||!e||(!a&&!o(d))){g(c);return;}
if(!a||a.id!==e.id||!a.ring.isConnected){g(c);a=M(c,d,e);}
O(a,f,h);}
function Q(a,c){if(!a||!c)return;a._glL=c;a.classList.toggle("gl-on",b&&k(c));if(a._glW)return;a._glW=1;f=f.filter(function(a){return a.isConnected;});f.push(a);function d(c){if(!b)return;v(a,D(a._glL,c),c.clientX,c.clientY);}
a.addEventListener("pointermove",d);a.addEventListener("pointerdown",d);a.addEventListener("pointerleave",function(){g(a);});a.addEventListener("focusin",function(e){if(!b)return;var d=D(a._glL,e);if(!d)return;var c=d.node.getBoundingClientRect();v(a,d,c.left+c.width/2,c.top+c.height/2);});a.addEventListener("focusout",function(){g(a);});}
function N(){return b;}
function p(a){b=!!a;f=f.filter(function(a){return a.isConnected;});f.forEach(function(a){g(a);a.classList.toggle("gl-on",b&&k(a._glL));});}
function P(d){var a=c.PORTAL.said;if(d&&!o(d)){p(false);if(a)a.say(i,{undo:false,here:true});return false;}
p(!b);if(a){if(b)a.say(I,{undo:false,here:true});else a.hush();}
return b;}
function R(a,d){var c=b&&d;a.classList.toggle("on",c);a.setAttribute("aria-pressed",String(c));a.title=d?s:i;if(d)a.removeAttribute("aria-disabled");else a.setAttribute("aria-disabled","true");}
d.wear=R;d.watch=Q;d.now=N;d.set=p;d.press=P;d.ICON=["M10.5 17a6.5 6.5 0 1 0 0-13a6.5 6.5 0 1 0 0 13z","M15.5 15.5L20 20","M7.5 12.5l2-2.5 2 1.5 2-3"];c.PORTAL.glass=d;})();
