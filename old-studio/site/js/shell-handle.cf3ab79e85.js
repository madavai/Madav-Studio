
(function(){"use strict";var f=typeof window!=="undefined"?window:globalThis;f.PORTAL=f.PORTAL||{};var g=[-50,50],j=24,h=40,n=200,m=/^[\w-]{1,60}\|[\w-]{1,60}$/;function d(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function b(a){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,60);}
function a(a){a=+a;return isFinite(a)?a:0;}
function c(a){return Math.round(a*100)/100;}
function i(a){a=Math.round(+a);return isFinite(a)?Math.max(g[0],Math.min(g[1],a)):0;}
function o(b,c){b=a(b);c=a(c);return b?i((c/b-1)*100):0;}
function k(c){var a={},e=0;if(!d(c))return a;Object.keys(c).forEach(function(g){var d=b(g),f=i(c[g]);if(!d||!f||e>=j||a[d]!==undefined)return;a[d]=f;e++;});return a;}
function t(c,a){a=a||{};var h=isFinite(+a.f)&&+a.f>0?+a.f:1,i=k(a.marks),name=typeof a.name==="function"?a.name:String,d={},g=0,f=0,e=[];((c&&c.keys)||[]).forEach(function(j){var a=c.v?c.v[j]:null;if(a==null||!isFinite(+a))return;a=+a;var l=b(name(j)),k=i[l]||0;d[j]=a*h*(1+k/100);g+=d[j];f+=a;if(k)e.push([l,k]);});return{v:d,total:g,real:f,moved:e};}
function e(e){var d=[];(Array.isArray(e)?e:[]).forEach(function(e){if(d.length>=h||!Array.isArray(e)||e.length!==3)return;var f=b(e[0]),g=b(e[1]),i=c(a(e[2]));if(!f||!g||f===g||!(i>0))return;d.push([f,g,i]);});return d;}
function l(f,g){var b={};Object.keys(d(f)?f:{}).forEach(function(c){b[c]=a(f[c]);});e(g).forEach(function(a){if(b[a[0]]===undefined||b[a[1]]===undefined)return;b[a[0]]=c(b[a[0]]-a[2]);b[a[1]]=c(b[a[1]]+a[2]);});return b;}
function p(f,g,i,m,n){f=e(f);g=b(g);i=b(i);m=c(a(m));if(!g||!i||g===i||!(m>0)||!d(n)||n[g]===undefined||n[i]===undefined)return{m:f,got:0};var o=l(n,f)[g];if(!(o>0))return{m:f,got:0};var j=c(Math.min(m,o));if(!(j>0))return{m:f,got:0};var k=f[f.length-1];if(k&&k[0]===g&&k[1]===i)f[f.length-1]=[g,i,c(k[2]+j)];else{if(f.length>=h)return{m:f,got:0};f.push([g,i,j]);}
return{m:f,got:j};}
function r(c){var a={},b=0;if(!d(c))return a;Object.keys(c).forEach(function(d){if(b>=n||!m.test(d))return;var f=e(c[d]);if(!f.length)return;a[d]=f;b++;});return a;}
function s(b,d,c){b=Math.round(a(b));c=a(c);if(b<1||!(c>0))return-1;return Math.max(0,Math.min(b-1,Math.floor(a(d)/c*b)));}
function q(b){b=b||{};var c=typeof b.fmt==="function"?b.fmt:function(a){return String(Math.round(a));},d=a(b.total)-a(b.real);if(b.kind==="plan")return"Plan, not data: "+(b.n===1?"1 move":a(b.n)+" moves")+" \u00b7 the total stays "+c(a(b.total));var e="What if "+c(a(b.total))+" \u00b7 really "+c(a(b.real))+", "+(d>=0?"+":"\u2212")+c(Math.abs(d));return e;}
f.PORTAL.handle={LIM:g.slice(),NM:j,NMOVE:h,pct:i,by:o,marks:k,what:t,moves:e,pour:p,poured:l,table:r,under:s,says:q};})();
