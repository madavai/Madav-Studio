
(function(){var v=(window.PORTAL=window.PORTAL||{});function d(a){return typeof a==="string"&&/^[\w.:-]{1,80}$/.test(a)&&a!=="__proto__";}
function l(c){var b={},a=[];(Array.isArray(c)?c:[]).forEach(function(e){var c=e&&(typeof e==="string"?e:e.key);if(d(c)&&!b[c]){b[c]=1;a.push(c);}});return a;}
function g(b){var a=b&&typeof b==="object"?JSON.parse(JSON.stringify(b)):{};a.keys=Array.isArray(a.keys)?a.keys.filter(function(a,c,b){return d(a)&&b.indexOf(a)===c;}):[];a.hide=Array.isArray(a.hide)?a.hide.filter(function(a,c,b){return d(a)&&b.indexOf(a)===c;}):[];return a;}
function n(c,b){if(b.order!=="mine")return c.slice();var a={};b.keys.forEach(function(c,b){a[c]=b;});return c.map(function(b,c){return[b,a[b]!=null?a[b]:1e6+c];}).sort(function(a,b){return a[1]-b[1];}).map(function(a){return a[0];});}
function O(b,c){var a=g(c);return n(l(b),a).map(function(b){return{key:b,on:a.hide.indexOf(b)<0};});}
function P(c,b,e){var a=g(c);if(!d(b))return a;a.hide=a.hide.filter(function(a){return a!==b;});if(!e)a.hide.push(b);return a;}
function F(f,h,e,i){var b=g(h),a=n(l(f),b),c=a.indexOf(e);if(c<0)return b;var d=Math.max(0,Math.min(a.length-1,Math.round(+i||0)));a.splice(c,1);a.splice(d,0,e);b.order="mine";b.keys=a.concat(b.keys.filter(function(b){return a.indexOf(b)<0;}));return b;}
var u={text:1,slicer:1,timeline:1};function E(d,c){var a=(Array.isArray(d)?d:[]).filter(function(a){return a&&!a.from&&!u[a.form]&&typeof a.m==="string"&&c&&c[a.m];});var b=a.filter(function(a){return!a.per&&!a.op&&!a.calc;})[0]||a[0];return b?b.m:"rows";}
var i={vis:"chart",far:"chart",fig:"figure",row:"figure",turn:"figure",tfig:"figure",tchart:"charts",slides:"slides",own:"own"};function m(c){var b=i[c]||"own",a=b==="chart"||b==="charts";return{kind:b,title:!a,controls:!a,legend:!a,caption:a,opens:a,counts:b==="figure"||c==="own",turns:c==="tfig"||c==="tchart"||c==="slides"};}
function A(c){var a=/^(\D*?)(\d[\d,]*\.?\d*)([\s\S]*)$/.exec(String(c==null?"":c));if(!a)return null;var b=parseFloat(a[2].replace(/,/g,""));if(!isFinite(b))return null;return{pre:a[1],end:b,dec:(a[2].split(".")[1]||"").length,sep:a[2].indexOf(",")>=0,post:a[3],text:String(c)};}
function k(a){a=Math.max(0,Math.min(1,+a||0));return 1-Math.pow(1-a,2);}
var t=350,w=1600;function x(a,f){var e=a&&typeof a==="object"?a.t:a,c=m(e),d=!!(a&&a.anim===0)||!!f,b=c.counts&&!d;return{counts:b,turns:c.turns&&!d,hold:b?t:0,ms:b?w:0};}
var s=1000,f=4,j=12;function a(a){a=Math.floor(+a||0);return a>0?a:0;}
function H(b,c){b=a(b);return c?(b>=1&&b<=6?b:f):f;}
function I(b,c,d){b=a(b);c=a(c)||1;return d?b:Math.min(b,Math.max(c,Math.floor(b/c)*c));}
function G(g,e,b){e=a(e);b=a(b)||1;var f=Math.ceil(e/b)||1,c=a(g&&g.page)%f,d=a(g&&g.at)+1;if(d>=Math.min(b,e-c*b)){d=0;if(f>1)c=(c+1)%f;}
return{page:c,at:d};}
function D(b,c){b=a(b);c=a(c)||1;return{page:Math.floor(b/c),at:b%c};}
function C(b,c){c=a(c)||1;return a(b&&b.page)*c+a(b&&b.at);}
function z(c,b){b=a(b);return b?a(c)%b:-1;}
function e(a){return typeof a==="string"&&/^[\w.:-]{1,80}$/.test(a)&&a!=="__proto__";}
function h(a,b){return typeof a==="string"?a.replace(/[\u0000-\u001f]/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function q(a){a=+a;return a>=0&&a<100&&a===Math.floor(a)?a:null;}
function p(g,a){if(!a||typeof a!=="object")return null;var b,d=h(a.n,80);if(g==="tfig"&&!a.from){if(!e(a.src)||!/^\w{1,40}$/.test(a.key||""))return null;b={src:a.src,key:a.key};if(q(a.at)!=null)b.at=q(a.at);}else if(a.vis){if(!e(a.src))return null;b={src:a.src,vis:1};}else{if(!e(a.from))return null;b={from:a.from};if(typeof a.std==="string"&&e(a.std))b.std=a.std;else if(a.kpi&&typeof a.kpi==="object"&&!Array.isArray(a.kpi)){var c="";try{c=JSON.stringify(a.kpi);}catch(a){c="";}if(!c||c.length>6000||/<|javascript:/i.test(c))return null;b.kpi=JSON.parse(c);}
else return null;var f=h(a.name,120);if(f)b.name=f;}
if(d)b.n=d;return b;}
function o(a){return a.src&&a.key?"f|"+a.src+"|"+a.key+"|"+(a.at==null?"":a.at):a.vis?"v|"+a.src:"c|"+a.from+"|"+(a.std||JSON.stringify(a.kpi));}
function L(a){return a&&typeof a==="object"&&a.from?p("tchart",{from:a.from,std:a.std,kpi:a.kpi,name:a.name}):null;}
function b(a){return a&&a.t==="tfig"?"f":a&&a.t==="tchart"?"c":null;}
function c(a){var d=b(a);if(!d)return null;var g={},f=(Array.isArray(a[d])?a[d]:[]).map(function(b){return p(a.t,b);}).filter(function(b){if(!b)return false;var a=o(b);if(g[a])return false;g[a]=1;return true;}).slice(0,j);if(!f.length)return null;var c={t:a.t};if(a.sz==="s"||a.sz==="h"||a.sz==="f")c.sz=a.sz;if(a.anim===0)c.anim=0;var e=h(a.n,80);if(e)c.n=e;c[d]=f;return c;}
function J(e,f){var a=c(e)||(b(e)?{t:e.t}:null);if(!a)return null;var d=b(a);a[d]=(a[d]||[]).concat(Array.isArray(f)?f:[f]);return c(a);}
function K(f,d){var a=c(f);if(!a)return null;var e=b(a);d=Math.floor(+d);if(!(d>=0&&d<a[e].length))return a;a[e].splice(d,1);return a[e].length?a:null;}
function M(i,d,j){var a=c(i);if(!a)return null;var f=b(a),e=a[f];d=Math.floor(+d);if(!(d>=0&&d<e.length))return a;var g=Math.max(0,Math.min(e.length-1,Math.round(+j||0))),h=e.splice(d,1)[0];e.splice(g,0,h);return a;}
function N(i,h){var a=c(i);if(!a)return null;var f=b(a),d=a[f],e={},g=(Array.isArray(h)?h:[]).map(function(a){a=Math.floor(+a);if(e[a]||!(a>=0&&a<d.length))return null;e[a]=1;return d[a];}).filter(Boolean);d.forEach(function(b,a){if(!e[a])g.push(b);});a[f]=g;return a;}
function r(a,c){if(!a)return"";var b=(+c||0).toFixed(a.dec);if(a.sep)b=b.replace(/\B(?=(\d{3})+(?!\d))/g,",");return a.pre+b+a.post;}
function y(a,b){if(!a)return"";if(+b>=1)return a.text;return r(a,a.end*k(b));}
function B(i,k,f,j){var g={},a={},c={},b=f==="all";k.forEach(function(d){if(!d.folder)return;c[d.folder]=1;if(b?d.kind!=="data"||j:d.kind===f)a[d.folder]=(a[d.folder]||0)+1;});function e(a){return i.filter(function(b){return b["in"]===a.id;});}
function d(a){return!!c[a.id]||e(a).some(d);}
function h(c){var i=e(c).filter(h).length;if(!i&&!a[c.id]&&(d(c)||(b?c.k==="data"&&!j:c.k!==f)))return false;g[c.id]={docs:a[c.id]||0,subs:i};return true;}
i.forEach(h);return g;}
v.homeplan={folders:B,tiles:O,turn:P,move:F,lead:E,look:m,count:A,at:y,write:r,ease:k,anim:x,kinds:Object.keys(i),KINDS:["data","dashboard","presentation"],turning:{BEAT:s,PER:f,beat:z,per:H,pool:I,next:G,jump:D,index:C},spin:{MAX:j,clean:c,add:J,drop:K,move:M,order:N,id:o,list:b,fig:L}};})();
