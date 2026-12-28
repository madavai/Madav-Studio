
(function(){"use strict";var o=typeof window!=="undefined"?window:globalThis,u=(o.PORTAL=o.PORTAL||{});var e=[1,8,2],j=1.8,p=800,q=2.5,n=0.86;function c(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function b(a){return typeof a==="number"&&isFinite(a);}
function a(a){return Math.round(a*100)/100;}
function k(a){a=+a;return a>0?(a<1?a:1):0;}
function f(a){a=c(a)?a:{};return{w:b(a.w)&&a.w>0?a.w:10,h:b(a.h)&&a.h>0?a.h:5.63};}
function h(d){if(!c(d))return undefined;if(d.f===1||d.f===true)return{f:1};if(!b(d.x)||!b(d.y)||!b(d.z))return undefined;return{x:a(Math.max(0,Math.min(60,d.x))),y:a(Math.max(0,Math.min(60,d.y))),z:a(Math.max(e[0],Math.min(e[1],d.z)))};}
function m(g){var a=Infinity,d=Infinity,e=-Infinity,f=-Infinity;(Array.isArray(g)?g:[]).forEach(function(g){if(!c(g)||!b(g.x)||!b(g.y)||!(g.w>0)||!(g.h>0))return;a=Math.min(a,g.x);d=Math.min(d,g.y);e=Math.max(e,g.x+g.w);f=Math.max(f,g.y+g.h);});return a===Infinity?null:{x:a,y:d,w:e-a,h:f-d};}
function g(c){var b=f(c);return{x:a(b.w/2),y:a(b.h/2),z:1};}
function r(g,b){var c=Math.max(e[0],Math.min(e[1],g.z)),f=b.w/(2*c),d=b.h/(2*c);return{x:a(Math.max(f,Math.min(b.w-f,g.x))),y:a(Math.max(d,Math.min(b.h-d,g.y))),z:a(c)};}
function F(e,d,i){var b=f(i),c=h(e);if(!c)return g(b);if(c.f){var a=m(d);if(!a)return g(b);return r({x:a.x+a.w/2,y:a.y+a.h/2,z:Math.min(b.w/(a.w*j),b.h/(a.h*j))},b);}
return r(c,b);}
function s(a,b){return!!a&&!!b&&Math.abs(a.x-b.x)<0.006&&Math.abs(a.y-b.y)<0.006&&Math.abs(a.z-b.z)<0.006;}
function v(a,h,d){var e=f(h);a=c(a)&&b(a.z)?a:g(e);d=b(d)&&d>0?d:96;return{s:a.z,tx:Math.round((e.w/2-a.x*a.z)*d*100)/100,ty:Math.round((e.h/2-a.y*a.z)*d*100)/100};}
function C(c,d,g,f){var e=typeof f==="function"?f("soft",k(g)):k(g),b=function(b,c){return a(b+(c-b)*e);};return{x:b(c.x,d.x),y:b(c.y,d.y),z:b(c.z,d.z)};}
function y(j,e,l,k){var h=f(l),i=Array.isArray(j)?j:[];if(!c(e)||!b(e.z)||s(e,g(h)))return i;var d={k:e.z,x:a(h.w/2-e.x*e.z),y:a(h.h/2-e.y*e.z)};return i.map(function(e){if(!c(e)||!b(e.x)||!b(e.y))return e;var f=JSON.parse(JSON.stringify(e));if(typeof k==="function")return k(f,d)||f;f.x=a(d.x+e.x*d.k);f.y=a(d.y+e.y*d.k);if(b(e.w))f.w=a(e.w*d.k);if(b(e.h))f.h=a(e.h*d.k);return f;});}
function E(g,a,f){var d=m(g);if(!d||!c(a)||!(a.w>0)||!(a.h>0))return null;var top=b(f)&&f>=1?f:q,e=Math.max(0.4,Math.min(top,a.w*n/d.w,a.h*n/d.h));e=Math.round(e*1000)/1000;return{s:e,tx:Math.round(a.x+a.w/2-(d.x+d.w/2)*e),ty:Math.round(a.y+a.h/2-(d.y+d.h/2)*e)};}
function t(b){var a={};(Array.isArray(b)?b:[]).forEach(function(b){var d=c(b)?h(b.cm):undefined;if(d&&typeof b.id==="string")a[b.id]=d;});return a;}
function z(a){return Object.keys(t(a)).length>0;}
function A(b){var a=h(b);return!a?"Whole":a.f?"Its things":"A place of its own · "+(Math.round(a.z*10)/10)+"×";}
var d={COLS:4,WRAP:9,GAP:0.16,HEAD:0.22,ROOM:1.08,LIFT:0.22};function B(v,p,w){var b=f(w),t={},m=[],n=[];(Array.isArray(v)?v:[]).forEach(function(a,c){if(typeof a!=="string"||!a||t[a])return;t[a]=1;var b=typeof p==="function"?p(a):Array.isArray(p)?p[c]:"";m.push(a);n.push(typeof b==="string"?b.replace(/\s+/g," ").trim().slice(0,60):"");});var e=[];m.forEach(function(c,b){var a=e[e.length-1];if(!a||a.name!==n[b])e.push(a={name:n[b],ids:[]});a.ids.push(c);});var h=a(b.w*d.GAP),l=a(b.h*d.GAP),o=e.length<2&&!(e[0]&&e[0].name),s={},r=[],c=0,g=0,i=0,q=0,k=0,j=0;var u=d.WRAP*b.w+(d.WRAP-1)*h;e.forEach(function(f){var e=Math.min(o?8:d.COLS,Math.max(1,Math.ceil(Math.sqrt(f.ids.length)))),t=Math.ceil(f.ids.length/e),p=o?0:a(b.h*d.HEAD);var m=a(e*b.w+(e-1)*h),n=a(p+t*b.h+(t-1)*l);if(c>0&&c+m>u){c=0;g=a(g+i+3*l);i=0;}
f.ids.forEach(function(i,d){q++;s[i]={x:a(c+(d%e)*(b.w+h)),y:a(g+p+Math.floor(d/e)*(b.h+l)),w:b.w,h:b.h,n:q,sec:f.name};});if(!o)r.push({name:f.name,x:c,y:g,w:m,h:n});k=Math.max(k,c+m);j=Math.max(j,g+n);i=Math.max(i,n);c=a(c+m+3*h);});return{order:m,places:s,secs:r,whole:{x:0,y:0,w:a(k),h:a(j)}};}
function D(d,e,f,g){if(!c(d)||!(d.w>0)||!(d.h>0)||!c(e)||!(e.w>0)||!(e.h>0))return{s:1,tx:0,ty:0};f=b(f)&&f>0?f:96;g=b(g)&&g>=1?g:1;var h=Math.min(e.w/(d.w*f*g),e.h/(d.h*f*g)),i=function(a){return Math.round(a*10000)/10000;};return{s:i(h),tx:a((e.x||0)+e.w/2-(d.x+d.w/2)*f*h),ty:a((e.y||0)+e.h/2-(d.y+d.h/2)*f*h)};}
function i(b,a){return{x:((a.x||0)+a.w/2-b.tx)/b.s,y:((a.y||0)+a.h/2-b.ty)/b.s};}
function l(e,f,d){if(!c(e)||!c(f)||!c(d)||!(d.w>0)||!(e.s>0)||!(f.s>0))return 0;var a=i(e,d),b=i(f,d),g=Math.sqrt((a.x-b.x)*(a.x-b.x)+(a.y-b.y)*(a.y-b.y))*Math.min(e.s,f.s)/d.w;return Math.round(g*100)/100;}
function w(c,h,r,b,n){var e=k(r);if(e<=0)return c;if(e>=1)return h;var f=typeof n==="function"?n("soft",e):e,g=i(c,b),m=i(h,b);var o=1-d.LIFT*Math.min(1,l(c,h,b))*Math.sin(Math.PI*f),j=Math.exp(Math.log(c.s)+(Math.log(h.s)-Math.log(c.s))*f)*o;var p=g.x+(m.x-g.x)*f,q=g.y+(m.y-g.y)*f;return{s:Math.round(j*10000)/10000,tx:a((b.x||0)+b.w/2-p*j),ty:a((b.y||0)+b.h/2-q*j)};}
function x(a,b,c){return Math.round(p*(1+0.5*Math.min(1,l(a,b,c)/3)));}
u.camera={Z:e,ROOM:j,GLIDE:p,TOUR:q,clean:h,round:m,view:F,whole:g,same:s,css:v,mix:C,frame:y,tour:E,stops:t,has:z,line:A,MAP:d,map:B,over:D,fly:w,far:l,flyMs:x};})();
(function(){"use strict";var j=typeof window!=="undefined"?window:globalThis,n=(j.PORTAL=j.PORTAL||{});var b={n:8,nm:24,ctls:24},m=800,k=/^[A-Za-z][\w-]{0,39}$/;var w="A look keeps where things stand and how they look. A scene keeps where every controller stands.";function d(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function c(a){return typeof a==="number"&&isFinite(a);}
function i(a,b){return typeof a==="string"?a.replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function f(a){return Math.round(a*10000)/10000;}
function h(a){a=+a;return a>0?(a<1?a:1):0;}
function g(a){return c(a)?f(a):Array.isArray(a)&&a.length===2&&c(a[0])&&c(a[1])?[f(a[0]),f(a[1])]:undefined;}
function e(c){var a={},e=0;if(!d(c))return a;Object.keys(c).forEach(function(d){if(e>=b.ctls||!k.test(d))return;var f=g(c[d]);if(f===undefined)return;a[d]=f;e++;});return a;}
function l(d,c){var b={};d.forEach(function(a){b[a.nm]=1;});if(c&&!b[c])return c;for(var a=d.length+1;a<99;a++)if(!b["Scene "+a])return"Scene "+a;return"Scene";}
function a(c){if(!Array.isArray(c))return null;var a=[];c.forEach(function(c){if(a.length>=b.n||!d(c))return;var f=i(c.nm,b.nm);a.push({nm:l(a,f),at:e(c.at)});});return a.length?a:null;}
function s(b){return(a(b)||[]).map(function(a){return a.nm;});}
function x(f,a){var b={};a=d(a)?a:{};(Array.isArray(f)?f:[]).forEach(function(e){if(!d(e)||typeof e.id!=="string"||!k.test(e.id)||e.sc)return;var f=g(a[e.id]);if(f===undefined)f=c(e.at2)&&c(e.at)?g([e.at,e.at2]):g(e.at);if(f!==undefined)b[e.id]=f;});return e(b);}
function o(h,g,f){var c=a(h)||[];if(c.length>=b.n)return null;var d=e(f);if(!Object.keys(d).length)return null;c.push({nm:l(c,i(g,b.nm)),at:d});return c;}
function t(d,c){var b=a(d)||[];if(!(c>=0&&c<b.length))return b.length?b:null;b.splice(c,1);return b.length?b:null;}
function u(f,e,d){var c=a(f)||[];d=i(d,b.nm);if(!c[e]||!d||c.some(function(b,a){return a!==e&&b.nm===d;}))return c.length?c:null;c[e].nm=d;return c;}
function v(g,d,f){var b=a(g)||[],c=e(f);if(!b[d]||!Object.keys(c).length)return b.length?b:null;b[d].at=c;return b;}
function q(e,b){var c=a(e);if(!c)return null;b=d(b)?b:{};c.forEach(function(a){Object.keys(a.at).forEach(function(c){if(!b[c])delete a.at[c];});});return c;}
function p(a,b,e,i,k){var g=typeof i==="function"?i("soft",h(e)):h(e),d=function(b,c){var a=b+(c-b)*g;return k?Math.round(a):f(a);};if(h(e)>=1)return b;var c=Array.isArray(a),j=Array.isArray(b);if(j)return[d(c?a[0]:+a||0,b[0]),d(c?a[1]:+a||0,b[1])];return d(c?a[0]:+a||0,+b||0);}
function r(c){var b=(a(c)||[]).length;return b===1?"1 scene":b+" scenes";}
n.scenes={LIM:b,GLIDE:m,clean:a,names:s,take:x,add:o,remove:t,rename:u,retake:v,held:q,at:p,said:w,line:r};})();
(function(){"use strict";var a=typeof window!=="undefined"?window:globalThis,n=(a.PORTAL=a.PORTAL||{});var h=800,m=40;function b(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function c(a,b){return String(a==null?"":a).replace(/\s+/g," ").trim().slice(0,b||80);}
function e(c){var a=5381;c=String(c);for(var b=0;b<c.length;b++)a=((a<<5)+a+c.charCodeAt(b))>>>0;return a.toString(36);}
function l(a){if(!b(a)||!a.page||!a.m)return"";return"d:"+c(a.page,60)+"|"+c(a.m,60)+"|"+(Array.isArray(a.dims)?a.dims:[]).map(function(a){return c(a,60);}).filter(Boolean).join(",");}
function t(d){var a=[];(Array.isArray(d.paras)?d.paras:[]).forEach(function(c){(b(c)&&Array.isArray(c.runs)?c.runs:[]).forEach(function(c){if(b(c)&&typeof c.t==="string")a.push(c.t);});});if(!a.length&&typeof d.t==="string")a.push(d.t);return c(a.join(" "),120);}
function d(a){if(!b(a)||a.of==="theme"||a.k==="steps"||a.k==="main")return"";if((a.k==="chart"||a.k==="blk")&&typeof a.from==="string"&&b(a.kpi)){var f=l({page:a.from,m:a.kpi.m,dims:a.kpi.dims});if(f)return f;}
if(a.k==="pic"){var h=typeof a.src==="string"&&a.src?e(a.src)+a.src.length:typeof a.p==="number"?"p"+a.p:"";if(h)return"p:"+h;}
var g=c(a.nm,60);if(g)return"n:"+a.k+"|"+g;if(a.k==="text"||a.k==="title"||a.k==="lead"){var d=t(a);if(d)return"t:"+e(d)+d.length;}
return typeof a.id==="string"&&a.id?"i:"+a.id:"";}
function f(f,g){var e={},c=[],a=(Array.isArray(f)?f:[]).map(function(a){return{id:b(a)?a.id:"",key:b(a)?(typeof a.key==="string"?a.key:d(a)):""};}).filter(function(a){return a.id&&a.key;});(Array.isArray(g)?g:[]).forEach(function(g){if(!b(g)||!g.id)return;var h=typeof g.key==="string"?g.key:d(g);if(!h)return;for(var f=0;f<a.length;f++)if(!e[f]&&a[f].key===h){e[f]=1;c.push({a:a[f].id,b:g.id,key:h});return;}});return c;}
function s(b,c){var a={a:{},b:{}};f(b,c).forEach(function(c){var b="!!"+c.a;a.a[c.a]=b;a.b[c.b]=b;});return a;}
function r(b){var a={};return(Array.isArray(b)?b:[]).map(function(g){var b=d(g);if(!b)return g;var f=a[b]=(a[b]||0)+1,c=JSON.parse(JSON.stringify(g));c.nm="!!"+e(b)+(f>1?"-"+f:"");return c;});}
function j(b,a,c){c=c>0?c:1;if(!b||!a||!(a.w>0)||!(a.h>0))return null;var d=function(a){return Math.round(a*1000)/1000;};return{dx:d(((b.x+b.w/2)-(a.x+a.w/2))/c),dy:d(((b.y+b.h/2)-(a.y+a.h/2))/c),sx:d(Math.max(0.02,b.w/a.w)),sy:d(Math.max(0.02,b.h/a.h))};}
function p(b,d){var a=[];if(!b)return a;var c=b.shadowRoot||b;try{Array.prototype.forEach.call(c.querySelectorAll(d),function(b){a.push(b);});}catch(a){}return a;}
function i(b){var a=b.getBoundingClientRect();return{x:a.left,y:a.top,w:a.width,h:a.height};}
function o(){try{return!!(a.matchMedia&&a.matchMedia("(prefers-reduced-motion: reduce)").matches);}catch(a){return false;}}
function g(b){return p(b,"[data-tv]").map(function(d,f){var b=i(d),c={},e=0;if(!(b.w>0)||!(b.h>0))return null;Array.prototype.forEach.call(d.querySelectorAll("[data-mb]"),function(f){var b=f.getAttribute("data-mb");if(!b||c[b]||e>=m)return;var d=i(f);if(d.w>0&&d.h>0){c[b]={box:d,fill:(a.getComputedStyle?a.getComputedStyle(f).fill:"")||""};e++;}});return{id:"n"+f,key:d.getAttribute("data-tv")||"",node:d,box:b,mb:c};}).filter(Boolean);}
function q(i,q,b){b=b||{};if(o())return 0;var d=Array.isArray(i)?i:g(i),e=g(q),c=b.ms>0?b.ms:h,n="cubic-bezier(.2,.7,.2,1)",p=0;var l={},m={};d.forEach(function(a){l[a.id]=a;});e.forEach(function(a){m[a.id]=a;});f(d,e).forEach(function(q){var e=l[q.a],f=m[q.b],g=f.node,o=g.offsetWidth>0?f.box.w/g.offsetWidth:1,d=j(e.box,f.box,o);if(!d||typeof g.animate!=="function")return;if(Math.abs(d.dx)<1&&Math.abs(d.dy)<1&&Math.abs(d.sx-1)<0.01&&Math.abs(d.sy-1)<0.01&&!b.all){if(e.node&&b.hide!==false)k(e.node,c);return;}
if(e.node&&b.hide!==false)k(e.node,c);try{g.animate([{translate:d.dx+"px "+d.dy+"px",scale:d.sx+" "+d.sy,opacity:1},{translate:"0px 0px",scale:"1 1",opacity:1}],{duration:c,easing:n});p++;}catch(a){return;}
var h=g.ownerDocument||a.document,i=b.layer||h.body;if(!i||b.marks===false)return;Object.keys(f.mb).forEach(function(l){var d=e.mb&&e.mb[l],g=f.mb[l];if(!d)return;var b=h.createElement("i");b.setAttribute("data-tvg","1");b.setAttribute("aria-hidden","true");b.style.cssText="position:fixed;left:0;top:0;pointer-events:none;z-index:2147483000;border-radius:3px;width:"+d.box.w+"px;height:"+d.box.h+"px;background:"+(/^rgb|^#/.test(g.fill)?g.fill:"currentColor");i.appendChild(b);var j=null;try{j=b.animate([{translate:d.box.x+"px "+d.box.y+"px",width:d.box.w+"px",height:d.box.h+"px",opacity:0.9},{translate:g.box.x+"px "+g.box.y+"px",width:g.box.w+"px",height:g.box.h+"px",opacity:0.2}],{duration:c,easing:n});}catch(a){j=null;}
var k=function(){if(b.parentNode)b.parentNode.removeChild(b);};if(j){j.onfinish=k;j.oncancel=k;}a.setTimeout(k,c+80);});});return p;}
function k(b,d){var c=b.style.visibility;b.style.visibility="hidden";a.setTimeout(function(){b.style.visibility=c;},d+200);}
n.travel={MS:h,key:d,keyOf:l,pairs:f,names:s,named:r,from:j,seen:g,fly:q};})();
