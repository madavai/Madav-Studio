
(function(){"use strict";var a=window,b=document,y=a.PORTAL=a.PORTAL||{},c=typeof a.IntersectionObserver==="function",f=new WeakMap(),n=new WeakMap(),d=[],g={},h=[],i=0;function l(){return b.visibilityState!=="hidden";}
function w(a){return a.assignedSlot||a.parentElement||(a.parentNode&&a.parentNode.host)||null;}
function A(d){if(d.ownerSVGElement){while(d.ownerSVGElement)d=d.ownerSVGElement;return d;}
for(var c=w(d);c&&c!==b.body&&c!==b.documentElement;c=w(c)){var e=a.getComputedStyle(c),f=e.overflowX+" "+e.overflowY;if(/auto|scroll/.test(f))return d;if(/hidden|clip/.test(f)||e.clipPath!=="none"||/paint|strict|content/.test(e.contain))return c;}
return d;}
var x=/^(transform|translate|scale|rotate|offset[A-Z]|left|right|top|bottom|inset|margin|width|height)/;function B(d){var c=d.map(function(){return[0,0];}),a=[];d.forEach(function(b,e){var c=b.effect.getComputedTiming(),d=+c.duration;if(b.currentTime!=null&&d>0&&b.effect.getKeyframes().some(function(a){return Object.keys(a).some(function(a){return x.test(a);});}))a.push({a:b,i:e,t:b.currentTime,d:d,w:+c.delay||0,x:[1e9,-1e9,1e9,-1e9,1e9,-1e9,1e9,-1e9]});});for(var b=0;b<=16&&a.length;b++){a.forEach(function(a){a.a.currentTime=a.w+a.d*b/16.01;});a.forEach(function(a){var b=a.a.effect.target.getBoundingClientRect();[b.left,b.right,b.top,b.bottom].forEach(function(c,b){a.x[2*b]=Math.min(a.x[2*b],c);a.x[2*b+1]=Math.max(a.x[2*b+1],c);});});}
a.forEach(function(b){var a=b.x;b.a.currentTime=b.t;c[b.i]=[1.25*Math.max(a[1]-a[0],a[3]-a[2]),1.25*Math.max(a[5]-a[4],a[7]-a[6])];});return c;}
function q(d,c){var b=d.getBoundingClientRect();return d.getClientRects().length>0&&b.bottom>=-c[1]&&b.right>=-c[0]&&b.top<=a.innerHeight+c[1]&&b.left<=a.innerWidth+c[0];}
function e(d){var c=d[1]+"px "+d[0]+"px";if(g[c])return g[c];var h=function(a){a.forEach(function(b){var a=f.get(b.target);if(!a||e(a.m)!==g[c])return;if(!b.target.isConnected){o(a);return;}
if(a.at!==b.isIntersecting){a.at=b.isIntersecting;j(a);}});};return(g[c]=new a.IntersectionObserver(h,d[0]||d[1]?{root:b,rootMargin:c,scrollMargin:c}:{}));}
function o(a){if(c)e(a.m).unobserve(a.n);f.delete(a.n);a.off=1;var b=d.indexOf(a);if(b>=0)d.splice(b,1);a.an.forEach(function(a){if(a.effect&&a.effect.target&&a.effect.target.isConnected)t(a);});a.tell.forEach(function(a){if(a.n.isConnected)a.f();});}
function m(h,j,k){var i=n.get(h),g=i&&!i.off&&!k?i.n:A(h),a=f.get(g),b=[0,1].map(function(a){return g===h&&j&&j[a]>0?Math.min(5000,Math.ceil(j[a]/50)*50):0;});if(!a){a={n:g,m:b,at:!c||q(g,b),an:[],tell:[]};f.set(g,a);d.push(a);r();if(c)e(b).observe(g);}
else if(b[0]>a.m[0]||b[1]>a.m[1]){b=[Math.max(b[0],a.m[0]),Math.max(b[1],a.m[1])];if(c)e(a.m).unobserve(g);a.m=b;a.at=!c||q(g,b);if(c)e(b).observe(g);}
n.set(h,a);return a;}
function j(b){var c=b.at&&l(),a=[];b.an=b.an.filter(function(a){if(a.playState==="idle"||a.playState==="finished")return false;if(!c){if(a.playState==="running"){a.pause();a._still=1;}}else if(a._still){a._still=0;a.play();}
return true;});b.tell.forEach(function(b){if(a.indexOf(b.f)<0)a.push(b.f);});a.forEach(function(a){a();});}
function v(){d.slice().forEach(function(a){if(!a.n.isConnected){o(a);return;}
a.an=a.an.filter(function(b){var a=b.effect;return b.playState!=="idle"&&!!a&&!!a.target&&a.target.isConnected;});a.tell=a.tell.filter(function(a){return a.n.isConnected;});});}
function t(a){u([a]);}
function u(a){a=a.filter(function(a){var b=a&&a.effect;return!!b&&!!b.target&&b.getComputedTiming().iterations===Infinity&&!(a._at&&!a._at.off&&a._at.an.indexOf(a)>=0);});a.forEach(function(a){a._at=m(a.effect.target,null,true);});var b=a.filter(function(a){return a._at.n===a.effect.target;});B(b).forEach(function(c,a){b[a]._at=m(b[a].effect.target,c);});a.forEach(function(a){var b=a._at;b.an.push(a);if(!b.at||!l())j(b);else if(a._still){a._still=0;a.play();}});}
function r(){if(!i)i=setTimeout(C,0);}
function C(){i=0;v();var a=h;h=[];a.forEach(function(a){if(a.getAnimations)u(a.getAnimations());});}
function p(a){a.addEventListener("animationstart",function(){if(h.indexOf(a)<0)h.push(a);r();},true);}
function k(b,c,d){var a=m(b,d);if(c&&!a.tell.some(function(a){return a.f===c&&a.n===b;}))a.tell.push({n:b,f:c});return a.at&&l();}
function z(h,l){var g=0,c=0,b=0,e=false;function d(){if(!e&&!b)b=a.requestAnimationFrame(i);}
function j(){if(!k(h))c=0;d();}
function f(){e=true;if(b)a.cancelAnimationFrame(b);b=0;}
function i(a){b=0;if(e)return;if(!h.isConnected){f();return;}
if(!k(h,j)){c=0;return;}
if(c)g+=a-c;c=a;if(l(g)===false)f();else d();}
d();return f;}
b.addEventListener("visibilitychange",function(){v();d.forEach(j);});p(b);var s=Element.prototype.attachShadow;if(s)Element.prototype.attachShadow=function(b){var a=s.call(this,b);p(a);return a;};y.endless={take:t,sees:k,loop:z};})();
