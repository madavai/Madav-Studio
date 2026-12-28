
(function(){"use strict";var e=typeof window!=="undefined"?window:globalThis,f=(e.PORTAL=e.PORTAL||{});var b=9,l=/^\d{4}-\d{2}$/,k=/^[A-Za-z0-9_-]{1,40}$/,m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];var g=60,n=2.5;function a(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function s(a){return(Array.isArray(a)?a:[]).map(String).filter(function(a){return l.test(a);}).sort().filter(function(c,b,a){return a.indexOf(c)===b;});}
function t(a){return(m[+a.slice(5)-1]||a.slice(5))+" "+a.slice(0,4);}
function h(a,i){a=s(a);var d=a.length,h=Math.max(1,Math.min(b,Math.round(+i)||b));if(!d)return[];var g=Math.min(d,h),f=[];for(var c=0;c<g;c++){var e=Math.round((c+1)*d/g)-1;f.push({name:t(a[e]),upto:a.slice(0,e+1)});}
return f;}
function p(d,l,j,g,n,o){var e=f.stepby,b=h(n);if(!a(d)||!e||!b.length||typeof j!=="string"||typeof g!=="string"||!g)return false;var k=b.map(function(){return[j];}),i=function(){return c([d.steps,(l||[]).map(function(a){return a&&a.shows;})]);},m=i();e.put(d,l,b.map(function(a){return{name:a.name};}),k,[],o);d.steps.forEach(function(d,c){var a={};a[g]={months:b[c].upto.slice(),F:{}};d.vw={f:a};});return i()!==m;}
function c(b){return Array.isArray(b)?"["+b.map(c).join(",")+"]":a(b)?"{"+Object.keys(b).sort().map(function(a){return JSON.stringify(a)+":"+c(b[a]);}).join(",")+"}":JSON.stringify(b===undefined?null:b);}
function d(a){if(typeof a==="string"&&a.trim()==="")return NaN;var b=+a;return typeof a==="boolean"||a===null?NaN:b;}
function w(b,f){if(!a(b)||typeof b.c!=="string"||!k.test(b.c))return undefined;if(Array.isArray(f)&&f.indexOf(b.c)<0)return undefined;var e={c:b.c},c=d(b.a);if(isFinite(c))e.a=Math.round(c*1000)/1000;return e;}
function v(d,f,i,g){if(!Array.isArray(d)||typeof i!=="string")return"";var e=d.map(function(a){return a&&a.id;}),b=e.indexOf(i),h=f==null?-1:e.indexOf(f);if(b<0||b<=h)return"";var c=d[b]&&d[b].wt;if(!a(c)||typeof c.c!=="string")return"";return g&&g[c.c]?"":c.c;}
function q(b,a){b=d(b);a=d(a);if(!isFinite(b)||!isFinite(a))return null;var c=Math.round(Math.abs(b-a)*1000)/1000;return{g:b,a:a,off:c,exact:c===0};}
function j(c,b){var a=Math.round((+c||0)/100)/10;return Math.max(1,Math.min(b||g,a));}
function u(e,d){var a=(Array.isArray(e)?e:[]).map(Number).filter(function(a){return isFinite(a);});if(a.length<3)return null;var c=[];for(var b=2;b<a.length;b++)c.push(j(a[b]-a[b-1],d));return{r0:j(a[1]-a[0],d),s:c};}
function i(b,a){var c=a&&+a.s>0?+a.s:+b.s>0?+b.s:n;return c;}
function r(b){if(!a(b)||!b.rp||!Array.isArray(b.steps)||!b.steps.length)return[];var e=+b.r0>0?+b.r0:0,d=[Math.round(e*1000)];for(var c=1;c<b.steps.length;c++)d.push(Math.round(i(b,b.steps[c-1])*1000));return d;}
function o(b){if(!a(b)||!b.rp||!Array.isArray(b.steps)||!b.steps.length)return 0;var c=+b.r0>0?+b.r0:0;b.steps.forEach(function(a){c+=i(b,a);});return Math.round(c*1000);}
f.stepTime={MAX:b,SMAX:g,months:h,byMonths:p,wtClean:w,waits:v,close:q,took:u,delays:r,adv:o};})();
