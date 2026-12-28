
(function(){"use strict";var y=typeof window!=="undefined"?window:globalThis,B=(y.PORTAL=y.PORTAL||{});var b={n:8,nm:40,s:[0.2,6],x:[-30,60],y:[-30,60],w:[0.05,60],h:[0.05,60],rot:[0,359.9],op:[0,100],pt:[3,96]},j=0.8;var P=["x","y","w","h","rot","op","c","pt","hide","fh","fv"];var r={shape:["x","y","w","h","rot","op","c","hide","fh","fv"],text:["x","y","w","h","rot","op","c","pt","hide"],pic:["x","y","w","h","rot","op","hide","fh","fv"],icon:["x","y","w","h","rot","op","c","hide"],table:["x","y","op","hide"],chart:["x","y","op","hide"],blk:["x","y","op","hide"],ctl:["x","y","hide"]};var Q=["brand","strong","ink","deep","dark","grey","white","panel"],i=/^#[0-9A-Fa-f]{6}$/,N=/^o[a-z0-9]{7}$/,O=/^k[1-9]$/,x={hide:1,fh:1,fv:1};function a(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function l(a,b){return typeof a==="number"&&isFinite(a)?Math.max(b[0],Math.min(b[1],a)):undefined;}
function e(a){return Math.round(a*100)/100;}
function s(a){a=+a;return a>0?(a<1?a:1):0;}
function k(a){return JSON.parse(JSON.stringify(a));}
function q(a,b){return typeof a==="string"?a.replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function E(a){return typeof a==="string"&&(Q.indexOf(a)>=0||i.test(a))?(i.test(a)?a.toUpperCase():a):"";}
function G(a,c){if(i.test(a||""))return a.toUpperCase();var b=c&&typeof c[a]==="string"?c[a]:"";return i.test(b)?b.toUpperCase():"";}
function A(){return B.motion;}
var C={text:["op","c","pt","hide"],shape:["op","c","hide"],icon:["op","c","hide"],pic:["op","hide"]},z={x:[1,12],y:[1,400],w:[2,12],h:[1,40]};function f(b){if(a(b)&&b.tile&&typeof b.id==="string")return(typeof b.x==="number"?["x","y","w","h"]:[]).concat(b.tile===2&&C[b.k]?C[b.k]:["op","hide"]);return a(b)&&typeof b.id==="string"&&b.of!=="theme"&&!b.sp&&!b.ph&&r[b.k]?r[b.k]:[];}
function p(c){var d=f(c),b=c&&c.f||{},a={};d.forEach(function(d){if(d==="x"||d==="y"||d==="w"||d==="h")a[d]=+c[d]||0;else if(d==="rot")a.rot=+c.rot||0;else if(d==="op")a.op=b.op!=null?+b.op:100;else if(d==="c"){var e=E(c.k==="shape"?b.fill:b.c);if(e)a.c=e;}
else if(d==="pt"){if(typeof b.pt==="number")a.pt=b.pt;}
else a[d]=c[d]?1:0;});return a;}
function o(g,c){if(!a(g)||!a(c))return g;var h=f(g),b=k(g),d;h.forEach(function(a){if(c[a]===undefined)return;if(a==="x"||a==="y"||a==="w"||a==="h")b[a]=e(c[a]);else if(a==="rot"){var f=((c.rot%360)+360)%360;f=Math.round(f*10)/10;if(f&&f<360)b.rot=f;else delete b.rot;}
else if(a==="op"){d=b.f=b.f||{};var h=Math.round(Math.max(0,Math.min(100,c.op)));if(h>=100&&(g.f||{}).op==null)delete d.op;else d.op=h;}
else if(a==="c"){if(!c.c)return;d=b.f=b.f||{};if(g.k==="shape")d.fill=c.c;else d.c=c.c;}
else if(a==="pt"){d=b.f=b.f||{};d.pt=Math.round(c.pt*10)/10;}
else if(c[a])b[a]=1;else delete b[a];});if(b.f&&!Object.keys(b.f).length&&!g.f)delete b.f;return b;}
function _(a,c,f){if(x[a])return c===1||c===true?1:c===0||c===false?0:undefined;if(a==="c")return E(c)||undefined;var d=l(c,f&&f.tile&&z[a]?z[a]:b[a]);return d===undefined?undefined:a==="rot"||a==="op"||a==="pt"?Math.round(d*10)/10:e(d);}
function ac(c,a,b){return a===b||(typeof a==="number"&&typeof b==="number"&&Math.abs(a-b)<0.005);}
function F(a,c){var b={};Object.keys(a).forEach(function(d){if(a[d]!==undefined&&!ac(d,a[d],c[d]))b[d]=a[d];});return b;}
function m(d,b){var c={};Object.keys(d).forEach(function(a){c[a]=d[a];});if(a(b))Object.keys(b).forEach(function(a){if(b[a]!==undefined)c[a]=b[a];});return c;}
function v(e,c){var d=f(e),b={};if(!a(c))return b;d.forEach(function(a){var d=_(a,c[a],e);if(d!==undefined)b[a]=d;});return b;}
function d(b){return a(b)&&Array.isArray(b.list)?b.list.filter(a):[];}
function c(a){return d(a).map(function(a){return a.id;});}
function t(b){var a=d(b)[0];return a?a.id:"";}
function h(b,a){return typeof a==="string"&&c(b).indexOf(a)>=0;}
function name(c,b){var a=d(c).filter(function(a){return a.id===b;})[0];return a?a.nm||"":"";}
function u(b){return a(b)&&h(b,b.on)?b.on:t(b);}
function w(a){return(Array.isArray(a)?a:[]).filter(function(a){return f(a).length>0;});}
function g(h,e){var a=d(e),b=Math.max(0,c(e).indexOf(u(e))),g=w(h),f=a.map(function(){return{};});g.forEach(function(c){var d=p(c),e=b===0?d:m(d,v(c,(a[0].at||{})[c.id]));a.forEach(function(g,a){f[a][c.id]=a===b?d:a===0?e:m(e,v(c,(g.at||{})[c.id]));});});return{ids:a.map(function(a){return a.id;}),nms:a.map(function(a){return a.nm||"";}),maps:f,on:b};}
function n(i,c,g,h){var m=(Array.isArray(i)?i:[]).map(function(a){return f(a).length&&c.maps[h]&&c.maps[h][a.id]?o(a,c.maps[h][a.id]):a;});if(c.ids.length<2)return{objs:c.ids.length?(Array.isArray(i)?i:[]).map(function(a){return f(a).length&&c.maps[0][a.id]?o(a,c.maps[0][a.id]):a;}):m,looks:null};var d={};if(a(g)&&(g.ease==="spring"||g.ease==="steady"))d.ease=g.ease;var k=a(g)?l(g.s,b.s):undefined;if(k!==undefined&&e(k)!==j)d.s=e(k);if(h>0)d.on=c.ids[h];d.list=c.ids.map(function(e,a){var d={id:e,nm:c.nms[a]||"Look "+(a+1)},b={};if(a===h)return d;Object.keys(c.maps[a]).forEach(function(d){var e=a===0?c.maps[0][d]:F(c.maps[a][d],c.maps[0][d]);if(Object.keys(e).length)b[d]=e;});if(Object.keys(b).length)d.at=b;return d;});return{objs:m,looks:d};}
function D(d,k){if(!a(d)||!Array.isArray(d.list))return null;var h={},c=[],f={};w(k).forEach(function(a){f[a.id]=a;});d.list.forEach(function(d){if(!a(d)||c.length>=b.n)return;var e={id:typeof d.id==="string"&&O.test(d.id)&&!h[d.id]?d.id:"",nm:q(d.nm,b.nm)},g={};if(e.id)h[e.id]=1;if(c.length&&a(d.at))Object.keys(d.at).forEach(function(a){if(!f[a]||!(N.test(a)||f[a].tile))return;var b=F(v(f[a],d.at[a]),p(f[a]));if(Object.keys(b).length)g[a]=b;});if(Object.keys(g).length)e.at=g;c.push(e);});if(c.length<2)return null;c.forEach(function(b,c){if(!b.id)for(var a=1;a<=9;a++)if(!h["k"+a]){b.id="k"+a;h[b.id]=1;break;}if(!b.nm)b.nm="Look "+(c+1);});var g={};if(d.ease==="spring"||d.ease==="steady")g.ease=d.ease;var i=l(d.s,b.s);if(i!==undefined&&e(i)!==j)g.s=e(i);g.list=c;return g;}
function X(e,f){var b=c(f),g=d(f).map(function(a){return a.nm||"";});(Array.isArray(e)?e:[]).forEach(function(c){if(!a(c))return;if(c.k==="steps"&&Array.isArray(c.steps))c.steps.forEach(function(c){if(a(c)&&c.lk!==undefined&&b.indexOf(c.lk)<0)delete c.lk;});if(Array.isArray(c.rc)){c.rc=c.rc.filter(function(c){return!a(c)||c.t!=="look"||b.indexOf(c.lk)>=0;});if(!c.rc.length)delete c.rc;}
if(c.k==="ctl"&&c.lk){if(b.length<2)delete c.lk;else{delete c.src;delete c.lo;delete c.hi;c.list=g.map(function(b,a){return b.slice(0,24)||"Look "+(a+1);});c.at=Math.max(0,Math.min(b.length-1,Math.round(+c.at||0)));}}});return e;}
function J(e,d,c){var a=g(e,d),b=a.ids.indexOf(c);return b<0?{}:a.maps[b];}
function M(e,c,b){var a=Array.isArray(e)?e:[];if(!h(c,b)||b===u(c))return a;var d=J(a,c,b);return a.map(function(a){return d[a.id]?o(a,d[a.id]):a;});}
function L(c,a,d){if(!h(a,d))return{objs:c,looks:a||null};var b=g(c,a);return n(c,b,a,b.ids.indexOf(d));}
function $(c,b){if(d(b).length<2)return{objs:c,looks:null};var a=L(c,b,t(b));a.looks=D(a.looks,a.objs);return a;}
function V(b){for(var a=1;a<=9;a++)if(b.ids.indexOf("k"+a)<0)return"k"+a;return"";}
function R(f,e,l,j){var a=d(e).length>=2?g(f,e):{ids:["k1"],nms:[q(j,b.nm)||"Look 1"],maps:[ae(f)],on:0};if(a.ids.length>=b.n)return{objs:f,looks:e,id:""};var h=V(a),c=a.on+1;a.ids.splice(c,0,h);a.nms.splice(c,0,q(l,b.nm)||"Look "+(a.ids.length));a.maps.splice(c,0,k(a.maps[a.on]));var i=n(f,a,e,c);i.id=h;return i;}
function ae(b){var a={};w(b).forEach(function(b){a[b.id]=p(b);});return a;}
function aa(d,c,f){var a=g(d,c),b=a.ids.indexOf(f);if(b<0)return{objs:d,looks:c||null};a.ids.splice(b,1);a.nms.splice(b,1);a.maps.splice(b,1);var e=a.on===b?Math.min(b,a.ids.length-1):a.on>b?a.on-1:a.on;return n(d,a,c,Math.max(0,e));}
function Z(e,d,h,c){var a=g(e,d),b=a.ids.indexOf(h);c=Math.max(0,Math.min(a.ids.length-1,Math.round(+c||0)));if(b<0||b===c)return{objs:e,looks:d||null};var f=a.ids[a.on];["ids","nms","maps"].forEach(function(d){var e=a[d].splice(b,1)[0];a[d].splice(c,0,e);});return n(e,a,d,a.ids.indexOf(f));}
function ab(e,c,f){var a=k(e||null);d(a).forEach(function(d){if(d.id===c){var a=q(f,b.nm);if(a)d.nm=a;}});return a;}
function ad(g,d){var c=k(g||null);if(!a(c)||!a(d))return c;if(d.ease!==undefined){if(d.ease==="spring"||d.ease==="steady")c.ease=d.ease;else delete c.ease;}
if(d.s!==undefined){var f=l(+d.s,b.s);if(f===undefined||e(f)===j)delete c.s;else c.s=e(f);}
return c;}
function H(c,e,i,n){if(!c)return e||{};if(!e)return c;var h=A(),k=n&&n.palette,d=s(i),f=!!c.hide,j=!!e.hide,a={};if(f&&j)return m(c,{hide:1});if(f!==j){var g=f?e:c,l=f?d:1-d;a=m(g,{hide:l<=0.001?1:0});if(g.op!==undefined)a.op=Math.round(g.op*l*10)/10;return a;}
Object.keys(c).forEach(function(f){var g=c[f],j=e[f];if(j===undefined||g===undefined){a[f]=g;return;}
if(x[f]){a[f]=d<0.5?g:j;return;}
if(f==="c"){if(g===j){a.c=g;return;}var m=h?h.mix(G(g,k),G(j,k),d):"";a.c=m||(d<0.5?g:j);return;}
if(f==="rot"){var n=((j-g+540)%360)-180;a.rot=Math.round((g+n*i)*10)/10;return;}
var l=g+(j-g)*(f==="op"?d:i);a[f]=f==="w"||f==="h"?Math.max(b.w[0],Math.round(l*1000)/1000):f==="pt"?Math.max(b.pt[0],Math.round(l*10)/10):f==="op"?Math.round(l*10)/10:Math.round(l*1000)/1000;});return a;}
function I(b,c,d,e){var a={};Object.keys(b).forEach(function(f){a[f]=H(b[f],c[f],d,e);});return a;}
function T(k,h,i,j,d,e){e=e||{};var a=g(k,h),b=a.ids.indexOf(i),c=a.ids.indexOf(j),f=A();if(b<0&&c<0)return{};if(b<0)b=c;if(c<0)c=b;d=s(d);if(d<=0)return a.maps[b];if(d>=1)return a.maps[c];return I(a.maps[b],a.maps[c],f?f.ease(e.ease||(h&&h.ease),d):d,e);}
function S(i,f,d,h){var b=g(i,f),c=b.ids.length;if(!c)return{};d=Math.max(0,Math.min(c-1,+d||0));var a=Math.min(c-1,Math.floor(d)),e=Math.min(c-1,a+1);return d===a?b.maps[a]:I(b.maps[a],b.maps[e],d-a,h);}
function W(e,b){var d=c(e);if(d.length<2||!a(b))return null;if("step"in b)return{to:d.indexOf(b.step)>=0?b.step:d[0]};if("click"in b)return d.indexOf(b.click)>=0?{to:b.click}:null;if(a(b.ctl)){if(typeof b.ctl.k==="number")return{pos:s(b.ctl.k)*(d.length-1)};if(typeof b.ctl.i==="number")return{to:d[Math.max(0,Math.min(d.length-1,Math.round(b.ctl.i)))]};}
return null;}
function K(h,i,g){var e=c(i),d=(Array.isArray(h)?h:[]).filter(a),f=e[0]||"";if(g==null)return f;for(var b=0;b<d.length;b++){if(e.indexOf(d[b].lk)>=0)f=d[b].lk;if(d[b].id===g)return f;}
return e[0]||"";}
function U(f,g,e){var d=c(f),b=(Array.isArray(g)?g:[]).filter(a);if(d.length<2)return e&&b.length?b.map(function(a){return{step:a.id,look:""};}):[{look:""}];if(e&&b.length)return b.map(function(a){return{step:a.id,look:K(b,f,a.id)};});return d.map(function(a){return{look:a};});}
function af(f,d,e){var a=c(d);if(a.length<2)return{objs:f,said:[],n:0};var b=e&&h(d,e.look)?e.look:a[0];return{objs:M(f,d,b),said:[a.length+" looks: "+(b===a[0]?"the first":"“"+name(d,b)+"”")+" is shown."],n:a.length};}
function Y(b){var d=c(b).length,a=b&&b.ease;return d<2?"":d+" looks · "+(a==="spring"?"Spring":a==="steady"?"Steady":"Soft");}
B.looks={LIM:b,S0:j,PROPS:P,KINDS:r,can:f,vals:p,put:o,clean:D,held:X,ids:c,first:t,name:name,has:h,inHand:u,stand:J,worn:M,turn:L,norm:$,add:R,remove:aa,move:Z,rename:ab,set:ad,mix:H,between:T,at:S,goes:W,stepLook:K,frames:U,twin:af,line:Y};})();
