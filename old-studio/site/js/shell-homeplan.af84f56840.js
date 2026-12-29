
(function(){var t=(window.PORTAL=window.PORTAL||{});function d(a){return typeof a==="string"&&/^[\w.:-]{1,80}$/.test(a)&&a!=="__proto__";}
function k(c){var b={},a=[];(Array.isArray(c)?c:[]).forEach(function(e){var c=e&&(typeof e==="string"?e:e.key);if(d(c)&&!b[c]){b[c]=1;a.push(c);}});return a;}
function g(b){var a=b&&typeof b==="object"?JSON.parse(JSON.stringify(b)):{};a.keys=Array.isArray(a.keys)?a.keys.filter(function(a,c,b){return d(a)&&b.indexOf(a)===c;}):[];a.hide=Array.isArray(a.hide)?a.hide.filter(function(a,c,b){return d(a)&&b.indexOf(a)===c;}):[];return a;}
function m(c,b){if(b.order!=="mine")return c.slice();var a={};b.keys.forEach(function(c,b){a[c]=b;});return c.map(function(b,c){return[b,a[b]!=null?a[b]:1e6+c];}).sort(function(a,b){return a[1]-b[1];}).map(function(a){return a[0];});}
function N(b,c){var a=g(c);return m(k(b),a).map(function(b){return{key:b,on:a.hide.indexOf(b)<0};});}
function O(c,b,e){var a=g(c);if(!d(b))return a;a.hide=a.hide.filter(function(a){return a!==b;});if(!e)a.hide.push(b);return a;}
function E(f,h,e,i){var b=g(h),a=m(k(f),b),c=a.indexOf(e);if(c<0)return b;var d=Math.max(0,Math.min(a.length-1,Math.round(+i||0)));a.splice(c,1);a.splice(d,0,e);b.order="mine";b.keys=a.concat(b.keys.filter(function(b){return a.indexOf(b)<0;}));return b;}
var s={text:1,slicer:1,timeline:1};function D(d,c){var a=(Array.isArray(d)?d:[]).filter(function(a){return a&&!a.from&&!s[a.form]&&typeof a.m==="string"&&c&&c[a.m];});var b=a.filter(function(a){return!a.per&&!a.op&&!a.calc;})[0]||a[0];return b?b.m:"rows";}
var i={vis:"chart",far:"chart",fig:"figure",row:"figure",turn:"figure",tfig:"figure",tchart:"charts",slides:"slides",own:"own"};function l(c){var b=i[c]||"own",a=b==="chart"||b==="charts";return{kind:b,title:!a,controls:!a,legend:!a,caption:a,opens:a,counts:b==="figure"||c==="own",turns:c==="tfig"||c==="tchart"||c==="slides"};}
function y(a){return window.PORTAL.cutHomeplanWrittenFigureRead.count.apply(this,arguments);}
function w(a,b){return window.PORTAL.cutHomeplanNumberWrittenSame.at.apply(this,arguments);}
function z(a){return window.PORTAL.cutHomeplanNumberWrittenSame.ease.apply(this,arguments);}
function P(a,b){return window.PORTAL.cutHomeplanNumberWrittenSame.write.apply(this,arguments);}
var r=350,u=1600;function v(a,f){var e=a&&typeof a==="object"?a.t:a,c=l(e),d=!!(a&&a.anim===0)||!!f,b=c.counts&&!d;return{counts:b,turns:c.turns&&!d,hold:b?r:0,ms:b?u:0};}
var q=1000,f=4,j=12;function a(a){a=Math.floor(+a||0);return a>0?a:0;}
function G(b,c){b=a(b);return c?(b>=1&&b<=6?b:f):f;}
function H(b,c,d){b=a(b);c=a(c)||1;return d?b:Math.min(b,Math.max(c,Math.floor(b/c)*c));}
function F(g,e,b){e=a(e);b=a(b)||1;var f=Math.ceil(e/b)||1,c=a(g&&g.page)%f,d=a(g&&g.at)+1;if(d>=Math.min(b,e-c*b)){d=0;if(f>1)c=(c+1)%f;}
return{page:c,at:d};}
function C(b,c){b=a(b);c=a(c)||1;return{page:Math.floor(b/c),at:b%c};}
function B(b,c){c=a(c)||1;return a(b&&b.page)*c+a(b&&b.at);}
function x(c,b){b=a(b);return b?a(c)%b:-1;}
function e(a){return typeof a==="string"&&/^[\w.:-]{1,80}$/.test(a)&&a!=="__proto__";}
function h(a,b){return typeof a==="string"?a.replace(/[\u0000-\u001f]/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function p(a){a=+a;return a>=0&&a<100&&a===Math.floor(a)?a:null;}
function o(g,a){if(!a||typeof a!=="object")return null;var b,d=h(a.n,80);if(g==="tfig"&&!a.from){if(!e(a.src)||!/^\w{1,40}$/.test(a.key||""))return null;b={src:a.src,key:a.key};if(p(a.at)!=null)b.at=p(a.at);}else if(a.vis){if(!e(a.src))return null;b={src:a.src,vis:1};}else{if(!e(a.from))return null;b={from:a.from};if(typeof a.std==="string"&&e(a.std))b.std=a.std;else if(a.kpi&&typeof a.kpi==="object"&&!Array.isArray(a.kpi)){var c="";try{c=JSON.stringify(a.kpi);}catch(a){c="";}if(!c||c.length>6000||/<|javascript:/i.test(c))return null;b.kpi=JSON.parse(c);}
else return null;var f=h(a.name,120);if(f)b.name=f;}
if(d)b.n=d;return b;}
function n(a){return a.src&&a.key?"f|"+a.src+"|"+a.key+"|"+(a.at==null?"":a.at):a.vis?"v|"+a.src:"c|"+a.from+"|"+(a.std||JSON.stringify(a.kpi));}
function K(a){return a&&typeof a==="object"&&a.from?o("tchart",{from:a.from,std:a.std,kpi:a.kpi,name:a.name}):null;}
function b(a){return a&&a.t==="tfig"?"f":a&&a.t==="tchart"?"c":null;}
function c(a){var d=b(a);if(!d)return null;var g={},f=(Array.isArray(a[d])?a[d]:[]).map(function(b){return o(a.t,b);}).filter(function(b){if(!b)return false;var a=n(b);if(g[a])return false;g[a]=1;return true;}).slice(0,j);if(!f.length)return null;var c={t:a.t};if(a.sz==="s"||a.sz==="h"||a.sz==="f")c.sz=a.sz;if(a.anim===0)c.anim=0;var e=h(a.n,80);if(e)c.n=e;c[d]=f;return c;}
function I(e,f){var a=c(e)||(b(e)?{t:e.t}:null);if(!a)return null;var d=b(a);a[d]=(a[d]||[]).concat(Array.isArray(f)?f:[f]);return c(a);}
function J(f,d){var a=c(f);if(!a)return null;var e=b(a);d=Math.floor(+d);if(!(d>=0&&d<a[e].length))return a;a[e].splice(d,1);return a[e].length?a:null;}
function L(i,d,j){var a=c(i);if(!a)return null;var f=b(a),e=a[f];d=Math.floor(+d);if(!(d>=0&&d<e.length))return a;var g=Math.max(0,Math.min(e.length-1,Math.round(+j||0))),h=e.splice(d,1)[0];e.splice(g,0,h);return a;}
function M(i,h){var a=c(i);if(!a)return null;var f=b(a),d=a[f],e={},g=(Array.isArray(h)?h:[]).map(function(a){a=Math.floor(+a);if(e[a]||!(a>=0&&a<d.length))return null;e[a]=1;return d[a];}).filter(Boolean);d.forEach(function(b,a){if(!e[a])g.push(b);});a[f]=g;return a;}
function A(i,k,f,j){var g={},a={},c={},b=f==="all";k.forEach(function(d){if(!d.folder)return;c[d.folder]=1;if(b?d.kind!=="data"||j:d.kind===f)a[d.folder]=(a[d.folder]||0)+1;});function e(a){return i.filter(function(b){return b["in"]===a.id;});}
function d(a){return!!c[a.id]||e(a).some(d);}
function h(c){var i=e(c).filter(h).length;if(!i&&!a[c.id]&&(d(c)||(b?c.k==="data"&&!j:c.k!==f)))return false;g[c.id]={docs:a[c.id]||0,subs:i};return true;}
i.forEach(h);return g;}
t.homeplan={folders:A,tiles:N,turn:O,move:E,lead:D,look:l,count:y,at:w,write:P,ease:z,anim:v,kinds:Object.keys(i),KINDS:["data","dashboard","presentation"],turning:{BEAT:q,PER:f,beat:x,per:G,pool:H,next:F,jump:C,index:B},spin:{MAX:j,clean:c,add:I,drop:J,move:L,order:M,id:n,list:b,fig:K}};})();
