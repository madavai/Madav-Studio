
(function(){"use strict";var a=function(a){return(typeof a==="object"||typeof a==="function")&&a!==null};function c(i,h,b){if(!a(i))throw new Error("The bridge (".concat(b.from,"): the old shared name is not there."));var f=Object.keys(h);for(var c=0;c<f.length;c+=1){var name=f[c];if(!b.carried.includes(name)&&!b.dropped.includes(name)){throw new Error("The bridge (".concat(b.from,'): "').concat(name,'" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));}}
var g=b.carried.slice().sort(function(a,b){return a.split(".").length-b.split(".").length||(a<b?-1:a>b?1:0)});for(var e=0;e<g.length;e+=1)d(i,h,b,g[e]);}
function d(i,g,f,name){if(!Object.prototype.hasOwnProperty.call(g,name)||g[name]===void 0){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" is still asked for by an old script, and the moved part does not offer it.'));}
var c=name.split(".");var h=c.pop();var d=i;for(var b=0;b<c.length;b+=1){var e=d[c[b]];if(!a(e)&&f.where.includes(name))return;if(!a(e)){throw new Error("The bridge (".concat(f.from,'): "').concat(name,'" cannot be hung, because "').concat(c.slice(0,b+1).join("."),'" is not there yet. What offers it must stand earlier in the page.'));}
d=e;}
d[h]=g[name];}
function h(d){var a="portal.assist",c=30,e=40;function b(){try{var b=JSON.parse(d.small().getItem(a)||"null");return b&&typeof b==="object"&&b.docs&&typeof b.docs==="object"?b:{v:1,docs:{}};}catch(a){return{v:1,docs:{}};}}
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
function g(a){var b="portal.icons-own",c=60,j=/^[uy]-[a-z0-9]+(?:-[a-z0-9]+)*$/,k=/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/,i=/^[MLCZ0-9 .-]+$/;function d(a,b){return typeof a==="string"?a.replace(/[\u0000-\u001f<>]+/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function e(b){if(!b||typeof b!=="object"||typeof b.n!=="string"||b.n.length>a.longest||!j.test(b.n))return null;var c={n:b.n,t:d(b.t,60)||"My icon"};if(typeof b.src==="string"){if(b.src.length>3e5||!k.test(b.src))return null;c.src=b.src;return c;}
if(!Array.isArray(b.s))return null;var e=0;c.s=b.s.slice(0,200).filter(function(a){return Array.isArray(a)&&(a[0]===0||a[0]===1)&&typeof a[1]==="string"&&a[1].length<=6e4&&i.test(a[1])&&(e+=a[1].length)<=12e4;}).map(function(a){return[a[0],a[1]];});return c.s.length?c:null;}
function h(a){return a&&a.n.charAt(0)==="u";}
function f(){try{var d=JSON.parse(a.small().getItem(b)||"{}");return(Array.isArray(d.list)?d.list:[]).map(e).filter(h).slice(0,c);}catch(a){return[];}}
function n(a){return{v:1,list:(a&&Array.isArray(a.list)?a.list:[]).map(e).filter(h).slice(0,c)};}
function g(c){try{a.small().setItem(b,JSON.stringify({v:1,list:c}));return true;}catch(a){return false;}}
function m(h,i){var b=f(),c=b.filter(function(a){return a.n===h;})[0],e=d(i,60);if(!c||!e)return false;c.t=e;g(b);a.again();return true;}
function l(d){var c=f(),b=c.filter(function(a){return a.n!==d;});if(b.length===c.length)return false;g(b);a.again();return true;}
return{KEY:b,MOST:c,oneLine:d,clean:e,list:f,rule:n,put:g,named:m,dropped:l};}
function e(b){var f="portal.ideas",d="portal.ideas.made",a=null,e={};function c(){if(a)return a;var c={};try{c=JSON.parse(b.small().getItem(f)||"{}");}catch(a){c={};}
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
var f={cutKeepingAppAlone:{talkKept:h,basketKept:b,ownIcons:g,ideasLookedAt:e}};c(typeof window!=="undefined"?window.PORTAL=window.PORTAL||{}:globalThis.PORTAL=globalThis.PORTAL||{},f,{"from":"apps/bridge/src/carried/keeping-app-alone.ts","carried":["cutKeepingAppAlone"],"dropped":[],"where":[]});})();
(function(u){"use strict";var v=u.PORTAL=u.PORTAL||{},a=Object.prototype.hasOwnProperty;function b(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function c(a,b){if(a===b)return true;if(a===undefined||b===undefined)return false;var c=JSON.stringify(a),d=JSON.stringify(b);return c===d||(c.length===d.length&&l(a,b));}
function l(c,b){if(c===b)return true;if(typeof c!=="object"||typeof b!=="object"||!c||!b)return JSON.stringify(c)===JSON.stringify(b);var a,e=0,d=0;if(Array.isArray(c)){if(!Array.isArray(b)||c.length!==b.length)return false;for(a=0;a<c.length;a++)if(c[a]!==b[a]&&!l(c[a],b[a]))return false;return true;}
if(Array.isArray(b))return false;for(a in c)if(c[a]!==undefined){e++;if(c[a]!==b[a]&&(b[a]===undefined||!l(c[a],b[a])))return false;}
for(a in b)if(b[a]!==undefined)d++;return e===d;}
function j(b){var a={};b.forEach(function(b){a[b]=1;});return a;}
function m(a){return Array.isArray(a)&&a.every(function(a){return typeof a==="string"&&a!=="";})&&Object.keys(j(a)).length===a.length;}
function d(a){return!Array.isArray(a)?"":["id","key"].filter(function(c){return a.every(function(a){return b(a)&&typeof a[c]==="string"&&a[c]!=="";})&&m(a.map(function(a){return a[c];}));})[0]||"";}
function q(p,c,d,r){var f=j(p),g=j(c),h=j(d),e=function(b){return a.call(f,b)&&a.call(g,b)&&a.call(h,b);},o=p.filter(e).join("\u0001");var l=c.filter(e).join("\u0001")!==o,q=d.filter(e).join("\u0001")!==o;var n=function(c){var b=a.call(g,c),d=a.call(h,c);return b&&d?true:b||d?!a.call(f,c)||!!(r&&r(c,b)):false;};var k=l!==q?l:JSON.stringify(c)<=JSON.stringify(d),b=(k?c:d).filter(n),m=k?d:c,i=j(b);m.forEach(function(e,f){if(a.call(i,e)||!n(e))return;var c=f-1,d=-1;while(c>=0&&d<0){d=b.indexOf(m[c]);c--;}
b.splice(d+1,0,e);i[e]=1;});return b;}
function g(i,e,f,h,l){if(c(e,f)||c(f,i))return e;if(c(e,i))return f;l=l||"";if(e===undefined||f===undefined){if(h)h.both=(h.both||0)+1;return e===undefined?f:e;}
var r=!!h&&!!h.one&&h.one(l);if(!r&&b(e)&&b(f)){var v=b(i)?i:{},u={};Object.keys(e).concat(Object.keys(f).filter(function(b){return!a.call(e,b);})).forEach(function(a){var b=g(v[a],e[a],f[a],h,l+"/"+a);if(b!==undefined)u[a]=b;});return u;}
if(!r&&d(e)&&(d(e)===d(f)||!f.length||!e.length)){var p=e.length?d(e):d(f),t=d(i)===p?i:[],n=function(b){var a={};b.forEach(function(b){a[b[p]]=b;});return a;},s=n(t),j=n(e),k=n(f),o=function(a){return a.map(function(a){return a[p];});};return q(o(t),o(e),o(f),function(a,b){return!c(b?j[a]:k[a],s[a]);}).map(function(b){return a.call(j,b)&&a.call(k,b)?g(s[b],j[b],k[b],h,l+"/"+b):a.call(j,b)?j[b]:k[b];});}
if(!r&&m(e)&&m(f))return q(m(i)?i:[],e,f,null);if(h)h.both=(h.both||0)+1;return e;}
function x(e,d,f){var l={both:0},i={},n={},k,h,m=false,o=function(a){return a===undefined?undefined:JSON.stringify(a);},j=function(a){return a===undefined?undefined:JSON.parse(a);};e=e||{p:{},r:""};[e,d,f].forEach(function(a){Object.keys(a.p).forEach(function(a){n[a]=1;});});if(d.r.charAt(0)==="!"||f.r.charAt(0)==="!"||e.r.charAt(0)==="!")return{pic:d,both:c(d,f)?0:1};Object.keys(n).forEach(function(c){var h=e.p[c],a=d.p[c],b=f.p[c],k=a===b||b===h?a:a===h?b:o(g(j(h),j(a),j(b),l));if(k!==undefined)i[c]=k;});k=d.r===f.r||f.r===e.r?d.r:d.r===e.r?f.r:o(g(j(e.r||"{}"),j(d.r),j(f.r),l));h=JSON.parse(k);Object.keys(h).forEach(function(d){var c=h[d];if(!b(c)||!Array.isArray(c.objs))return;var e={},f=c.objs.filter(function(b){if(!a.call(i,d+"/"+b)||e[b])return false;e[b]=1;return true;});Object.keys(i).forEach(function(a){if(a.indexOf(d+"/")===0&&!e[a.slice(d.length+1)]){f.push(a.slice(d.length+1));e[a.slice(d.length+1)]=1;}});if(f.join("\u0001")!==c.objs.join("\u0001")){c.objs=f;m=true;}});Object.keys(i).forEach(function(a){var c=a.slice(0,a.indexOf("/"));if(!b(h[c])||!Array.isArray(h[c].objs))delete i[a];});return{pic:{p:i,r:m?JSON.stringify(h):k},both:l.both};}
function e(a,b){a=a||null;b=b||null;if(a===b)return true;if(!a||!b||typeof a!=="object"||typeof b!=="object")return false;if(typeof a.src==="string"||typeof b.src==="string")return a.src===b.src&&a.name===b.name;var d=a.raw,e=b.raw,c;if(d&&e&&typeof d.length==="number"){if(a.name!==b.name||d.length!==e.length)return false;for(c=0;c<d.length;c++)if(d[c]!==e[c])return false;return true;}
return JSON.stringify(a)===JSON.stringify(b);}
function y(a,b){var c=function(a){return Array.isArray(a)?a:[a];};a=a||{};b=b||{};return Object.keys(a).concat(Object.keys(b)).every(function(f){if(f==="when"||f==="hero"||f==="template")return true;var g=c(a[f]),h=c(b[f]);for(var d=0;d<Math.max(g.length,h.length);d++)if(!e(g[d],h[d]))return false;return true;});}
function w(d,b,c,l){var k=(l&&l.most)||8,h={},g={},f={},i=0,j={};d=d||{};b=b||{};c=c||{};Object.keys(b).concat(Object.keys(c)).forEach(function(l){if(a.call(j,l))return;j[l]=1;if(l==="when")return;if(Array.isArray(d[l])||Array.isArray(b[l])||Array.isArray(c[l])){var r=Array.isArray(d[l])?d[l]:[],p=Array.isArray(b[l])?b[l]:[],q=Array.isArray(c[l])?c[l]:[],n=[],t=[],m,o,u=Math.max(p.length,q.length);for(m=0;m<u;m++){if(e(p[m],q[m])||e(q[m],r[m]))n[m]=p[m]||null;else if(e(p[m],r[m])||!p[m])n[m]=q[m]||null;else if(!q[m])n[m]=p[m];else{n[m]=q[m];t.push(m);}}
t.forEach(function(a){for(o=0;o<n.length;o++)if(e(n[o],p[a]))break;if(o===n.length)for(o=0;o<n.length&&n[o];o++);if(o<k){n[o]=p[a];(g[l]=g[l]||{})[a]=o;}else(f[l]=f[l]||[]).push(a);});if(n.length)h[l]=n;return;}
var s=e(b[l],c[l])||e(c[l],d[l])?b[l]:e(b[l],d[l])?c[l]:(i++,b[l]||c[l]);if(s)h[l]=s;});return{rec:h,moved:g,full:f,both:i};}
function i(a,b){return a===b||(a!==undefined&&b!==undefined&&l(a,b));}
function f(c,e){if(d(c)&&d(e)&&(d(c)===d(e)||!c.length||!e.length)){var f=c.length?d(c):d(e),g={},h={},j=function(b){return function(c){var d={};d[f]=c[f];return a.call(b,c[f])&&i(b[c[f]],c)?d:c;};};c.forEach(function(a){h[a[f]]=a;});e.forEach(function(a){g[a[f]]=a;});return[c.map(j(g)),e.map(j(h))];}
if(b(c)&&b(e)){var k={},l={};Object.keys(c).forEach(function(a){if(!i(c[a],e[a]))k[a]=c[a];});Object.keys(e).forEach(function(a){if(!i(c[a],e[a]))l[a]=e[a];});return[k,l];}
return[c,e];}
var h="\u0001",o="\u0002",s=1000;function k(e){var c=0x811c9dc5,a=0x9747b28c,b,d;for(b=0;b<e.length;b++){d=e.charCodeAt(b);c=Math.imul(c^d,16777619);a=Math.imul(a^d,0x5bd1e995);a^=a>>>15;}return(c>>>0).toString(36)+(a>>>0).toString(36)+"."+e.length.toString(36);}
function n(a){if(Array.isArray(a))return a.map(n);if(!b(a))return a;var c={};Object.keys(a).sort().forEach(function(b){c[b]=n(a[b]);});return c;}
function p(b,c){var d=JSON.stringify(b),a;if(!d||d.length<s)return b;a={};if(c)a[c]=b[c];a[o]=k(JSON.stringify(n(b)));return a;}
function t(c,g){function e(f,j,o,top){var l,m,c;if(!g(o)&&b(f)&&b(j)){l={};m={};if(!top)l[h]=m[h]=1;Object.keys(f).forEach(function(b){if(i(f[b],j[b]))return;if(!a.call(j,b)){l[b]=p(f[b]);return;}var c=e(f[b],j[b],o+"/"+b);l[b]=c[0];m[b]=c[1];});Object.keys(j).forEach(function(b){if(!a.call(f,b))m[b]=j[b];});return[l,m];}
c=!g(o)&&d(f);if(c&&d(j)===c){var n={},q={},k={};j.forEach(function(a){n[a[c]]=a;});f.forEach(function(a){q[a[c]]=a;});f.forEach(function(j){var d=j[c],g,f;if(!a.call(n,d)){k[d]=[p(j,c)];return;}if(i(j,n[d])){g={};g[c]=d;if(!top)g[h]=1;k[d]=[g,g];return;}
f=e(j,n[d],o+"/"+d);if(b(f[0]))f[0][c]=d;if(b(f[1]))f[1][c]=d;k[d]=f;});return[f.map(function(a){return k[a[c]][0];}),j.map(function(b){return a.call(q,b[c])?k[b[c]][1]:b;})];}
return[p(f),j];}
var f=e(c[0],c[1],"",true);if(c[2])f.push(c[2]);return f;}
function r(e,m){var j=true,i=function(d,c){return d.map(function(d){return b(d)&&a.call(d,c)?d[c]:undefined;});},f=function(a,d,c){return a.map(function(a){return Array.isArray(a)?a.filter(function(a){return b(a)&&a[d]===c;})[0]:undefined;});};function c(c,e){if(!b(c)||!a.call(c,o))return c;var d=e.filter(function(a){return a!==undefined&&k(JSON.stringify(n(a)))===c[o];})[0];return d===undefined?c:d;}
function g(k,l,m,top){if(b(k)&&b(l)&&(top||a.call(l,h))){var q=top?null:m.filter(b)[0],o={},p={};if(!top&&!q){j=false;return[k,l];}
Object.keys(k).forEach(function(b){if(b!==h&&!a.call(l,b))o[b]=c(k[b],i(m,b));});Object.keys(l).forEach(function(b){if(b===h)return;if(!a.call(k,b)){p[b]=l[b];return;}var c=g(k[b],l[b],i(m,b));o[b]=c[0];p[b]=c[1];});if(q)Object.keys(q).forEach(function(b){if(!a.call(k,b)&&!a.call(l,b))o[b]=p[b]=q[b];});return[o,p];}
var e=d(k);if(e&&(d(l)===e)){var n={},r={},s={},t=function(b){return a.call(b,h)&&Object.keys(b).length===2;};l.forEach(function(a){n[a[e]]=a;});k.forEach(function(d){var c=d[e];if(t(d)&&a.call(n,c)&&t(n[c])&&!f(m,e,c).filter(b).length)s[c]=1;});k=k.filter(function(b){return!a.call(s,b[e]);}).map(function(h){var b=h[e],d;if(!a.call(n,b))return c(h,f(m,e,b));d=g(h,n[b],f(m,e,b));r[b]=d[1];return d[0];});return[k,l.filter(function(b){return!a.call(s,b[e]);}).map(function(b){return a.call(r,b[e])?r[b[e]]:b;})];}
return[c(k,m),l];}
var l=g(e[0],e[1],m,true);if(e[2])l.push(e[2]);return j?l:null;}
function z(d){var e={},n={},i=d.me,G=12,m=[],x=false;function p(a,d){if(d!==undefined&&(!d||d.length<100000))return a;if(Array.isArray(a))a.forEach(function(c,b){a[b]=p(c);});else if(b(a))Object.keys(a).forEach(function(b){a[b]=p(a[b]);});else if(typeof a==="string"&&a.length>s){for(var c=m.length-1;c>=0;c--)if(m[c].length===a.length&&m[c]===a)return m[c];m.push(a);if(m.length>60)m.shift();}return a;}
function P(a){return a.o.one||function(){return false;};}
function R(){if(x)return false;x=true;var a=false,b={};try{Object.keys(e).concat(Object.keys(n)).forEach(function(g){if(b[g])return;b[g]=1;var f=d.mark(g),e=d.get(f),c=e&&e.length>300?q(e):null;if(!c||!Array.isArray(c[2]))return;c[2]=1;try{d.set(f,JSON.stringify(c));a=true;}catch(a){}});}finally{x=false;}
return a;}
function U(a){a.pre={v:a.v,seen:a.seen,even:a.even,text:a.text};a.did=null;}
function Q(g){var b=a.call(e,g)?e[g]:null,f=b&&!b.busy?b.pre:null,c;if(!f)return;c=b.did;b.pre=b.did=null;b.v=b.held=f.v;b.seen=f.seen;b.text=d.get(g);b.even=f.even&&b.text===f.text;b.no=false;if(c)v(b,[c[1],c[0]].concat(c[2]?[c[2]]:[]),b.text==null?"":b.text);}
function h(a){try{return JSON.parse(a||"null");}catch(a){return null;}}
function q(c){var a=h(c);return Array.isArray(a)&&a.length===8&&b(a[4])?a:null;}
function j(b,c){if(!a.call(e,b)&&a.call(n,b))E(b,c===undefined?d.get(b):c,n[b]);return a.call(e,b)?e[b]:null;}
function l(l,m,k){var h=k[2]?Object.assign(l.as,k[2]):l.as,d=k[0],e=k[1],i=b(d)&&b(e)&&b(m)?Object.keys(h).filter(function(b){return a.call(d,b)||a.call(e,b);}):[],j=function(c){var b=Object.assign({},c);i.forEach(function(c){if(!a.call(b,c))b[c]=h[c];});return b;},f;if(!i.length)return g(d,e,m,{one:l.o.one});f=Object.assign({},g(j(d),j(e),j(m),{one:l.o.one}));i.forEach(function(a){if(c(f[a],h[a]))delete f[a];});return f;}
function u(a,b,c){if(!(a.vv[b]>=c))a.vv[b]=c;a.vq=a.vq.filter(function(a){return a!==b;}).concat([b]);}
function C(a){var b={};a.vq.slice(-G).forEach(function(c){if(!a.young||c===i)b[c]=a.vv[c];});return b;}
function D(a,e,c,b,d){a.log.push([e,c,b,d||0]);if(a.log.length>80)a.log.shift();}
function v(a,b,f){var e=a.vv[i]||0,c;a.n++;if(b){p(b,f);a.mine.push([a.n,b]);if(a.mine.length>40)a.c=l(a,a.c,a.mine.shift()[1]);u(a,i,a.n);D(a,i,a.n,b,e);}
c=[i,a.n,b?(a.o.direct?t(b,P(a)):b):0,k(f),C(a),e,a.young?1:0,d.now?d.now():0];try{d.set(a.mark,JSON.stringify(c));}catch(e){c[2]=b?1:0;try{d.set(a.mark,JSON.stringify(c));}catch(a){}}}
function o(a,g){var f=a.o.plain?a.v:a.o.now(),e=JSON.stringify(c(f,a.v)?f:a.v),b=true;v(a,g,e);a.busy=true;try{d.set(a.name,e);a.text=e;a.even=true;}catch(a){b=false;}a.busy=false;a.no=!b;return b;}
function y(g,b,i){var a=j(g);if(!a||a.busy)return;U(a);if(a.o.direct)return H(a,b,i);a.away=false;var d=a.o.clean(h(b)),e=c(d,a.v)?null:f(a.v,d);a.v=d;a.did=e;v(a,e,b==null?"":b);a.text=b;a.no=false;}
function H(e,k,r){var o=r?r():d.get(e.name),p=e.even&&!e.away&&o!=null&&o===e.text,j=p||e.away||(e.o.plain&&o==null)?e.v:e.o.clean(h(e.o.plain?o:e.seen)),g=e.o.clean(h(k)),q=g,m=e.first,i;e.first=null;if(e.hand&&!e.away){j=e.v;p=false;}e.hand=false;if(m&&b(j)&&b(g))Object.keys(m).forEach(function(b){e.as[b]=m[b];if(a.call(j,b)===a.call(g,b))return;p=false;if(a.call(g,b)){j=Object.assign({},j);j[b]=m[b];}else{g=Object.assign({},g);g[b]=m[b];}});i=(p?k===o:c(g,j))?null:f(j,g);var n=k;e.away=false;if(i&&m)i[2]=m;if(!i&&e.text===k&&!e.no)return undefined;if(i&&j===e.v&&g===q)e.v=g;else{if(i)e.v=l(e,e.v,i);if(k!=null&&!c(e.v,q))n=JSON.stringify(e.v);}
e.did=i;e.held=e.v;v(e,i,n==null?"":n);e.text=n;e.no=false;e.even=true;e.seen=e.o.whole&&n===k&&k!=null?k:S(e);return n===k?undefined:n;}
function K(b){var a=j(b);if(!a||a.away||!a.o.direct)return null;a.hand=true;return a.v;}
function N(b){var a=j(b);return a&&!a.away&&a.o.direct?a.v:null;}
function I(c,b){var a=j(c);if(a)a.first=b;}
function J(a){if(a!=null)j(a);Object.keys(e).forEach(function(b){if((a==null||b===a)&&!e[b].busy)e[b].away=true;});}
function T(){Object.keys(e).forEach(function(b){var a=e[b],c;if(!a.away)return;a.away=false;if(d.get(b)!=null)return;if(a.o.direct){y(b,null);return;}c=JSON.stringify(a.o.clean(null));y(b,c);a.busy=true;try{d.set(b,c);}catch(a){}a.busy=false;});}
function S(a){return a.o.plain?null:JSON.stringify(a.o.now());}
function z(a){if(a.o.plain){var j=a.held;a.held=a.v;return!c(j,a.v);}
var g=a.o.now(),i=JSON.stringify(g),e=i===a.seen?null:f(h(a.seen),g),d=a.v,b;if(a.o.hold){b=a.o.hold(d,g);if(!c(b,d)){a.due=f(d,b);a.v=d=b;}}
b=e?l(a,d,e):d;a.o.take(a.o.direct?JSON.parse(JSON.stringify(b)):b);a.seen=JSON.stringify(e?a.o.held(d):a.o.now());return JSON.stringify(a.o.now())!==i;}
function A(b){var a=b.due;b.due=null;if(a)o(b,a);}
function w(a){a.v=a.mine.reduce(function(b,c){return l(a,b,c[1]);},a.c);}
function O(e){var a=j(e);if(!a)return false;var d=a.o.now(),c=JSON.stringify(d);if(c===a.seen)return a.no?o(a,null):true;var b=f(h(a.seen),d);a.v=l(a,a.v,b);a.seen=c;return o(a,b);}
function F(a,c){a.even=false;a.c=l(a,a.c,c);w(a);var b=z(a);A(a);return b;}
function L(name,f,g){var c=Object.keys(n).filter(function(b){return n[b].plain&&!a.call(e,b)&&(b===name||d.mark(b)===name);}).length>0,b=M(name,f,g);return c&&b!==null?true:b;}
function M(name,y,v){var b=null,g,H,x=null;Object.keys(n).forEach(function(a){if(d.mark(a)===name)j(a);});Object.keys(e).forEach(function(a){if(e[a].mark===name)b=e[a];});if(b){g=q(y);H=q(v);if(!g||g[0]===i)return null;if(g[2]===1&&b.vv[g[0]]>=g[1])return null;if(b.o.direct&&Array.isArray(g[2])){var M=r(g[2],[b.v,b.c,b.as])||r(g[2],[b.v,b.c,b.as,b.o.clean(h(b.text))]);g[2]=M?p(M,b.text):1;}
if(H&&H[0]===i)while(b.mine.length&&b.mine[0][0]<=H[1])b.c=l(b,b.c,b.mine.shift()[1]);B(b.said,b.sq,g[3],g,40);if(Array.isArray(g[2])){u(b,g[0],g[1]);D(b,g[0],g[1],g[2],g[5]);x=F(b,g[2]);}return x;}
b=j(name,v===undefined?null:v);if(!b)return null;if(typeof y!=="string"||h(y)===null)return false;var E=k(y),m=a.call(b.said,E)?b.said[E]:null,Q=m?b.sq.indexOf(E):-1;if(Q>=0){b.sq.splice(Q,1);if(b.sq.indexOf(E)<0)delete b.said[E];}
var s=b.o.clean(h(y)),P=b.text;b.text=y;b.even=false;x=false;if(!m&&b.o.direct)return V(b,f(b.o.clean(h(typeof v==="string"?v:P)),s),s);if(!m)return c(s,b.v)?false:F(b,f(b.o.clean(h(typeof v==="string"?v:P)),s));var t=m[4],L=C(b),O=function(b,a){return t[b]>=a;},J=Object.keys(L).some(function(a){return!O(a,L[a]);}),R=Object.keys(t).some(function(a){return!(b.vv[a]>=t[a]);}),I=!c(s,b.v),N=m[0]<i;if(m[6]?b.young&&I&&N:R||b.young||(I&&!J&&N)){var K=b.log.filter(function(a){return!O(a[0],a[1]);}),G={};K.forEach(function(b){if(!a.call(G,b[0]))G[b[0]]=b;});b.young=!!m[6]||Object.keys(G).some(function(a){return a!==i&&G[a][3]>(t[a]||0);});b.c=K.filter(function(a){return a[0]!==i;}).reduce(function(a,c){return l(b,a,c[2]);},s);b.mine=K.filter(function(a){return a[0]===i;}).map(function(a){return[a[1],a[2]];});w(b);Object.keys(t).forEach(function(a){u(b,a,Math.max(t[a],b.vv[a]||0));});x=z(b);A(b);}else if(I)J=true;else b.even=true;if(J)o(b,null);return x;}
function V(a,e,f){a.even=false;a.c=l(a,a.c,e);w(a);a.v=a.log.reduce(function(c,b){return g(b[2][0],c,b[2][1],{one:a.o.one});},a.v);a.c=a.v;a.mine=[];var b=z(a);if(!c(a.v,f)||!c(a.o.clean(h(d.get(a.name))),a.v))o(a,null);return b;}
function B(c,b,a,e,d){c[a]=e;b.push(a);if(b.length>d){a=b.shift();if(b.indexOf(a)<0)delete c[a];}}
function E(j,f,b){b=Object.assign({held:function(a){return b.clean(a);}},b);var g=b.clean(h(f)),i=d.mark(j),m=d.get(i),a=q(m),l=!a||a[3]===k(f==null?"":f)||(!!d.now&&d.now()-a[7]>10000&&(a=null,true));var c=e[j]={name:j,mark:i,n:0,o:b,v:g,c:g,mine:[],seen:b.plain?null:JSON.stringify(b.now()),text:f,held:g,vv:{},vq:[],log:[],as:{},said:{},sq:[],even:true,young:!l||!!(a&&a[6]),no:false,due:null,busy:false,away:false};if(a&&l)Object.keys(a[4]).forEach(function(b){u(c,b,a[4][b]);});else if(a)B(c.said,c.sq,a[3],a,40);}
function W(b,a){n[b]=Object.assign({clean:function(a){return a==null?{}:a;}},a,{direct:true,plain:!(a&&a.now)});if(a&&a.now)j(b);}
return{open:E,way:W,value:function(b){var a=j(b);return a?a.v:null;},keep:O,hear:L,over:y,gone:J,settle:T,room:R,refused:Q,from:I,hand:K,holds:N,text:function(b){var a=j(b);return a&&!a.no?a.text:null;}};}
v.join={three:g,wire:t,whole:r,order:q,pictures:x,files:w,sameFile:e,sameFiles:y,same:c,change:f,tabs:z};})(typeof window!=="undefined"?window:globalThis);
