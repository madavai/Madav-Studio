
(function(){"use strict";var c=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null;};function i(h,g,a){if(!c(h))throw new Error("The bridge (".concat(a.from,"): the old shared name is not there."));var e=Object.keys(g);for(var b=0;b<e.length;b+=1){var name=e[b];if(!a.carried.includes(name)&&!a.dropped.includes(name)){throw new Error("The bridge (".concat(a.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var f=a.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0);});for(var d=0;d<f.length;d+=1)j(h,g,a,f[d]);}
function j(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var b=name.split(".");var h=b.pop();var d=i;for(var a=0;a<b.length;a+=1){var e=d[b[a]];if(!c(e)&&f.where.includes(name))return;if(!c(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(b.slice(0,a+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
var e=[0.5,1,2,3];var b=1;var a=/^\d{4}-\d{2}$/;var h=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];var d={k:"play",r:"replay",",":"back",".":"fwd",j:"jump",t:"bar"};function f(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function g(c){if(c===1||c===true)return{};if(!f(c))return null;var a=+c.s;return e.indexOf(a)>=0&&a!==b?{s:a}:{};}
function r(c){var a=g(c);return a&&a.s?a.s:b;}
function n(b){return(Array.isArray(b)?b:[]).map(String).filter(function(b){return a.test(b);}).sort().filter(function(c,b,a){return a.indexOf(c)===b;});}
function o(c){var b=String(c||"");return a.test(b)?(h[+b.slice(5)-1]||b.slice(5))+" "+b.slice(0,4):b;}
function l(a,b,d){if(!Array.isArray(a)||!a.length||b==null||!isFinite(+b))return null;var c=Math.max(0,Math.min(a.length-1,Math.round(+b)));return d==="one"?[a[c]]:a.slice(0,c+1);}
function q(c,e){if(!Array.isArray(c)||!c.length||typeof e!=="string"||!a.test(e))return null;var d=0;for(var b=0;b<c.length;b++)if(c[b]<=e)d=b;return d;}
function p(i,c,j,h){var e=f(i)?i:{},d=Math.max(0,Math.round(+j||0));if(d<1)return{i:null,on:false};var b=d-1,a=e.i==null||!isFinite(+e.i)?null:Math.max(0,Math.min(b,Math.round(+e.i))),g=!!e.on;if(c==="play"){if(g)return{i:a,on:false};return{i:a==null||a>=b?0:a,on:d>1};}
if(c==="pause")return{i:a,on:false};if(c==="replay")return{i:0,on:d>1};if(c==="back")return{i:Math.max(0,(a==null?b:a)-1),on:false};if(c==="fwd")return{i:a==null?b:Math.min(b,a+1),on:false};if(c==="jump")return{i:isFinite(+h)&&h!==null&&h!==""?Math.max(0,Math.min(b,Math.round(+h))):a,on:false};if(c==="all")return{i:null,on:false};if(c==="tick"){if(!g)return{i:a,on:false};if(a==null)return{i:0,on:d>1};if(a>=b)return{i:b,on:false};return{i:a+1,on:a+1<b};}
return{i:a,on:g};}
function m(a){var b=typeof a==="string"&&a.length===1?a.toLowerCase():"";return d[b]||"";}
var k={cutTimeplayMonthsFrameShows:{PLAY_SPEEDS:e,PLAY_USUAL:b,PLAY_KEYS:d,playClean:g,playSecs:r,playMonths:n,playName:o,playFrame:l,playPlace:q,playNext:p,playKeyOf:m}};i(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},k,{"from":"apps/bridge/src/carried/timeplay-months-frame-shows.ts","carried":["cutTimeplayMonthsFrameShows"],"dropped":[],"where":[]});})();
(function(){"use strict";var a=typeof window!=="undefined"?window:globalThis;a.PORTAL=a.PORTAL||{};var j=a.PORTAL.cutTimeplayMonthsFrameShows.PLAY_SPEEDS,c=a.PORTAL.cutTimeplayMonthsFrameShows.PLAY_USUAL,i=a.PORTAL.cutTimeplayMonthsFrameShows.PLAY_KEYS;function l(b){return a.PORTAL.cutTimeplayMonthsFrameShows.playClean.apply(this,arguments);}
function h(b){return a.PORTAL.cutTimeplayMonthsFrameShows.playSecs.apply(this,arguments);}
function e(b){return a.PORTAL.cutTimeplayMonthsFrameShows.playMonths.apply(this,arguments);}
function name(b){return a.PORTAL.cutTimeplayMonthsFrameShows.playName.apply(this,arguments);}
function d(b,c,d){return a.PORTAL.cutTimeplayMonthsFrameShows.playFrame.apply(this,arguments);}
function o(b,c){return a.PORTAL.cutTimeplayMonthsFrameShows.playPlace.apply(this,arguments);}
function f(d,b,c,e){return a.PORTAL.cutTimeplayMonthsFrameShows.playNext.apply(this,arguments);}
function m(b){return a.PORTAL.cutTimeplayMonthsFrameShows.playKeyOf.apply(this,arguments);}
var b=[];function g(e){var d={i:null,on:false},g=null;function i(){if(g){a.clearTimeout(g);g=null;}}
function k(){i();if(!d.on)return;g=a.setTimeout(function(){g=null;if(!h.alive()){i();return;}j("tick");},Math.max(150,(+e.s()||c)*1000));}
function j(a,c){var b=d.i;d=f(d,a,e.n(),c);if(d.i!==b||a==="all"||a==="replay")e.put(d.i);k();if(e.told)e.told(d);return d;}
var h={st:function(){return d;},act:j,stop:function(){i();d={i:d.i,on:false};if(e.told)e.told(d);},alive:function(){return typeof e.alive==="function"?!!e.alive():true;}};b.push(h);return h;}
function k(a){var c=0;b=b.filter(function(a){return a.alive();});b.forEach(function(d){var b=d.st();if(a==="pause"&&!b.on)return;if(a==="resume"){if(b.on||b.i==null)return;d.act("play");c++;return;}if(a==="replay"&&b.i==null&&!b.on)return;d.act(a);c++;});return c;}
function p(){b=b.filter(function(a){return a.alive();});return b.some(function(a){return a.st().on;});}
function n(m,i){var n=a.document,t=a.PORTAL;if(!n||!m||!i||i.still)return false;var f=i.eng||null;try{f=f||(t.farWake?t.farWake(i.page):null);}catch(a){f=null;}if(!f||!f.pin||!f.lens||!f.about)return false;var q=null;try{q=f.about(i.spec,true);}catch(a){q=null;}
var b=e(q&&q.months);if(b.length<2)return false;var r=m.classList&&m.classList.contains("panel")?m:m.querySelector(".panel")||m;var u=r.querySelector(":scope > .tp-box");if(u)u.remove();function l(d,b,c){var a=n.createElement(d);if(b)a.className=b;(c||[]).forEach(function(b){a.appendChild(typeof b==="string"?n.createTextNode(b):b);});return a;}
var k=l("div","tp-stage"),j=l("button","tp-play"),s=l("span","tp-lab"),c=l("input","tp-range"),o=l("div","tp-box",[k,l("div","tp-ctl",[j,s,c])]);j.type="button";s.setAttribute("translate","no");c.type="range";c.min="0";c.max=String(b.length-1);c.step="1";c.value=String(b.length-1);c.setAttribute("aria-label","Play through time: the month");function w(g){var e=Array.prototype.filter.call(r.children,function(a){return!a.classList.contains("panel-head")&&a!==o;});if(g==null){e.forEach(function(a){a.classList.remove("tp-off");});k.textContent="";k.hidden=true;return;}
var a=f.lens();try{if(i.base&&i.base.get&&a.put)a.put(i.base.get());a.set("month",d(b,g));}catch(a){}
var c=null;try{c=f.pin(i.spec,a);}catch(a){c=null;}if(!c)return;e.forEach(function(a){a.classList.add("tp-off");});k.hidden=false;k.textContent="";k.appendChild(c);}
var p=g({n:function(){return b.length;},s:function(){return h(i.tp);},put:w,alive:function(){return o.isConnected;},told:v});function v(d){d=d||p.st();var a=!!d.on,e=d.i==null?b.length-1:d.i;j.textContent="";j.appendChild(x(a?"M8 5v14M16 5v14":"M7 5l12 7-12 7z"));j.setAttribute("aria-label",a?"Pause":"Play through time");j.title=a?"Pause":"Play through time";j.setAttribute("aria-pressed",a?"true":"false");s.textContent=d.i==null?name(b[0])+" – "+name(b[b.length-1]):name(b[e]);c.value=String(e);c.setAttribute("aria-valuetext",name(b[e]));o.classList.toggle("tp-on",a);}
function x(d){var b="http://www.w3.org/2000/svg",a=n.createElementNS(b,"svg"),c=n.createElementNS(b,"path");a.setAttribute("viewBox","0 0 24 24");a.setAttribute("aria-hidden","true");c.setAttribute("d",d);a.appendChild(c);return a;}
["pointerdown","click","keydown","dblclick"].forEach(function(a){o.addEventListener(a,function(a){a.stopPropagation();});});j.addEventListener("click",function(){p.act("play");});c.addEventListener("input",function(){p.act("jump",+c.value);});k.hidden=true;r.appendChild(o);v();m._tp=p;return true;}
a.PORTAL.timePlay={SPEEDS:j,S0:c,clean:l,secs:h,months:e,name:name,frame:d,place:o,next:f,keyOf:m,KEYS:i,runner:g,lay:n,all:k,playing:p};})();
