
(function(){"use strict";var a=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null};function c(i,h,b){if(!a(i))throw new Error("The bridge (".concat(b.from,"): the old shared name is not there."));var f=Object.keys(h);for(var c=0;c<f.length;c+=1){var name=f[c];if(!b.carried.includes(name)&&!b.dropped.includes(name)){throw new Error("The bridge (".concat(b.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var g=b.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0)});for(var d=0;d<g.length;d+=1)e(i,h,b,g[d]);}
function e(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var b=0;b<c.length;b+=1){var e=d[c[b]];if(!a(e)&&f.where.includes(name))return;if(!a(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,b+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function k(d){var a="portal.assist",c=30,e=40;function b(){try{var b=JSON.parse(d.small().getItem(a)||"null");return b&&typeof b==="object"&&b.docs&&typeof b.docs==="object"?b:{v:1,docs:{}};}catch(a){return{v:1,docs:{}};}}
function g(c){var a=b().docs[c];return Array.isArray(a)?a.filter(function(a){return a&&(a.who==="me"||a.who==="ai")&&(typeof a.text==="string"||a.card);}):[];}
function f(i,h){var f=b();f.v=1;if(h&&h.length)f.docs[i]=h.slice(-e);else delete f.docs[i];var g=Object.keys(f.docs);if(g.length>c)g.map(function(b){var a=f.docs[b];return[b,(a[a.length-1]||{}).at||""];}).sort(function(a,b){return a[1]<b[1]?-1:1;}).slice(0,g.length-c).forEach(function(a){delete f.docs[a[0]];});try{if(Object.keys(f.docs).length)d.small().setItem(a,JSON.stringify(f));else d.small().removeItem(a);}catch(a){}}
return{store:b,talkOf:g,keepTalk:f};}
function b(b){var c="portal.basket";var d=null,a=null,e=null;function g(){var f="";try{f=b.small().getItem(c)||"";}catch(a){f="";}
if(f===d&&a)return{list:a.list.slice(),keep:a.keep};try{a=b.clean(f?JSON.parse(f):null);}catch(c){a=b.clean(null);}
d=f;e={};a.list.forEach(function(a){e[b.sig(a)]=1;});return{list:a.list.slice(),keep:a.keep};}
function f(){var e="";try{e=b.small().getItem(c)||"";}catch(a){e="";}
if(!e)return 0;if(e!==d||!a)g();return a.list.length;}
function h(c){if(!f())return false;var a=b.one(c);return!!a&&!!e[b.sig(a)];}
function i(d){var a=b.clean(d);try{if(a.list.length||a.keep)b.small().setItem(c,JSON.stringify(a));else b.small().removeItem(c);}catch(a){return false;}
try{b.told();}catch(a){}
return true;}
return{KEY:c,read:g,count:f,holds:h,keep:i};}
function j(a){var b="portal.icons-own",c=60,j=/^[uy]-[a-z0-9]+(?:-[a-z0-9]+)*$/,k=/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/,i=/^[MLCZ0-9 .-]+$/;function d(a,b){return typeof a==="string"?a.replace(/[\u0000-\u001f<>]+/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function e(b){if(!b||typeof b!=="object"||typeof b.n!=="string"||b.n.length>a.longest||!j.test(b.n))return null;var c={n:b.n,t:d(b.t,60)||"My icon"};if(typeof b.src==="string"){if(b.src.length>3e5||!k.test(b.src))return null;c.src=b.src;return c;}
if(!Array.isArray(b.s))return null;var e=0;c.s=b.s.slice(0,200).filter(function(a){return Array.isArray(a)&&(a[0]===0||a[0]===1)&&typeof a[1]==="string"&&a[1].length<=6e4&&i.test(a[1])&&(e+=a[1].length)<=12e4;}).map(function(a){return[a[0],a[1]];});return c.s.length?c:null;}
function h(a){return a&&a.n.charAt(0)==="u";}
function f(){try{var d=JSON.parse(a.small().getItem(b)||"{}");return(Array.isArray(d.list)?d.list:[]).map(e).filter(h).slice(0,c);}catch(a){return[];}}
function n(a){return{v:1,list:(a&&Array.isArray(a.list)?a.list:[]).map(e).filter(h).slice(0,c)};}
function g(c){try{a.small().setItem(b,JSON.stringify({v:1,list:c}));return true;}catch(a){return false;}}
function m(h,i){var b=f(),c=b.filter(function(a){return a.n===h;})[0],e=d(i,60);if(!c||!e)return false;c.t=e;g(b);a.again();return true;}
function l(d){var c=f(),b=c.filter(function(a){return a.n!==d;});if(b.length===c.length)return false;g(b);a.again();return true;}
return{KEY:b,MOST:c,oneLine:d,clean:e,list:f,rule:n,put:g,named:m,dropped:l};}
function f(b){var f="portal.ideas",d="portal.ideas.made",a=null,e={};function c(){if(a)return a;var c={};try{c=JSON.parse(b.small().getItem(f)||"{}");}catch(a){c={};}
a=b.rules.cleanKept(c);return a;}
function h(){try{b.small().setItem(f,JSON.stringify(a));}catch(a){}}
function g(){try{var a=JSON.parse(b.visit().getItem(d)||"[]");return Array.isArray(a)?a.filter(function(a){return typeof a==="string";}).slice(0,40):[];}catch(a){return[];}}
function i(c){var a=g();if(a.indexOf(c)<0)a.push(String(c));try{b.visit().setItem(d,JSON.stringify(a));}catch(a){}
delete e[c];}
function k(i,o){var j=(o||[]).map(String),m=j.join(","),f=g(),k=j.length>0&&f.indexOf(i)>=0;if(!k&&e[i]===m)return;e[i]=m;var n=JSON.stringify(a||c()),l=b.rules.meet(a,i,j,k?"made":"");if(k){f.splice(f.indexOf(i),1);try{b.visit().setItem(d,JSON.stringify(f));}catch(a){}}
if(JSON.stringify(l)!==n){a=l;h();}}
function m(e,d){return b.rules.stateOf(a||c(),e,d);}
function j(e,d,f){a=b.rules.mark(a||c(),e,d,f);h();}
function l(f,d,e){return b.rules.shown(a||c(),f,d,e);}
return{made:i,meet:k,state:m,mark:j,shown:l};}
function g(){var a=Object.prototype.hasOwnProperty;function b(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function c(a,b){if(a===b)return true;if(a===void 0||b===void 0)return false;var c=JSON.stringify(a),d=JSON.stringify(b);return c===d||c.length===d.length&&l(a,b);}
function l(c,b){if(c===b)return true;if(typeof c!=="object"||typeof b!=="object"||!c||!b)return JSON.stringify(c)===JSON.stringify(b);var a,e=0,d=0;if(Array.isArray(c)){if(!Array.isArray(b)||c.length!==b.length)return false;for(a=0;a<c.length;a++)if(c[a]!==b[a]&&!l(c[a],b[a]))return false;return true;}
if(Array.isArray(b))return false;for(a in c)if(c[a]!==void 0){e++;if(c[a]!==b[a]&&(b[a]===void 0||!l(c[a],b[a])))return false;}
for(a in b)if(b[a]!==void 0)d++;return e===d;}
function j(b){var a={};b.forEach(function(b){a[b]=1;});return a;}
function m(a){return Array.isArray(a)&&a.every(function(a){return typeof a==="string"&&a!=="";})&&Object.keys(j(a)).length===a.length;}
function d(a){return!Array.isArray(a)?"":["id","key"].filter(function(c){return a.every(function(a){return b(a)&&typeof a[c]==="string"&&a[c]!=="";})&&m(a.map(function(a){return a[c];}));})[0]||"";}
function q(q,c,d,s){var g=j(q),h=j(c),i=j(d),f=function(b){return a.call(g,b)&&a.call(h,b)&&a.call(i,b);},p=q.filter(f).join(e);var m=c.filter(f).join(e)!==p,r=d.filter(f).join(e)!==p;var o=function(c){var b=a.call(h,c),d=a.call(i,c);return b&&d?true:b||d?!a.call(g,c)||!!(s&&s(c,b)):false;};var l=m!==r?m:JSON.stringify(c)<=JSON.stringify(d),b=(l?c:d).filter(o),n=l?d:c,k=j(b);n.forEach(function(e,f){if(a.call(k,e)||!o(e))return;var c=f-1,d=-1;while(c>=0&&d<0){d=b.indexOf(n[c]);c--;}
b.splice(d+1,0,e);k[e]=1;});return b;}
function h(i,e,f,g,l){if(c(e,f)||c(f,i))return e;if(c(e,i))return f;l=l||"";if(e===void 0||f===void 0){if(g)g.both=(g.both||0)+1;return e===void 0?f:e;}
var r=!!g&&!!g.one&&g.one(l);if(!r&&b(e)&&b(f)){var v=b(i)?i:{},u={};Object.keys(e).concat(Object.keys(f).filter(function(b){return!a.call(e,b);})).forEach(function(a){var b=h(v[a],e[a],f[a],g,l+"/"+a);if(b!==void 0)u[a]=b;});return u;}
if(!r&&d(e)&&(d(e)===d(f)||!f.length||!e.length)){var p=e.length?d(e):d(f),t=d(i)===p?i:[],n=function(b){var a={};b.forEach(function(b){a[b[p]]=b;});return a;},s=n(t),j=n(e),k=n(f),o=function(a){return a.map(function(a){return a[p];});};return q(o(t),o(e),o(f),function(a,b){return!c(b?j[a]:k[a],s[a]);}).map(function(b){return a.call(j,b)&&a.call(k,b)?h(s[b],j[b],k[b],g,l+"/"+b):a.call(j,b)?j[b]:k[b];});}
if(!r&&m(e)&&m(f))return q(m(i)?i:[],e,f,null);if(g)g.both=(g.both||0)+1;return e;}
function v(f,d,g){var m={both:0},j={},o={},l,i,n=false,p=function(a){return a===void 0?void 0:JSON.stringify(a);},k=function(a){return a===void 0?void 0:JSON.parse(a);};f=f||{p:{},r:""};[f,d,g].forEach(function(a){Object.keys(a.p).forEach(function(a){o[a]=1;});});if(d.r.charAt(0)==="!"||g.r.charAt(0)==="!"||f.r.charAt(0)==="!")return{pic:d,both:c(d,g)?0:1};Object.keys(o).forEach(function(c){var e=f.p[c],a=d.p[c],b=g.p[c],i=a===b||b===e?a:a===e?b:p(h(k(e),k(a),k(b),m));if(i!==void 0)j[c]=i;});l=d.r===g.r||g.r===f.r?d.r:d.r===f.r?g.r:p(h(k(f.r||"{}"),k(d.r),k(g.r),m));i=JSON.parse(l);Object.keys(i).forEach(function(d){var c=i[d];if(!b(c)||!Array.isArray(c.objs))return;var f={},g=c.objs.filter(function(b){if(!a.call(j,d+"/"+b)||f[b])return false;f[b]=1;return true;});Object.keys(j).forEach(function(a){if(a.indexOf(d+"/")===0&&!f[a.slice(d.length+1)]){g.push(a.slice(d.length+1));f[a.slice(d.length+1)]=1;}});if(g.join(e)!==c.objs.join(e)){c.objs=g;n=true;}});Object.keys(j).forEach(function(a){var c=a.slice(0,a.indexOf("/"));if(!b(i[c])||!Array.isArray(i[c].objs))delete j[a];});return{pic:{p:j,r:n?JSON.stringify(i):l},both:m.both};}
function f(a,b){a=a||null;b=b||null;if(a===b)return true;if(!a||!b||typeof a!=="object"||typeof b!=="object")return false;if(typeof a.src==="string"||typeof b.src==="string")return a.src===b.src&&a.name===b.name;var d=a.raw,e=b.raw,c;if(d&&e&&typeof d.length==="number"){if(a.name!==b.name||d.length!==e.length)return false;for(c=0;c<d.length;c++)if(d[c]!==e[c])return false;return true;}
return JSON.stringify(a)===JSON.stringify(b);}
function w(a,b){var c=function(a){return Array.isArray(a)?a:[a];};a=a||{};b=b||{};return Object.keys(a).concat(Object.keys(b)).every(function(e){if(e==="when"||e==="hero"||e==="template")return true;var g=c(a[e]),h=c(b[e]);for(var d=0;d<Math.max(g.length,h.length);d++)if(!f(g[d],h[d]))return false;return true;});}
function u(d,b,c,l){var k=l&&l.most||8,h={},g={},e={},i=0,j={};d=d||{};b=b||{};c=c||{};Object.keys(b).concat(Object.keys(c)).forEach(function(l){if(a.call(j,l))return;j[l]=1;if(l==="when")return;if(Array.isArray(d[l])||Array.isArray(b[l])||Array.isArray(c[l])){var r=Array.isArray(d[l])?d[l]:[],p=Array.isArray(b[l])?b[l]:[],q=Array.isArray(c[l])?c[l]:[],n=[],t=[],m,o,u=Math.max(p.length,q.length);for(m=0;m<u;m++){if(f(p[m],q[m])||f(q[m],r[m]))n[m]=p[m]||null;else if(f(p[m],r[m])||!p[m])n[m]=q[m]||null;else if(!q[m])n[m]=p[m];else{n[m]=q[m];t.push(m);}}
t.forEach(function(a){for(o=0;o<n.length;o++)if(f(n[o],p[a]))break;if(o===n.length)for(o=0;o<n.length&&n[o];o++);if(o<k){n[o]=p[a];(g[l]=g[l]||{})[a]=o;}else(e[l]=e[l]||[]).push(a);});if(n.length)h[l]=n;return;}
var s=f(b[l],c[l])||f(c[l],d[l])?b[l]:f(b[l],d[l])?c[l]:(i++,b[l]||c[l]);if(s)h[l]=s;});return{rec:h,moved:g,full:e,both:i};}
function i(a,b){return a===b||a!==void 0&&b!==void 0&&l(a,b);}
function g(c,e){if(d(c)&&d(e)&&(d(c)===d(e)||!c.length||!e.length)){var f=c.length?d(c):d(e),g={},h={},j=function(b){return function(c){var d={};d[f]=c[f];return a.call(b,c[f])&&i(b[c[f]],c)?d:c;};};c.forEach(function(a){h[a[f]]=a;});e.forEach(function(a){g[a[f]]=a;});return[c.map(j(g)),e.map(j(h))];}
if(b(c)&&b(e)){var k={},l={};Object.keys(c).forEach(function(a){if(!i(c[a],e[a]))k[a]=c[a];});Object.keys(e).forEach(function(a){if(!i(c[a],e[a]))l[a]=e[a];});return[k,l];}
return[c,e];}
var e=String.fromCharCode(1),o=String.fromCharCode(2),s=1e3;function k(e){var c=2166136261,a=2538058380,b,d;for(b=0;b<e.length;b++){d=e.charCodeAt(b);c=Math.imul(c^d,16777619);a=Math.imul(a^d,1540483477);a^=a>>>15;}
return(c>>>0).toString(36)+(a>>>0).toString(36)+"."+e.length.toString(36);}
function n(a){if(Array.isArray(a))return a.map(n);if(!b(a))return a;var c={};Object.keys(a).sort().forEach(function(b){c[b]=n(a[b]);});return c;}
function p(b,c){var d=JSON.stringify(b),a;if(!d||d.length<s)return b;a={};if(c)a[c]=b[c];a[o]=k(JSON.stringify(n(b)));return a;}
function t(c,h){function f(g,j,o,top){var l,m,c;if(!h(o)&&b(g)&&b(j)){l={};m={};if(!top)l[e]=m[e]=1;Object.keys(g).forEach(function(b){if(i(g[b],j[b]))return;if(!a.call(j,b)){l[b]=p(g[b]);return;}
var c=f(g[b],j[b],o+"/"+b);l[b]=c[0];m[b]=c[1];});Object.keys(j).forEach(function(b){if(!a.call(g,b))m[b]=j[b];});return[l,m];}
c=!h(o)&&d(g);if(c&&d(j)===c){var n={},q={},k={};j.forEach(function(a){n[a[c]]=a;});g.forEach(function(a){q[a[c]]=a;});g.forEach(function(j){var d=j[c],h,g;if(!a.call(n,d)){k[d]=[p(j,c)];return;}
if(i(j,n[d])){h={};h[c]=d;if(!top)h[e]=1;k[d]=[h,h];return;}
g=f(j,n[d],o+"/"+d);if(b(g[0]))g[0][c]=d;if(b(g[1]))g[1][c]=d;k[d]=g;});return[g.map(function(a){return k[a[c]][0];}),j.map(function(b){return a.call(q,b[c])?k[b[c]][1]:b;})];}
return[p(g),j];}
var g=f(c[0],c[1],"",true);if(c[2])g.push(c[2]);return g;}
function r(f,m){var j=true,i=function(d,c){return d.map(function(d){return b(d)&&a.call(d,c)?d[c]:void 0;});},g=function(a,d,c){return a.map(function(a){return Array.isArray(a)?a.filter(function(a){return b(a)&&a[d]===c;})[0]:void 0;});};function c(c,e){if(!b(c)||!a.call(c,o))return c;var d=e.filter(function(a){return a!==void 0&&k(JSON.stringify(n(a)))===c[o];})[0];return d===void 0?c:d;}
function h(k,l,m,top){if(b(k)&&b(l)&&(top||a.call(l,e))){var q=top?null:m.filter(b)[0],o={},p={};if(!top&&!q){j=false;return[k,l];}
Object.keys(k).forEach(function(b){if(b!==e&&!a.call(l,b))o[b]=c(k[b],i(m,b));});Object.keys(l).forEach(function(b){if(b===e)return;if(!a.call(k,b)){p[b]=l[b];return;}
var c=h(k[b],l[b],i(m,b));o[b]=c[0];p[b]=c[1];});if(q)Object.keys(q).forEach(function(b){if(!a.call(k,b)&&!a.call(l,b))o[b]=p[b]=q[b];});return[o,p];}
var f=d(k);if(f&&d(l)===f){var n={},r={},s={},t=function(b){return a.call(b,e)&&Object.keys(b).length===2;};l.forEach(function(a){n[a[f]]=a;});k.forEach(function(d){var c=d[f];if(t(d)&&a.call(n,c)&&t(n[c])&&!g(m,f,c).filter(b).length)s[c]=1;});k=k.filter(function(b){return!a.call(s,b[f]);}).map(function(e){var b=e[f],d;if(!a.call(n,b))return c(e,g(m,f,b));d=h(e,n[b],g(m,f,b));r[b]=d[1];return d[0];});return[k,l.filter(function(b){return!a.call(s,b[f]);}).map(function(b){return a.call(r,b[f])?r[b[f]]:b;})];}
return[c(k,m),l];}
var l=h(f[0],f[1],m,true);if(f[2])l.push(f[2]);return j?l:null;}
function x(d){var e={},n={},i=d.me,G=12,m=[],x=false;function p(a,d){if(d!==void 0&&(!d||d.length<1e5))return a;if(Array.isArray(a))a.forEach(function(c,b){a[b]=p(c);});else if(b(a))Object.keys(a).forEach(function(b){a[b]=p(a[b]);});else if(typeof a==="string"&&a.length>s){for(var c=m.length-1;c>=0;c--)if(m[c].length===a.length&&m[c]===a)return m[c];m.push(a);if(m.length>60)m.shift();}
return a;}
function P(a){return a.o.one||function(){return false;};}
function R(){if(x)return false;x=true;var a=false,b={};try{Object.keys(e).concat(Object.keys(n)).forEach(function(g){if(b[g])return;b[g]=1;var f=d.mark(g),e=d.get(f),c=e&&e.length>300?q(e):null;if(!c||!Array.isArray(c[2]))return;c[2]=1;try{d.set(f,JSON.stringify(c));a=true;}catch(a){}});}finally{x=false;}
return a;}
function U(a){a.pre={v:a.v,seen:a.seen,even:a.even,text:a.text};a.did=null;}
function Q(g){var b=a.call(e,g)?e[g]:null,f=b&&!b.busy?b.pre:null,c;if(!f)return;c=b.did;b.pre=b.did=null;b.v=b.held=f.v;b.seen=f.seen;b.text=d.get(g);b.even=f.even&&b.text===f.text;b.no=false;if(c)v(b,[c[1],c[0]].concat(c[2]?[c[2]]:[]),b.text==null?"":b.text);}
function f(a){try{return JSON.parse(a||"null");}catch(a){return null;}}
function q(c){var a=f(c);return Array.isArray(a)&&a.length===8&&b(a[4])?a:null;}
function j(b,c){if(!a.call(e,b)&&a.call(n,b))E(b,c===void 0?d.get(b):c,n[b]);return a.call(e,b)?e[b]:null;}
function l(l,m,k){var g=k[2]?Object.assign(l.as,k[2]):l.as,d=k[0],e=k[1],i=b(d)&&b(e)&&b(m)?Object.keys(g).filter(function(b){return a.call(d,b)||a.call(e,b);}):[],j=function(c){var b=Object.assign({},c);i.forEach(function(c){if(!a.call(b,c))b[c]=g[c];});return b;},f;if(!i.length)return h(d,e,m,{one:l.o.one});f=Object.assign({},h(j(d),j(e),j(m),{one:l.o.one}));i.forEach(function(a){if(c(f[a],g[a]))delete f[a];});return f;}
function u(a,b,c){if(!(a.vv[b]>=c))a.vv[b]=c;a.vq=a.vq.filter(function(a){return a!==b;}).concat([b]);}
function C(a){var b={};a.vq.slice(-G).forEach(function(c){if(!a.young||c===i)b[c]=a.vv[c];});return b;}
function D(a,e,c,b,d){a.log.push([e,c,b,d||0]);if(a.log.length>80)a.log.shift();}
function v(a,b,f){var e=a.vv[i]||0,c;a.n++;if(b){p(b,f);a.mine.push([a.n,b]);if(a.mine.length>40)a.c=l(a,a.c,a.mine.shift()[1]);u(a,i,a.n);D(a,i,a.n,b,e);}
c=[i,a.n,b?a.o.direct?t(b,P(a)):b:0,k(f),C(a),e,a.young?1:0,d.now?d.now():0];try{d.set(a.mark,JSON.stringify(c));}catch(e){c[2]=b?1:0;try{d.set(a.mark,JSON.stringify(c));}catch(a){}}}
function o(a,g){var f=a.o.plain?a.v:a.o.now(),e=JSON.stringify(c(f,a.v)?f:a.v),b=true;v(a,g,e);a.busy=true;try{d.set(a.name,e);a.text=e;a.even=true;}catch(a){b=false;}
a.busy=false;a.no=!b;return b;}
function y(h,b,i){var a=j(h);if(!a||a.busy)return;U(a);if(a.o.direct)return H(a,b,i);a.away=false;var d=a.o.clean(f(b)),e=c(d,a.v)?null:g(a.v,d);a.v=d;a.did=e;v(a,e,b==null?"":b);a.text=b;a.no=false;}
function H(e,k,r){var o=r?r():d.get(e.name),p=e.even&&!e.away&&o!=null&&o===e.text,j=p||e.away||e.o.plain&&o==null?e.v:e.o.clean(f(e.o.plain?o:e.seen)),h=e.o.clean(f(k)),q=h,m=e.first,i;e.first=null;if(e.hand&&!e.away){j=e.v;p=false;}
e.hand=false;if(m&&b(j)&&b(h))Object.keys(m).forEach(function(b){e.as[b]=m[b];if(a.call(j,b)===a.call(h,b))return;p=false;if(a.call(h,b)){j=Object.assign({},j);j[b]=m[b];}else{h=Object.assign({},h);h[b]=m[b];}});i=(p?k===o:c(h,j))?null:g(j,h);var n=k;e.away=false;if(i&&m)i[2]=m;if(!i&&e.text===k&&!e.no)return void 0;if(i&&j===e.v&&h===q)e.v=h;else{if(i)e.v=l(e,e.v,i);if(k!=null&&!c(e.v,q))n=JSON.stringify(e.v);}
e.did=i;e.held=e.v;v(e,i,n==null?"":n);e.text=n;e.no=false;e.even=true;e.seen=e.o.whole&&n===k&&k!=null?k:S(e);return n===k?void 0:n;}
function K(b){var a=j(b);if(!a||a.away||!a.o.direct)return null;a.hand=true;return a.v;}
function N(b){var a=j(b);return a&&!a.away&&a.o.direct?a.v:null;}
function I(c,b){var a=j(c);if(a)a.first=b;}
function J(a){if(a!=null)j(a);Object.keys(e).forEach(function(b){if((a==null||b===a)&&!e[b].busy)e[b].away=true;});}
function T(){Object.keys(e).forEach(function(b){var a=e[b],c;if(!a.away)return;a.away=false;if(d.get(b)!=null)return;if(a.o.direct){y(b,null);return;}
c=JSON.stringify(a.o.clean(null));y(b,c);a.busy=true;try{d.set(b,c);}catch(a){}
a.busy=false;});}
function S(a){return a.o.plain?null:JSON.stringify(a.o.now());}
function z(a){if(a.o.plain){var j=a.held;a.held=a.v;return!c(j,a.v);}
var h=a.o.now(),i=JSON.stringify(h),e=i===a.seen?null:g(f(a.seen),h),d=a.v,b;if(a.o.hold){b=a.o.hold(d,h);if(!c(b,d)){a.due=g(d,b);a.v=d=b;}}
b=e?l(a,d,e):d;a.o.take(a.o.direct?JSON.parse(JSON.stringify(b)):b);a.seen=JSON.stringify(e?a.o.held(d):a.o.now());return JSON.stringify(a.o.now())!==i;}
function A(b){var a=b.due;b.due=null;if(a)o(b,a);}
function w(a){a.v=a.mine.reduce(function(b,c){return l(a,b,c[1]);},a.c);}
function O(e){var a=j(e);if(!a)return false;var d=a.o.now(),c=JSON.stringify(d);if(c===a.seen)return a.no?o(a,null):true;var b=g(f(a.seen),d);a.v=l(a,a.v,b);a.seen=c;return o(a,b);}
function F(a,c){a.even=false;a.c=l(a,a.c,c);w(a);var b=z(a);A(a);return b;}
function L(name,f,g){var c=Object.keys(n).filter(function(b){return n[b].plain&&!a.call(e,b)&&(b===name||d.mark(b)===name);}).length>0,b=M(name,f,g);return c&&b!==null?true:b;}
function M(name,y,v){var b=null,h,H,x=null;Object.keys(n).forEach(function(a){if(d.mark(a)===name)j(a);});Object.keys(e).forEach(function(a){if(e[a].mark===name)b=e[a];});if(b){h=q(y);H=q(v);if(!h||h[0]===i)return null;if(h[2]===1&&b.vv[h[0]]>=h[1])return null;if(b.o.direct&&Array.isArray(h[2])){var M=r(h[2],[b.v,b.c,b.as])||r(h[2],[b.v,b.c,b.as,b.o.clean(f(b.text))]);h[2]=M?p(M,b.text):1;}
if(H&&H[0]===i)while(b.mine.length&&b.mine[0][0]<=H[1])b.c=l(b,b.c,b.mine.shift()[1]);B(b.said,b.sq,h[3],h,40);if(Array.isArray(h[2])){u(b,h[0],h[1]);D(b,h[0],h[1],h[2],h[5]);x=F(b,h[2]);}
return x;}
b=j(name,v===void 0?null:v);if(!b)return null;if(typeof y!=="string"||f(y)===null)return false;var E=k(y),m=a.call(b.said,E)?b.said[E]:null,Q=m?b.sq.indexOf(E):-1;if(Q>=0){b.sq.splice(Q,1);if(b.sq.indexOf(E)<0)delete b.said[E];}
var s=b.o.clean(f(y)),P=b.text;b.text=y;b.even=false;x=false;if(!m&&b.o.direct)return V(b,g(b.o.clean(f(typeof v==="string"?v:P)),s),s);if(!m)return c(s,b.v)?false:F(b,g(b.o.clean(f(typeof v==="string"?v:P)),s));var t=m[4],L=C(b),O=function(b,a){return t[b]>=a;},J=Object.keys(L).some(function(a){return!O(a,L[a]);}),R=Object.keys(t).some(function(a){return!(b.vv[a]>=t[a]);}),I=!c(s,b.v),N=m[0]<i;if(m[6]?b.young&&I&&N:R||b.young||I&&!J&&N){var K=b.log.filter(function(a){return!O(a[0],a[1]);}),G={};K.forEach(function(b){if(!a.call(G,b[0]))G[b[0]]=b;});b.young=!!m[6]||Object.keys(G).some(function(a){return a!==i&&G[a][3]>(t[a]||0);});b.c=K.filter(function(a){return a[0]!==i;}).reduce(function(a,c){return l(b,a,c[2]);},s);b.mine=K.filter(function(a){return a[0]===i;}).map(function(a){return[a[1],a[2]];});w(b);Object.keys(t).forEach(function(a){u(b,a,Math.max(t[a],b.vv[a]||0));});x=z(b);A(b);}else if(I)J=true;else b.even=true;if(J)o(b,null);return x;}
function V(a,e,g){a.even=false;a.c=l(a,a.c,e);w(a);a.v=a.log.reduce(function(c,b){return h(b[2][0],c,b[2][1],{one:a.o.one});},a.v);a.c=a.v;a.mine=[];var b=z(a);if(!c(a.v,g)||!c(a.o.clean(f(d.get(a.name))),a.v))o(a,null);return b;}
function B(c,b,a,e,d){c[a]=e;b.push(a);if(b.length>d){a=b.shift();if(b.indexOf(a)<0)delete c[a];}}
function E(j,g,b){b=Object.assign({held:function(a){return b.clean(a);}},b);var h=b.clean(f(g)),i=d.mark(j),m=d.get(i),a=q(m),l=!a||a[3]===k(g==null?"":g)||!!d.now&&d.now()-a[7]>1e4&&(a=null,true);var c=e[j]={name:j,mark:i,n:0,o:b,v:h,c:h,mine:[],seen:b.plain?null:JSON.stringify(b.now()),text:g,held:h,vv:{},vq:[],log:[],as:{},said:{},sq:[],even:true,young:!l||!!(a&&a[6]),no:false,due:null,busy:false,away:false};if(a&&l)Object.keys(a[4]).forEach(function(b){u(c,b,a[4][b]);});else if(a)B(c.said,c.sq,a[3],a,40);}
function W(b,a){n[b]=Object.assign({clean:function(a){return a==null?{}:a;}},a,{direct:true,plain:!(a&&a.now)});if(a&&a.now)j(b);}
return{open:E,way:W,value:function(b){var a=j(b);return a?a.v:null;},keep:O,hear:L,over:y,gone:J,settle:T,room:R,refused:Q,from:I,hand:K,holds:N,text:function(b){var a=j(b);return a&&!a.no?a.text:null;}};}
return{three:h,wire:t,whole:r,order:q,pictures:v,files:u,sameFile:f,sameFiles:w,same:c,change:g,tabs:x};}
function h(d){var g="portal.left",j=200,k=4e5;function a(b){try{var a=JSON.parse(b().getItem(g)||"{}");return a&&typeof a==="object"&&!Array.isArray(a)?a:{};}catch(a){return{};}}
var e=d.tab,b=d.own;function c(e,f,h){var b=a(e),c,d;delete b[f];if(h)b[f]=h;c=Object.keys(b);while(c.length>j)delete b[c.shift()];d=JSON.stringify(b);while(d.length>k&&c.length>1){delete b[c.shift()];d=JSON.stringify(b);}
try{if(c.length)e().setItem(g,d);else e().removeItem(g);}catch(a){}}
function h(b,a){return Object.assign({},b,{p:a.p||b.p||"",d:a.d});}
function m(b,c){var a={};[["f","f"],["f","l"],["t","t"],["w","w"],["w","n"],["c","c"]].forEach(function(d){if(c.indexOf(d[0])>=0&&b[d[1]]!==void 0)a[d[1]]=b[d[1]];});return a;}
function i(a){var b=d.link().clean(a),c=a&&typeof a.d==="string"&&/^[ftwc]{1,4}$/.test(a.d)?a.d:"";if(!b||!c)return null;b.p=typeof a.p==="string"?a.p.slice(0,80):"";return{v:b,d:c};}
var f={};function l(c){return!!f[c]&&JSON.stringify(a(b)[c])===f[c];}
return{hand:d.hand,read:function(d){var f=Object.prototype.hasOwnProperty,c=a(e);if(f.call(c,d))return i(c[d]);c=a(b);return f.call(c,d)?i(c[d]):null;},keep:function(i,g,j){if(!g||!g.v)return;c(e,i,h(g.v,g));if(j||l(i)){c(b,i,h(m(g.v,g.d),g));f[i]=JSON.stringify(a(b)[i]);}
d.link().behind();},stands:function(b,a){c(e,b,a?h(a.v,a):{});},drop:function(a,d){c(b,a,null);if(d)c(e,a,null);}};}
function d(a){var h=a.file,f=a.text,k=a.placed;var d="portal.shelf",g=7,j={source:30},c=864e5;function i(b){b=b&&typeof b==="object"&&!Array.isArray(b)?b:{};var d={};function c(b){return(Array.isArray(b)?b:[]).filter(function(a){return a&&typeof a==="object"&&k.test(String(a.key))&&!d[a.key]&&a.doc&&typeof a.doc==="object"&&!Array.isArray(a.doc)&&(d[a.key]=1);}).map(function(b){var d=a.read(b.when),c=Math.floor(+b.days);return Object.assign({key:String(b.key),kind:f(b.kind,24),name:f(b.name,120),note:f(b.note,120),when:a.written(isNaN(d)?a.now():d),doc:b.doc},c>0&&c<=365?{days:c}:null);});}
return{v:1,archived:c(b.archived),deleted:c(b.deleted)};}
function b(a){a=a||{};return a.days||j[a.kind]||g;}
function l(){var b;try{b=a.small().getItem(d);}catch(a){b=null;}
try{return JSON.parse(b);}catch(a){return null;}}
var e={days:g,daysOf:function(a){return b({kind:a});},term:b,read:function(){return i(h?null:l());},keep:function(b){if(h)return false;b=i(b);try{if(b.archived.length||b.deleted.length)a.small().setItem(d,JSON.stringify(b));else a.small().removeItem(d);return true;}catch(a){return false;}},left:function(e,f){var d=a.read((e||{}).when);return isNaN(d)?0:Math.max(0,Math.ceil((d+b(e)*c-(f==null?a.now():+f))/c));},sweep:function(g){var d=e.read(),h=g==null?a.now():+g,f=d.deleted.filter(function(d){return a.read(d.when)+b(d)*c<=h;});if(!f.length)return[];d.deleted=d.deleted.filter(function(a){return f.indexOf(a)<0;});return e.keep(d)?f:[];}};return e;}
function l(c){var h=1,q="portal.workspace",n="portal.workspace",g=/^(portal\.|portal-)/;var o=[["company","portal.company"],["admin","portal.admin"],["site","portal.site"],["themes","portal.themes"],["pages","portal.pages"],["slides","portal.slides"],["canvas","portal.canvas"],["layouts","portal.slide-layouts"],["decks","portal.decks"],["shelf","portal.shelf"],["templates","portal.templates"],["conversations","portal.assist"],["arrangements","portal.widgets"],["measures","portal.measures"],["filters","portal.saved-filters"],["bookmarks","portal.bookmarks"],["labels","portal-labels"],["show","portal.show"],["notes","portal.notes"],["story","portal.story"],["actions","portal.actions"],["activity","portal.trail"],["slideviews","portal.slide-views"],["settings.text","portal-prefs"],["settings.face","portal-theme"],["settings.language","portal.lang"]];var e=function(a){return!!E[a]||/-by$/.test(a);},E={"portal-normal":1,"portal.file-notes":1,"portal-whole":1,"portal.apart":1,"portal.workspace":1,"portal.bm-go":1,"portal.wall":1,"portal.presenter":1,"portal.recent":1,"portal.tpl-company":1,"portal.editor":1,"portal.icon-last":1,"portal.panel":1,"portal.quick":1,"portal.sums":1,"portal.offers":1,"portal.colour-last":1,"portal.dividers":1,"portal.watch":1,"portal.drive-keep":1,"portal.mine":1,"portal.canvas-db":1,"portal.canvas-new":1,"portal.saveas-said":1,"portal.unsaved":1,"portal.bringing":1,"portal.left":1};var p=/^(slide-[a-z0-9]{1,40}|deck-[a-z0-9]{1,40}|page-[a-z0-9]{1,40}|data-[a-z0-9]{1,40})$/,D=/^(data|dashboard|presentation)$/,r=48;function a(c,b){try{var a=JSON.parse(c);return a==null?b:a;}catch(a){return b;}}
function v(){var a="";while(a.length<8)a+=c.chance().toString(36).slice(2);return a.slice(0,8).replace(/[^a-z0-9]/g,"a");}
function l(a,b){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b);}
function J(b,c){var a={};return(Array.isArray(b)?b:[]).map(String).filter(function(b){return/^[a-z0-9][a-z0-9-]{0,39}$/.test(b)&&!a[b]&&(a[b]=1);}).slice(0,c);}
function k(a){a=a&&typeof a==="object"&&!Array.isArray(a)?a:{};var b=a.sections&&typeof a.sections==="object"?a.sections:{},j={},i={};var g=(Array.isArray(b.own)?b.own:[]).filter(function(a){return a&&/^sec-[a-z0-9]{4,12}$/.test(String(a.id))&&!j[a.id]&&(j[a.id]=1);}).slice(0,r).map(function(a){var b={id:String(a.id),name:l(a.name,60)||"New section",ask:l(a.ask,160)},c=String(a.c||"");if(/^#[0-9a-fA-F]{6}$/.test(c))b.c=c.toUpperCase();if(/^sec-[a-z0-9]{4,12}$/.test(String(a["in"]||"")))b["in"]=String(a["in"]);if(D.test(String(a.k||"")))b.k=String(a.k);return b;});var e={};g.forEach(function(a){e[a.id]=a;});g.forEach(function(b){if(!b["in"])return;var a=b["in"],d=0,c={};c[b.id]=1;while(a){if(!e[a]||c[a]||++d>6){delete b["in"];return;}
c[a]=1;a=e[a]["in"];}});Object.keys(b.place&&typeof b.place==="object"?b.place:{}).slice(0,400).forEach(function(a){var c=String(b.place[a]);if(p.test(a)&&/^[a-z0-9][a-z0-9-]{0,39}$/.test(c))i[a]=c;});var d={};Object.keys(b.file&&typeof b.file==="object"&&!Array.isArray(b.file)?b.file:{}).slice(0,400).forEach(function(c){var a=String(b.file[c]);if(p.test(c)&&(a==="none"||/^sec-[a-z0-9]{4,12}$/.test(a)))d[c]=a;});var f={order:J(b.order,60),own:g,hidden:[],place:i};if(Object.keys(d).length)f.file=d;if(b.fv===1)f.fv=1;return{v:h,id:typeof a.id==="string"&&a.id!=="undefined"&&/^[a-z0-9]{6,16}$/.test(a.id)?a.id:v(),name:l(a.name,80),made:typeof a.made==="string"?a.made.slice(0,30):c.written(),changed:typeof a.changed==="string"?a.changed.slice(0,30):"",sections:f};}
function B(c){var b=a(c,void 0);return b===void 0||typeof b==="number"||typeof b==="boolean"?c:b;}
function O(a){return typeof a==="string"?a:JSON.stringify(a);}
function x(a){return a==="company"||a.indexOf("company|")===0||/^theme:[a-z0-9]{1,40}$/.test(a)||/^tpl:[a-z0-9-]{1,60}$/.test(a)||/^deckend:(cover|closing)-[a-z0-9]{4,12}$/.test(a);}
function I(d,f,b){var a={kind:n,v:h,id:b.id,name:b.name,made:b.made,changed:b.changed,when:c.written(),app:c.product(),sections:JSON.parse(JSON.stringify(b.sections)),settings:{},datasets:{},files:{},more:{}},e={};o.forEach(function(b){if(d[b[1]]==null)return;e[b[1]]=1;var c=b[0].split(".");if(c.length===2)a[c[0]][c[1]]=B(d[b[1]]);else a[b[0]]=B(d[b[1]]);});Object.keys(d).sort().forEach(function(b){if(!e[b])a.more[b]=d[b];});Object.keys(f||{}).sort().forEach(function(b){(x(b)?a.files:a.datasets)[b]=f[b];});return a;}
var z=c.renamed||function(a){return typeof a!=="string"||a.indexOf("dtc-")!==0?a:a==="dtc-portal:flow"?"portal.flow":a.indexOf("dtc-portal:")===0?"portal.edit:"+a.slice(11):"portal."+a.slice(4);};function s(b){if(!b||typeof b!=="object"||Array.isArray(b))return null;var c={},d={};if(b.kind==="portal.backup"||b.kind==="dtc-backup"){if(!b.local||typeof b.local!=="object"||Array.isArray(b.local)||!b.kept||typeof b.kept!=="object"||Array.isArray(b.kept))return null;Object.keys(b.local).forEach(function(d){var a=z(d);if(g.test(a)&&!e(a)&&typeof b.local[d]==="string"&&(c[a]==null||d===a))c[a]=b.local[d];});return{local:c,kept:b.kept,head:k(a(b.local[q]||b.local["dtc-workspace"],null)),when:b.when};}
if(b.kind!==n&&b.kind!=="dtc-workspace"||typeof b.v!=="number"||b.v>h)return null;o.forEach(function(d){var a=d[0].split("."),e=a.length===2?(b[a[0]]||{})[a[1]]:b[d[0]];if(e!=null)c[d[1]]=O(e);});Object.keys(b.more&&typeof b.more==="object"?b.more:{}).forEach(function(d){var a=z(d);if(g.test(a)&&!e(a)&&typeof b.more[d]==="string"&&c[a]==null)c[a]=b.more[d];});[b.datasets,b.files].forEach(function(a){Object.keys(a&&typeof a==="object"&&!Array.isArray(a)?a:{}).forEach(function(b){d[b]=a[b];});});return{local:c,kept:d,head:k({id:b.id,name:b.name,made:b.made,changed:b.changed,sections:b.sections}),when:b.when};}
var C=64,m={"__proto__":1,"constructor":1,"prototype":1};function G(a){return typeof ArrayBuffer!=="undefined"&&(a instanceof ArrayBuffer||ArrayBuffer.isView(a))||typeof Blob!=="undefined"&&a instanceof Blob;}
function j(a,d,b){if(a===null||typeof a==="string"||typeof a==="boolean")return a;if(typeof a==="number"){if(isFinite(a))return a;b.out++;return void 0;}
if(typeof a!=="object"){b.out++;return void 0;}
if(G(a))return a;if(d>C){b.out++;return void 0;}
if(Array.isArray(a)){for(var c=0;c<a.length;c++){var e=j(a[c],d+1,b);a[c]=e===void 0?null:e;}
return a;}
Object.keys(a).forEach(function(c){if(m[c]){delete a[c];b.out++;return;}
var e=j(a[c],d+1,b);if(e===void 0)delete a[c];else a[c]=e;});if(Object.prototype.hasOwnProperty.call(a,"__proto__")){delete a.__proto__;b.out++;}
return a;}
function t(c,d,e,name){for(var b=0;c&&b<c.length;b++){var a;try{a=c[b](d,name);}catch(b){a=void 0;}
if(a===void 0){e.out++;return void 0;}
d=a;}
return d;}
function H(a){if(!a||typeof a!=="object")return null;var d=c.rules(),b={out:0},f={},l={},i=a.local&&typeof a.local==="object"?a.local:{},h=a.kept&&typeof a.kept==="object"?a.kept:{};Object.keys(i).forEach(function(c){var h=i[c];if(typeof h!=="string"||!g.test(c)||e(c)){b.out++;return;}
var a;try{a=JSON.parse(h);}catch(a){if(h.indexOf("<")<0)f[c]=h;else b.out++;return;}
if(typeof a==="string"&&a.indexOf("<")>=0){b.out++;return;}
if(a===null||typeof a!=="object"){if(!d[c]){f[c]=h;return;}}else a=j(a,0,b);if(a===void 0)return;if(d[c]){a=t(d[c],a,b,c);if(a===void 0)return;}
f[c]=JSON.stringify(a);});Object.keys(h).forEach(function(c){if(m[c]){b.out++;return;}
var a=j(h[c],0,b);if(a===void 0)return;a=t(d[x(c)?"@files":"@data"],a,b,c);if(a!==void 0)l[c]=a;});return{local:f,kept:l,head:k(a.head),when:a.when,out:b.out};}
function i(a,b){a=String(a);return b.some(function(b){return a===b||a.slice(-b.length-1)==="-"+b||a.slice(-b.length-1)===":"+b;});}
function d(a,c,b,e){if(Array.isArray(a))return a.filter(function(a){var b=a&&typeof a==="object"&&typeof a.id==="string"?a.id:null;if(b!=null&&c.indexOf(b)>=0){e.push(a);return false;}
return true;}).map(function(a){return b<1&&a&&typeof a==="object"?d(a,c,b+1,e):a;});if(!a||typeof a!=="object")return a;var f={};Object.keys(a).forEach(function(g){if(i(g,c)){var h={};h[g]=a[g];e.push(h);}else f[g]=b<1&&a[g]&&typeof a[g]==="object"?d(a[g],c,b+1,e):a[g];});return f;}
function b(a){return Array.isArray(a)?"["+a.map(b).join(",")+"]":a&&typeof a==="object"?"{"+Object.keys(a).sort().filter(function(a){return a!=="seen";}).map(function(c){return JSON.stringify(c)+":"+b(a[c]);}).join(",")+"}":JSON.stringify(a===void 0?null:a);}
function u(e){var a=3735928559,b=1103547991;for(var c=0;c<e.length;c++){var d=e.charCodeAt(c);a=Math.imul(a^d,2654435761);b=Math.imul(b^d,1597334677);}
a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(b>>>0).toString(36)+(a>>>0).toString(36);}
var f={"portal.example":1,"portal.shelf":1};function N(e){var b=e&&e.local&&e.kept?e:s(e);if(!b)return[];var g=function(d){var c=a(b.local[d],null);return Array.isArray(c)?c:[];},h={},c=[];g("portal.decks").forEach(function(a){if(a&&/^[a-z0-9]{1,40}$/.test(String(a.id))){var b=(Array.isArray(a.slides)?a.slides:[]).map(String);b.forEach(function(a){h[a]=1;});c.push({key:"deck-"+a.id,ids:[String(a.id)].concat(b)});}});g("portal.pages").forEach(function(a){if(a&&/^[a-z0-9]{1,40}$/.test(String(a.id)))c.push({key:"page-"+a.id,ids:[String(a.id)]});});g("portal.slides").forEach(function(a){if(a&&/^[a-z0-9]{1,40}$/.test(String(a.id))&&!h[a.id])c.push({key:"slide-"+a.id,ids:[String(a.id)]});});c.forEach(function(c){c.names=Object.keys(b.local).filter(function(g){var e=[];if(!f[g])d(a(b.local[g],null),c.ids,0,e);return e.length>0;}).sort();c.recs=Object.keys(b.kept).filter(function(a){return i(a,c.ids);}).sort();});return c;}
function L(g,h,e){var c={};(h?g.names||[]:Object.keys(e).filter(function(a){return!f[a];}).sort()).forEach(function(h){var f=[];d(a(e[h],null),g.ids,0,f);if(f.length)c[h]=f.map(b).sort();});return c;}
function P(a){return a?String(a.name||"")+"|"+String(a.when||""):"";}
function K(a,c){return Object.keys(a).length||c.some(Boolean)?u(b({parts:a,recs:c})):"";}
function A(a,c,f){if(Array.isArray(a)){var d=a.filter(function(a){return a&&typeof a==="object"&&typeof a.id==="string"&&c.indexOf(a.id)>=0;});return d.length?d:void 0;}
if(!a||typeof a!=="object")return void 0;var e={},b=false;Object.keys(a).forEach(function(d){var g=i(d,c)?a[d]:f<1&&a[d]&&typeof a[d]==="object"?A(a[d],c,f+1):void 0;if(g!==void 0){e[d]=g;b=true;}});return b?e:void 0;}
function M(g,e){var c={},d={};Object.keys(e).sort().forEach(function(h){if(f[h]||h==="portal.mine")return;var i=A(a(e[h],null),g,0);if(i!==void 0){c[h]=JSON.stringify(i);d[h]=b(i);}});return{local:c,mark:Object.keys(c).length?u(b(d)):""};}
function w(a){return a&&typeof a==="object"&&!Array.isArray(a)&&typeof a.id==="string"?a.id:null;}
function y(a,b,d){if(Array.isArray(a)&&Array.isArray(b)){var c={};a.forEach(function(b){var a=w(b);c[a!=null?"#"+a:JSON.stringify(b)]=1;});b.forEach(function(e){var b=w(e),d=b!=null?"#"+b:JSON.stringify(e);if(!c[d]){c[d]=1;a.push(e);}});return a;}
if(a&&b&&typeof a==="object"&&typeof b==="object"&&!Array.isArray(a)&&!Array.isArray(b)){Object.keys(b).forEach(function(c){if(m[c])return;if(!(c in a))a[c]=b[c];else if(d<2)a[c]=y(a[c],b[c],d+1);});return a;}
return a;}
function F(e){var h="portal.themes",g="portal.company",c=a(e.local[h],null),f=a(e.local[g],null),d={};if(c&&typeof c==="object"&&Array.isArray(c.list)){c.list=c.list.map(function(a){if(!a||a.id!==c.def)return a;var b=Object.assign({},a);if(f&&typeof f==="object")b.co=f;d.company="theme:"+a.id;return b;});delete c.def;e.local[h]=JSON.stringify(c);}
delete e.local[g];var b={};Object.keys(e.kept).forEach(function(a){b[d[a]||a]=e.kept[a];});if(d.company&&b.hero&&typeof b.hero==="object"){var i=b[d.company]&&typeof b[d.company]==="object"?b[d.company]:{};i.hero=b.hero;b[d.company]=i;delete b.hero;}
return b;}
return{V:h,KEY:q,KIND:n,OWN:g,PARTS:o,LOCAL:e,PLACED:p,OWN_MAX:r,NO_MARK:f,parse:a,id6:v,text:l,sound:k,doc:I,apart:s,clean:H,ofIds:i,cut:d,pieces:N,parts:L,said:P,markOf:K,pieceOf:M,join:y,beside:F};}
var i={cutKeepingAppAlone:{talkKept:k,basketKept:b,ownIcons:j,ideasLookedAt:f,joinRules:g,leftAsKept:h,workspaceDocument:l,documentsPutAway:d}};c(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},i,{"from":"apps/bridge/src/carried/keeping-app-alone.ts","carried":["cutKeepingAppAlone"],"dropped":[],"where":[]});})();
(function(b){"use strict";var a=b.PORTAL;a.join=a.cutKeepingAppAlone.joinRules();})(typeof window!=="undefined"?window:globalThis);
