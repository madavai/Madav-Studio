
(() => {
"use strict";
var isHolder = (x) => (typeof x === "object" || typeof x === "function") && x !== null;
function carry(shared, offered, list) {
if (!isHolder(shared)) throw new Error(`The bridge (${list.from}): the old shared name is not there.`);
for (const name of Object.keys(offered)) {
if (!list.carried.includes(name) && !list.dropped.includes(name)) {
throw new Error(`The bridge (${list.from}): "${name}" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.`);
}
}
const order = [...list.carried].sort((a, b) => a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0));
hang: for (const name of order) {
if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
throw new Error(`The bridge (${list.from}): "${name}" is still asked for by an old script, and the moved part does not offer it.`);
}
const steps = name.split(".");
const last = steps.pop();
let holder = shared;
for (const [i, step] of steps.entries()) {
const next = holder[step];
if (!isHolder(next) && list.where.includes(name)) continue hang;
if (!isHolder(next)) {
throw new Error(`The bridge (${list.from}): "${name}" cannot be hung, because "${steps.slice(0, i + 1).join(".")}" is not there yet. What offers it must stand earlier in the page.`);
}
holder = next;
}
holder[last] = offered[name];
}
}
var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var two = (n2) => (n2 < 10 ? "0" : "") + n2;
function rows(list, now) {
const had = {};
return (Array.isArray(list) ? list : []).map((x) => ({ d: new Date(x && x.at ? x.at : NaN), name: String(x && x.name || "") })).filter((x) => {
const k = x.name + "|" + +x.d;
if (isNaN(+x.d) || +x.d <= 0 || had[k]) return false;
had[k] = 1;
return true;
}).sort((a, b) => +b.d - +a.d).map((x) => {
const d = x.d;
return { t: d.getDate() + " " + MON[d.getMonth()] + (d.getFullYear() === now.getFullYear() ? "" : " " + d.getFullYear()) + ", " + two(d.getHours()) + ":" + two(d.getMinutes()), name: x.name };
});
}
var stamp = { rows };
var names = { stamp };
carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/stamp.ts", "carried": ["stamp"], "dropped": [], "where": [] });
})();
(function(){function a(b,d){if(!Array.isArray(b)||!b.length)return null;var a=document.createElement("p");a.className="fig-at";if(d)a.id=d;function c(d,c){var b=document.createElement("span");b.textContent=d;if(c)b.setAttribute("translate","no");a.appendChild(b);}
c("Figures of");b.forEach(function(d,e){a.appendChild(document.createTextNode(e?" \u00b7 ":" "));c(String(d.t));if(b.length>1&&d.name){a.appendChild(document.createTextNode(" "));c("("+d.name+")",true);}});return a;}
PORTAL.stamp.draw=a;})();
(function(){var ae=(typeof window!=="undefined"?(window.PORTAL=window.PORTAL||{}):this.PORTAL||(this.PORTAL={}));var r="#101418",n="#ffffff",h=124;function c(a){a=String(a||"").trim();if(/^#[0-9a-f]{3}$/i.test(a))a="#"+a.slice(1).split("").map(function(a){return a+a;}).join("");return/^#[0-9a-f]{6}$/i.test(a)?a.toLowerCase():"";}
function x(b){var a=parseInt(b.slice(1),16);return[a>>16&255,a>>8&255,a&255].map(function(a){a/=255;return a<=0.03928?a/12.92:Math.pow((a+0.055)/1.055,2.4);}).reduce(function(a,c,b){return a+c*[0.2126,0.7152,0.0722][b];},0);}
function Q(a){a=(a||[]).map(c).filter(Boolean);if(!a.length)return n;var d=Math.min.apply(null,a.map(function(a){return 1.05/(x(a)+0.05);})),b=Math.min.apply(null,a.map(function(a){return(x(a)+0.05)/(x(r)+0.05);}));return d>=b?n:r;}
function A(b){var a=c(b.c).slice(1).match(/../g).map(function(a){return parseInt(a,16);});return"rgba("+a.join(",")+","+(1-(+b.a||0)/100)+")";}
function C(a){return a&&a.g&&Array.isArray(a.g.s)&&a.g.s.length>1&&a.g.s.every(function(a){return a&&c(a.c);})?a.g.s:null;}
var _=/^data:image\/(png|jpeg|webp|gif|svg\+xml);base64,[A-Za-z0-9+\/=]+$/;function y(b){var a=b&&b.pic;return a&&typeof a==="object"&&typeof a.src==="string"&&_.test(a.src)?a:null;}
function u(a,d){var b=C(a);return y(a)?[c(a.colour)||c(d)||r]:b?b.map(function(a){return a.c;}):[a&&a.colour];}
function O(a,h){var b=y(a);if(b){var e=u(a,h)[0],d=Math.max(0,Math.min(95,+b.a||0));return(d?"linear-gradient("+A({c:e,a:100-d})+","+A({c:e,a:100-d})+"),":"")+"url("+b.src+") "+(b.fit==="fit"?"center / contain no-repeat":b.fit==="stretch"?"center / 100% 100% no-repeat":b.fit==="tile"?"0 0 / auto repeat":"center / cover no-repeat")+","+e;}
var g=C(a);if(g){var f=g.map(function(a){return A(a)+" "+(+a.p||0)+"%";}).join(",");return a.g.k==="rad"?"radial-gradient(ellipse at center,"+f+")":"linear-gradient("+(+a.g.a||0)+"deg,"+f+")";}
return a&&c(a.colour)?c(a.colour):"";}
function as(a,e){a=a&&typeof a==="object"?a:{};e=e||{};var f=a.band&&typeof a.band==="object"?a.band:{},b=a.wear&&typeof a.wear==="object"?a.wear:{};var d={logo:a.logo||f.logo||"",art:f.art||"",mark:!!a.mark,product:String(e.product||""),face:String(b.face||e.face||"")};if(c(b.deep)){d.deep=c(b.deep);d.brand=c(b.brand)||d.deep;}
if(b.face)d.heading=String(b.face);if(b.read)d.body=String(b.read);return d;}
function p(a,b){var c=a&&typeof a==="object"&&a.fonts&&typeof a.fonts==="object"?a.fonts:{};b=b||{};return{heading:String(c.heading||b.heading||""),body:String(c.body||b.body||"")};}
function am(a,b){a=a&&typeof a==="object"?a:{};b=b||{};var c=p(a,b),d=(a.roles||{}).name;return(Array.isArray(a.objs)?a.objs:[]).map(function(a){if(!a||a.k!=="text"||(a.f&&a.f.font))return a;var f=a.id===d?c.heading||String(b.face||""):c.body;if(!f)return a;var e=JSON.parse(JSON.stringify(a));e.f=e.f||{};e.f.font=f;return e;});}
function B(b,c,a){return b==="logo"?{x:24,y:Math.round((a-42)/2),w:176,h:42}:b==="text"?{x:232,y:Math.round(a/2-18),w:Math.min(520,c-380),s:28}:{x:c-124,y:Math.round((a-100)/2),w:100,h:100};}
function a(b,a){return Math.round(b/a*100000)/1000;}
function J(b,d,r){b=b&&typeof b==="object"?b:{};d=d||{};r=r||{};var A=r.kind||"home";if(A==="deck"||(A!=="home"&&b.off))return null;var G=!!b.logo&&b.logo!=="none"&&typeof b.logo==="object",I=b.logo==="none"?"":G?b.logo.src:d.logo||"";var F=I?{src:I,name:G?String(b.logo.name||""):""}:null;var m=null;if(b.icon&&typeof b.icon==="object")m={icon:b.icon};else if(b.art&&b.art!=="none"&&typeof b.art==="object"&&b.art.src)m={pic:b.art.src};else if(b.art!=="none"&&d.art)m={pic:d.art,mark:true};else if(b.art!=="none"&&d.mark)m={mark:true};var H=typeof b.text==="string",y=A!=="home",J=y?String(r.name||d.product||""):H?b.text:String(d.product||"");var o=O(b,d.deep),s=o?"":c(d.deep);if(s)o=s;var E=o?Q(s?[s]:u(b,d.deep)):n,g=+b.h>0?Math.max(64,Math.min(360,+b.h)):h;var e={text:J,own:y||H,h:g,logo:F,art:m,bg:o,ink:o?E:"",lite:!!o&&E!==n,free:null};e.face=p(b,d).heading;var l=b.lay;if(l&&+l.w0>0){var i=+l.w0,C={w0:i,h:g};["logo","text","art"].forEach(function(b){if(b==="logo"&&!F||b==="art"&&!m)return;var c=l[b]&&typeof l[b]==="object"?l[b]:B(b,i,g),d=Math.min(+c.w||0,i),e=b==="text"?(+c.s||28)*1.25:+c.h||0;var f=Math.max(0,Math.min(i-d,+c.x||0)),h=Math.max(0,Math.min(g-Math.min(e,g),+c.y||0));C[b]=b==="text"?{l:a(f,i),t:a(h,g),w:a(d,i),s:a(+c.s||28,i)}:{l:a(f,i),t:a(h,g),w:a(d,i),h:a(Math.min(e,g),g)};});e.free=C;}
if(b.v===2){var t=b.roles||{},v=function(a){return(b.objs||[]).filter(function(b){return b&&b.id===a;})[0]||null;},j=v(t.logo),k=v(t.name),f=v(t.art);var D=function(a){return a.src?{src:a.src}:a.lg===0&&d.logo?{src:d.logo}:a.lg===1&&d.art?{src:d.art,mark:1}:a.lg===1&&d.mark?{mark:1}:null;};var z=j&&j.k==="logo"?D(j):null,q=f&&f.k==="logo"?D(f):null;e.logo=!j?null:j.k==="logo"?(z&&z.src?{src:z.src,name:""}:null):j.src?{src:j.src,name:String(j.alt||"")}:null;e.art=!f?null:f.k==="icon"?{icon:P(f)}:f.k==="logo"?(!q?null:q.mark&&q.src?{pic:q.src,mark:true}:q.mark?{mark:true}:{pic:q.src}):f.src?{pic:f.src}:null;if(!y){e.text=k?ay(k):String(d.product||"");e.own=!!k;}
if(k&&k.f&&k.f.font)e.face=String(k.f.font);var w=X(b,d,r);e.objs=w.objs;e.w0=w.w0;e.named=w.named;return e;}
if(Array.isArray(b.objs)||e.free){var x=al(b,d,r);e.objs=x.objs;e.w0=x.w0;e.named=x.named;}
return e;}
var H=24,j=1200,ad={text:1,pic:1,icon:1,line:1},ag={logo:1,name:1,art:1},$={logo:1,art:1,mark:1};var af=/^data:image\/(png|jpeg|webp|gif|apng|svg\+xml);base64,[A-Za-z0-9+\/=]+$/;function ap(a){return typeof a==="number"&&isFinite(a);}
function f(a,b,d,c){a=+a;return ap(a)?Math.max(b,Math.min(d,a)):c;}
function d(a){return Math.round(a*1000)/1000;}
function aA(b,a){return String(b).replace(/[\u0000-\u001f]/g," ").replace(/\s+/g," ").slice(0,a);}
function ak(a,g){if(!a||typeof a!=="object"||!ad[a.k])return null;var b={id:/^[A-Za-z0-9_-]{1,24}$/.test(a.id||"")?String(a.id):"",k:a.k,l:d(f(a.l,0,100,0)),t:d(f(a.t,0,100,0)),w:d(f(a.w,0.5,100,20)),h:d(f(a.h,0.5,100,20))};if(ag[a.r])b.r=a.r;if(a.k==="text"){if(typeof a.x==="string")b.x=aA(a.x,300);b.s=d(f(a.s,0.4,15,2.333));b.wt=a.wt===400||a.wt===600?a.wt:500;if(a.al==="c"||a.al==="r")b.al=a.al;}else if(a.k==="pic"){if(typeof a.src==="string"&&af.test(a.src)){b.src=a.src;if(a.name)b.name=String(a.name).replace(/[\u0000-\u001f<>]/g," ").slice(0,120);}
else if($[a.from])b.from=a.from;else return null;}else if(a.k==="icon"){var e=g?g(a.ic):a.ic&&typeof a.ic==="object"&&typeof a.ic.ic==="string"?a.ic:null;if(!e)return null;b.ic=e;}else{b.th=d(f(a.th,0.05,2,0.15));if(a.d==="v")b.d="v";}
if((a.k==="text"||a.k==="line"||a.k==="icon")&&c(a.c))b.c=c(a.c);return b;}
function t(d,e){var b={},c=0,a=[];(Array.isArray(d)?d:[]).forEach(function(f){if(a.length>=H)return;var d=ak(f,e);if(!d)return;if(!d.id||b[d.id]){do{c++;d.id="o"+c;}while(b[d.id]);}
b[d.id]=1;a.push(d);});return a;}
function N(a){a=a||{};return{w:Math.max(1,+a.w||j),h:Math.max(1,+a.h||h)};}
function K(b,a){a=N(a);return{x:b.l*a.w/100,y:b.t*a.h/100,w:b.w*a.w/100,h:b.h*a.h/100};}
function au(b,a){var d=Math.min(b.w,a.w),c=Math.min(b.h,a.h);return{x:Math.max(0,Math.min(a.w-d,b.x)),y:Math.max(0,Math.min(a.h-c,b.y)),w:d,h:c};}
function W(c,a){a=N(a);var b=au(c,a);return{l:d(b.x/a.w*100),t:d(b.y/a.h*100),w:d(Math.max(0.5,b.w/a.w*100)),h:d(Math.max(0.5,b.h/a.h*100))};}
function z(a,f,m){a=a&&typeof a==="object"?a:{};f=f||{};var g=+a.h>0?Math.max(64,Math.min(360,+a.h)):h;if(Array.isArray(a.objs))return{w0:+a.w0>=240?Math.min(4000,+a.w0):j,h:g,objs:t(a.objs)};var c=m&&+m.w0>0?m:a.lay&&+a.lay.w0>0?a.lay:null,i=c?+c.w0:j,p={w:i,h:g},n=[];var l={};Object.keys(a).forEach(function(b){if(b!=="lay")l[b]=a[b];});var k=J(l,{logo:f.logo?"x":"",art:f.art?"x":"",mark:!!f.mark,product:""},{kind:"home"});function q(b){var a=c&&c[b]&&typeof c[b]==="object"?c[b]:B(b,i,g);return b==="text"?{x:+a.x||0,y:+a.y||0,w:+a.w||120,h:(+a.s||28)*1.25,s:+a.s||28}:{x:+a.x||0,y:+a.y||0,w:+a.w||24,h:+a.h||24};}
function e(b,e){var a=q(e),c=W(a,p);Object.keys(c).forEach(function(a){b[a]=c[a];});if(e==="text")b.s=d(a.s/i*100);n.push(b);}
if(k.logo)e(a.logo&&typeof a.logo==="object"?{id:"logo",k:"pic",r:"logo",src:a.logo.src,name:a.logo.name}:{id:"logo",k:"pic",r:"logo",from:"logo"},"logo");var o={id:"name",k:"text",r:"name",wt:500};if(typeof a.text==="string")o.x=a.text;e(o,"text");var b=k.art;if(b&&b.icon)e({id:"art",k:"icon",r:"art",ic:b.icon},"art");else if(b&&b.pic&&!b.mark)e({id:"art",k:"pic",r:"art",src:b.pic},"art");else if(b&&b.pic)e({id:"art",k:"pic",r:"art",from:"art"},"art");else if(b&&b.mark)e({id:"art",k:"pic",r:"art",from:"mark"},"art");return{w0:i,h:g,objs:t(n)};}
function al(f,a,e){var c=z(f,{logo:!!a.logo,art:!!a.art,mark:!!a.mark}),d=(e.kind||"home")!=="home",b=[];c.objs.forEach(function(c){var f=JSON.parse(JSON.stringify(c));if(c.k==="pic"&&c.from){if(c.from==="logo"){if(!a.logo)return;f.src=a.logo;f.given="logo";}
else if(c.from==="art"){if(!a.art)return;f.src=a.art;f.mark=true;}
else{if(!a.mark)return;f.mark=true;}
delete f.from;}
if(c.k==="text")f.x=c.r==="name"?(d?String(e.name||a.product||""):typeof c.x==="string"?c.x:String(a.product||"")):c.x||"";b.push(f);});return{w0:c.w0,h:c.h,objs:b,named:b.some(function(a){return a.r==="name";})};}
var b=96;function g(a){return Math.round(a/b*100)/100;}
function aj(b){var a=b.toString(36);return"o"+"0000000".slice(a.length)+a;}
function ay(a){return(Array.isArray(a.paras)?a.paras:[]).map(function(a){return a&&typeof a.t==="string"?a.t:"";}).join(" ").replace(/\s+/g," ").trim();}
function P(a){var b={ic:a.ic,iw:a.iw};if(a.motion==="animated"){b.motion="animated";if(a.play==="hover")b.play="hover";}var d=c(a.f&&a.f.c);if(d)b.c=d;return b;}
function ai(a,e,k){a=a&&typeof a==="object"?a:{};e=e||{};if(a.v===2)return a;var f=z(a,e,k),h={w:f.w0,h:f.h},i={},j=[];f.objs.forEach(function(a,n){var k=K(a,h),d={id:aj(n),x:g(k.x),y:g(k.y),w:g(k.w),h:g(k.h)},f={};if(a.k==="text"){var m=Math.max(3,Math.min(96,a.s*h.w/100*72/b));d.k="text";d.paras=[{t:a.r==="name"&&typeof a.x!=="string"?String(e.product||""):a.x||""}];f={pt:Math.round(m*100)/100,fw:a.wt||500,lh:1.25,ls:Math.round(-m)/100,pad:0};if(e.face&&a.r!=="name")f.font=String(e.face);if(a.al)f.al=a.al==="c"?"center":"right";if(a.c)f.c=a.c.toUpperCase();}else if(a.k==="line"){d.k="shape";d.p="line";f={lw:Math.max(0.25,Math.min(12,Math.round(a.th*h.w/100*72/b*100)/100))};if(a.c)f.ln=a.c.toUpperCase();if(a.d==="v"){d.x=g(k.x+k.w/2);d.w=0;}else{d.y=g(k.y+k.h/2);d.h=0;}}else if(a.k==="icon"){d.k="icon";d.ic=a.ic.ic;d.iw=a.ic.iw;if(a.ic.motion==="animated"){d.motion="animated";if(a.ic.play==="hover")d.play="hover";}
var l=c(a.ic.c)||c(a.c);if(l)f.c=l.toUpperCase();}else if(a.from){d.k="logo";d.lg=a.from==="logo"?0:1;}
else{d.k="pic";d.src=a.src;d.fit="fit";if(a.name)d.alt=String(a.name).slice(0,200);}
if(Object.keys(f).length)d.f=f;if(a.r)i[a.r]=d.id;j.push(d);});var d={v:2,w0:f.w0,objs:j};if(Object.keys(i).length)d.roles=i;if(+a.h>0)d.h=f.h;if(a.off)d.off=true;if(c(a.colour))d.colour=c(a.colour);if(C(a))d.g=JSON.parse(JSON.stringify(a.g));if(y(a))d.pic=JSON.parse(JSON.stringify(a.pic));if(a.own)d.own=1;return d;}
function X(f,e,k){e=e||{};k=k||{};var d=+f.w0>=240?Math.min(4000,+f.w0):j,i=+f.h>0?Math.max(64,Math.min(360,+f.h)):h,o=(k.kind||"home")!=="home",n=f.roles||{},l=[];var g=function(b){var a=c(b);if(a||!b||b==="none")return a;a=typeof k.hex==="function"?c(k.hex(b)):"";return a;};var m=p(f,e);(Array.isArray(f.objs)?f.objs:[]).forEach(function(f){if(!f||typeof f!=="object"||f.hide)return;var h=f.f&&typeof f.f==="object"?f.f:{},c={id:f.id,l:a(f.x*b,d),t:a(f.y*b,i),w:a(f.w*b,d),h:a(f.h*b,i)};if(+f.rot)c.rot=+f.rot;if(h.op!=null&&+h.op<100)c.op=Math.max(0,+h.op);if(f.k==="text"){c.k="text";if(n.name===f.id)c.r="name";c.x=c.r==="name"&&o?String(k.name||e.product||""):(Array.isArray(f.paras)?f.paras:[]).map(function(a){return a&&typeof a.t==="string"?a.t:"";}).join("\n");c.s=a((+h.pt||14)*b/72,d);c.wt=h.fw||(h.b?700:400);if(h.al==="center")c.al="c";else if(h.al==="right")c.al="r";var q=g(h.c);if(q)c.c=q;var r=h.font||(n.name===f.id?m.heading:m.body);if(r)c.ff=String(r);if(h.i)c.it=1;if(h.u)c.u=1;if(h.s)c.st=1;if(h["case"]==="upper")c.up=1;if(h.lh)c.lh=+h.lh;if(h.ls!=null)c.ls=a(+h.ls*b/72,d);c.pad=h.pad!=null?[a(+h.pad*b,d),a(+h.pad*b,d)]:[a(0.05*b,d),a(0.1*b,d)];if(h.an==="m"||h.an==="b")c.an=h.an;var p=g(h.fill);if(p)c.bg=p;}else if(f.k==="shape"&&(f.p==="line"||f.p==="arrow"||f.p==="elbow"||f.p==="curve")){c.k="line";c.th=a((h.lw!=null?+h.lw:1)*b/72,d);var t=g(h.ln);if(t)c.c=t;if(!+f.w){c.d="v";c.w=a(12,d);c.l=a(f.x*b-6,d);}
else if(!+f.h){c.h=a(12,i);c.t=a(f.y*b-6,i);}
else{c.to=[f.fh?1:0,f.fv?1:0];c.ar=Math.round(f.w/f.h*1000)/1000;}
if(h.ld==="dash"||h.ld==="dot")c.ld=h.ld;}else if(f.k==="icon"){c.k="icon";c.ic=P(f);var s=g(h.c);if(s)c.ic.c=s;}
else if(f.k==="logo"){c.k="pic";if(f.src)c.src=f.src;else if(f.lg===0){if(!e.logo)return;c.src=e.logo;c.given="logo";}
else if(f.lg!==1)return;else if(e.art){c.src=e.art;c.mark=true;}
else if(e.mark)c.mark=true;else return;}else if(f.k==="pic"){if(!f.src)return;c.k="pic";c.src=f.src;if(f.fit==="fill"||f.fit==="crop")c.fit="cover";if(+h.r)c.rd=a(+h.r,d);}
else return;if(f.k==="text"||f.k==="pic"){var j=h.ln&&h.ln!=="none"?g(h.ln):"";if(j)c.bd={c:j,w:a((h.lw!=null?+h.lw:1)*b/72,d),d:h.ld==="dash"||h.ld==="dot"?h.ld:""};if(f.k==="text"&&+h.r)c.rd=a(+h.r,d);}
l.push(c);});return{w0:d,h:i,objs:l,named:l.some(function(a){return a.r==="name";})};}
function av(m,c){var e=(Array.isArray(m)?m:[]).map(function(a){return JSON.parse(JSON.stringify(a));}),l=Math.max(0.5,+(c&&c.w)||j/b),k=Math.max(0.2,+(c&&c.h)||h/b);var d=e.slice().sort(function(a,b){return a.x-b.x;}),f=32/b,g=24/b,n=d.reduce(function(a,b){return a+b.w;},0)+f*Math.max(0,d.length-1),a=Math.min(1,(l-2*g)/(n||1)),i=g;d.forEach(function(b){var d=b.w*a,c=b.h*a;b.x=Math.round(i*100)/100;b.w=Math.round(d*100)/100;b.h=Math.round(c*100)/100;b.y=Math.round(Math.max(0,(k-c)/2)*100)/100;i+=d+f*a;if(a<1&&b.f&&b.f.pt)b.f.pt=Math.max(3,Math.round(b.f.pt*a*100)/100);});return e;}
var D=[["columns","Columns"],["bars","Bars"],["line","Line"],["area","Area"],["pie","Pie"],["ring","Ring"],["treemap","Tree map"],["funnel","Funnel"],["pareto","Pareto"],["waterfall","Waterfall"],["radar","Radar"],["table","Table"]];var ac={columns:1,line:1,area:1};function ar(a){return D.filter(function(b){return a!=="month"||ac[b[0]];}).map(function(a){return a.slice();});}
var s={present:["M4 5h16v11H4z","M12 16v4","M8 20h8"],full:["M4 9V4h5","M20 9V4h-5","M4 15v5h5","M20 15v5h-5"],play:["M6.75 5.5v13l10.5-6.5z"],time:["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z","M12 7v5l3 2"]};var Y=[["present","Present","Present: this dashboard fills the screen"],["eyes","Everything on this dashboard","Everything on this dashboard: hide and show its tiles"],["full","Full screen","Full screen: the page fills the screen, larger on a large screen"],["play","Play this dashboard","Play this dashboard"],["time","Time","Time: one handle for the months, play through them"]];function ah(a){a=a||{};return Y.filter(function(b){return a[b[0]]!==false;}).map(function(a){return{id:a[0],name:a[1],tip:a[2],icon:s[a[0]]?s[a[0]].slice():null};});}
var I={lit:1,dim:1,faint:1,hide:1};function az(a,g,d,f){if(!Array.isArray(a)||!a.length)return null;var e={};a.forEach(function(b){var a=g&&g[b.id];e[String(b.id)]=Array.isArray(a)?a.map(function(a){return I[a]?a:"";}):[];});var b={chips:a.map(function(a){return{id:String(a.id),mark:String(a.mark==null?"":a.mark),name:String(a.name||""),c:c(a.c)||""};}),ways:e};if(d&&typeof d==="object"&&Array.isArray(d.steps))b.thing=JSON.parse(JSON.stringify(d));if(Array.isArray(f))b.of=f.map(function(a){return a&&typeof a==="object"?JSON.parse(JSON.stringify(a)):null;});return b;}
var m={globe:["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z","M3 12h18","M12 3a14 14 0 0 1 0 18","M12 3a14 14 0 0 0 0 18"],people:["M9 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z","M2.5 20a6.5 6.5 0 0 1 13 0","M16 4.5a3.5 3.5 0 0 1 0 7","M18 14a6.5 6.5 0 0 1 3.5 6"],play:["M3 5h18v14H3z","M10 9l5 3-5 3z"],chat:["M4 5h16v11H9l-5 4z"],camera:["M3 6h18v14H3z","M12 9.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z","M8 6l1.5-2h5L16 6"],mail:["M3 5h18v14H3z","M3 7l9 6 9-6"],link:["M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1","M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"]};var Z=/^(https:\/\/[^\s<>"'`]{3,300}|mailto:[^\s<>"'`@]{1,64}@[^\s<>"'`@]{1,200})$/;function o(a,b){return typeof a==="string"?a.replace(/[\x00-\x1f<>{}]/g," ").replace(/\s+/g," ").trim().slice(0,b):"";}
function L(a,b){a=typeof a==="string"?a.trim():"";return Z.test(a)&&(b||a.indexOf("https://")===0)?a:"";}
function v(c){var a=c&&typeof c==="object"?c:{},b=[];(Array.isArray(a.links)?a.links:[]).forEach(function(a){if(b.length>=6||!a||typeof a!=="object")return;var name=o(a.name,40),c=L(a.url,true),d=m[a.shape]?a.shape:"link";if(name&&c)b.push({name:name,url:c,shape:d});});return{about:o(a.about,240),web:L(a.web,false),rights:o(a.rights,80),links:b};}
function w(a){var b={};if(!a||typeof a!=="object"||Array.isArray(a))return b;var c=v(a);["about","web","rights"].forEach(function(d){if(typeof a[d]==="string")b[d]=c[d];});if(Array.isArray(a.links))b.links=c.links;return b;}
function M(c,d){var a=v(c),b=w(d);Object.keys(b).forEach(function(c){a[c]=b[c];});return a;}
function an(a){if(!a||typeof a!=="object"||Array.isArray(a))return null;var b={band:a.band===0?0:1,name:a.name===0?0:1,foot:a.foot===0?0:1},c=w(a);Object.keys(c).forEach(function(a){b[a]=c[a];});return b;}
function aq(c,a){a=a||{};if(a.kind==="deck")return null;var b=M(c,a.set);return{about:b.about,web:b.web,webIcon:m.globe.slice(),links:b.links.map(function(a){return{name:a.name,url:a.url,shape:a.shape,icon:m[a.shape].slice()};}),date:o(a.date,40),rights:b.rights?"Copyright "+(/^\d{4}$/.test(String(a.year))?a.year+" ":"")+b.rights:""};}
function ax(d,b,c){var a=d&&b&&d.ways[b];return!a?"on":I[a[c]]?a[c]:"on";}
var aa=8*1048576,i={},E={},e=[],G={text:1,tspan:1,textpath:1,title:1,desc:1,a:1};var ab={script:1,noscript:1,template:1,iframe:1,object:1,textarea:1,title:1,xmp:1};var F={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\u00a0",copy:"\u00a9",reg:"\u00ae",trade:"\u2122",colon:":",lpar:"(",rpar:")",sol:"/",tab:" ",newline:" "};("svg g defs symbol use title desc path rect circle ellipse line polyline polygon text tspan textPath image a switch style linearGradient radialGradient stop pattern "+"clipPath mask marker filter feBlend feColorMatrix feComponentTransfer feComposite feConvolveMatrix feDiffuseLighting feDisplacementMap feDistantLight feDropShadow "+"feFlood feFuncA feFuncB feFuncG feFuncR feGaussianBlur feImage feMerge feMergeNode feMorphology feOffset fePointLight feSpecularLighting feSpotLight feTile "+"feTurbulence animate animateTransform animateMotion mpath set").split(" ").forEach(function(a){i[a.toLowerCase()]=a;});("viewBox preserveAspectRatio gradientUnits gradientTransform spreadMethod patternUnits patternContentUnits patternTransform clipPathUnits maskUnits maskContentUnits "+"filterUnits primitiveUnits markerUnits markerWidth markerHeight refX refY textLength lengthAdjust startOffset pathLength stdDeviation baseFrequency numOctaves "+"stitchTiles tableValues kernelMatrix kernelUnitLength edgeMode targetX targetY preserveAlpha surfaceScale specularConstant specularExponent diffuseConstant "+"limitingConeAngle pointsAtX pointsAtY pointsAtZ xChannelSelector yChannelSelector attributeName attributeType repeatCount repeatDur calcMode keyTimes keySplines "+"keyPoints systemLanguage").split(" ").forEach(function(a){E[a.toLowerCase()]=a;});function q(a){return String(a).replace(/&(?:#x([0-9a-f]{1,6})|#(\d{1,7})|([a-z]{2,8}));?/gi,function(e,c,d,b){if(b){b=b.toLowerCase();return Object.prototype.hasOwnProperty.call(F,b)?F[b]:e;}
var a=c?parseInt(c,16):+d;return a>0&&a<0x110000&&(a<0xd800||a>0xdfff)?String.fromCodePoint(a):"";}).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\ufffe\uffff]/g,"");}
function l(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function k(g,h){var e=g.indexOf(","),f=e>0&&e<200?/^\s*data:image\/(png|apng|jpe?g|webp|gif|svg\+xml)\s*((?:;[^;,]*)*)$/i.exec(g.slice(0,e)):null;if(!f)return"";var c=f[1].toLowerCase(),b=g.slice(e+1),a="",d;if(/;\s*base64\s*$/i.test(f[2])){b=b.replace(/\s+/g,"");if(!/^[A-Za-z0-9+\/=]+$/.test(b))return"";}else if(c!=="svg+xml")return"";else a=b;if(c!=="svg+xml")return"data:image/"+(c==="apng"?"png":c==="jpg"?"jpeg":c)+";base64,"+b;try{if(a)a=decodeURIComponent(a);else{a=atob(b);try{a=decodeURIComponent(escape(a));}catch(a){}}}catch(a){return"";}
d=h>3?{}:S(a,h+1);if(d.src)return d.src;return d.svg?"data:image/svg+xml;base64,"+btoa(unescape(encodeURIComponent(d.svg))):"";}
function V(a){return a.replace(/(?:-webkit-)?image-set\s*\(|\b(?:url|src|image|element|expression|cross-fade)\s*\(/gi,"none(").replace(/\b(?:https?|ftp|file|wss?|javascript|vbscript|data)\s*:/gi," ").replace(/\/\/[^\s"'()]*/g," ");}
function R(d,h){d=d.replace(/<!\[CDATA\[|\]\]>|<!--|-->/g," ").replace(/\/\*[\s\S]*?(?:\*\/|$)/g," ").replace(/[\u0000-\u001f]+/g," ").replace(/\\(?:0{0,4}([46][1-9a-f]|[57][0-9a])\s?|([g-z]))/gi,function(c,b,a){return a||String.fromCharCode(parseInt(b,16));}).replace(/@(?:import|namespace|charset)\b(?:"[^"]*"|'[^']*'|\([^)]*\)|[^;"'({}])*;?/gi," ");var g=/\burl\(\s*(?:"([^"]*)"|'([^']*)'|([^"'()\s]*))\s*\)/gi,c="",e=0,a,b,f;while((a=g.exec(d))){b=(a[1]!=null?a[1]:a[2]!=null?a[2]:a[3]||"").trim();c+=V(d.slice(e,a.index));e=g.lastIndex;if(/^#[^\s"'()<>\\]+$/.test(b))c+="url("+b+")";else if((f=k(b,h)))c+='url("'+f+'")';else c+=/^data:(?:font\/[\w.+-]+|application\/(?:x-)?font[\w.+-]*|application\/vnd\.ms-fontobject|application\/octet-stream)(?:;charset=[\w-]+)?;base64,[A-Za-z0-9+\/=]+$/i.test(b)?'url("'+b+'")':"none";}
return(c+V(d.slice(e))).trim();}
function aw(d,name,e,c){var b=name.toLowerCase(),a=q(e).replace(/\s+/g," ");if(!/^[a-z_][\w.-]*(?::[\w.-]+)?$/.test(b)||/^on/.test(b)||/^(?:src|srcset|srcdoc|base|action|formaction|ping|data|target|download|xmlns|nonce)$/.test(b))return null;if(b==="href"||b==="xlink:href"){a=a.trim();if(!/^#[^\s"'()<>\\]+$/.test(a))a=d==="image"||d==="feimage"?k(a,c):"";return a?[b,a]:null;}
if(b.indexOf(":")>=0)return b==="xml:space"||b==="xml:lang"?[b,a]:null;if(b==="style"||a.indexOf("(")>=0)a=R(a,c);else if(/^\s*\/\/|(?:https?|ftp|file|wss?|javascript|vbscript|data)\s*:/i.test(a))return null;return[E[b]||name,a];}
function U(b,l){var d=b.length,a=l+1,j=b.charAt(a)==="/",c,i,g,f,k,h,e=[];if(j)a++;c=a;while(a<d&&/[A-Za-z0-9:._-]/.test(b.charAt(a)))a++;if(a===c||!/[A-Za-z]/.test(b.charAt(c)))return null;var name=b.slice(c,a).toLowerCase();for(;;){while(a<d&&/\s/.test(b.charAt(a)))a++;if(a>=d)return null;i=b.charAt(a);if(i===">")return{end:a+1,close:j,self:false,name:name,attrs:e};if(i==="/"){if(b.charAt(a+1)===">")return{end:a+2,close:j,self:true,name:name,attrs:e};a++;continue;}
c=a;a++;while(a<d&&!/[\s=>\/]/.test(b.charAt(a)))a++;k=b.slice(c,a);h="";while(a<d&&/\s/.test(b.charAt(a)))a++;if(b.charAt(a)==="="){a++;while(a<d&&/\s/.test(b.charAt(a)))a++;g=b.charAt(a);if(g==='"'||g==="'"){f=b.indexOf(g,a+1);if(f<0)return null;h=b.slice(a+1,f);a=f+1;}
else{c=a;while(a<d&&!/[\s>]/.test(b.charAt(a)))a++;h=b.slice(c,a);}}
if(e.length<200)e.push([k,h]);}}
function S(E,t){var d=String(E==null?"":E);if(d.length>aa)return{why:"This page is too large for a logo."};var B=d.length,a=0,g=[],f=null,x=null,j=null,o=[],p="",n="",w=0,r,b,c,e,m,s,y,u,top;t=t||0;function v(){while(g.length)f.push("</"+i[g.pop()]+">");var a=f.join("");if(!j||a.length>j.body.length)j={at:x,body:a};f=null;}
while(a<B){r=d.indexOf("<",a);top=g.length?g[g.length-1]:"";if(!n&&top&&G[top]){c=q(d.slice(a,r<0?B:r));if(c)f.push(l(c));}
if(r<0)break;a=r;if(d.substr(a,4)==="<!--"){b=d.indexOf("-->",a+4);if(b<0)break;a=b+3;continue;}
if(d.substr(a,9)==="<![CDATA["){b=d.indexOf("]]>",a+9);if(b<0)break;if(!n&&top&&G[top])f.push(l(d.slice(a+9,b).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,"")));a=b+3;continue;}
if(d.charAt(a+1)==="!"||d.charAt(a+1)==="?"){b=d.indexOf(">",a);if(b<0)break;a=b+1;continue;}
c=U(d,a);if(!c){a++;continue;}
a=c.end;e=c.name;if(n){if(e===n){if(c.close){if(--w===0)n="";}else if(!c.self)w++;}continue;}
if(c.close){m=g.lastIndexOf(e);if(m>=0){while(g.length>m)f.push("</"+i[g.pop()]+">");if(!g.length)v();}
continue;}
if(e==="style"||(ab[e]&&!(e==="title"&&f))){if(c.self&&f)continue;b=d.slice(a).search(new RegExp("</"+e+"(?=[\\s>/])","i"));if(b<0)break;if(e==="style")o.push(q(d.slice(a,a+b)));a+=b;c=U(d,a);if(!c)break;a=c.end;continue;}
if(!f){if(e==="img"&&!p)c.attrs.forEach(function(a){if(!p&&a[0].toLowerCase()==="src")p=k(q(a[1]),t);});if(e!=="svg")continue;f=[];x={};}
u=!i[e];s=[];y={};for(m=0;!u&&m<c.attrs.length;m++){b=aw(e,c.attrs[m][0],c.attrs[m][1],t);if(!b||y[b[0]])continue;y[b[0]]=1;s.push(b);if(b[0]==="attributeName"&&/^\s*(?:on|(?:xlink:)?href)/i.test(b[1]))u=true;}
if(u){if(!c.self){n=e;w=1;}continue;}
if(!g.length)s.forEach(function(a){x[a[0]]=a[1];});else f.push("<"+i[e]+s.map(function(a){return" "+a[0]+'="'+l(a[1]).replace(/"/g,"&quot;")+'"';}).join("")+(c.self?"/>":">"));if(!c.self)g.push(e);else if(!g.length)v();}
if(f)v();if(!j||!j.body.replace(/<\/svg>$/,""))return p?{src:p}:{why:"This page holds no drawing or picture to use as a logo."};var h=j.at,z=/^\s*[-\d.e]+[\s,]+[-\d.e]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*$/i.exec(h.viewBox||""),C=/^\s*(\d*\.?\d+)(?:px)?\s*$/,D=C.exec(h.width||""),A=C.exec(h.height||"");delete h.width;delete h.height;if(D&&A){h.width=D[1];h.height=A[1];}else if(z){h.width=z[1];h.height=z[2];}
o=o.map(function(a){return R(a,t);}).filter(Boolean).join("\n");return{svg:'<svg xmlns="http://www.w3.org/2000/svg"'+(/ xlink:href="/.test(j.body)?' xmlns:xlink="http://www.w3.org/1999/xlink"':"")+Object.keys(h).map(function(a){return" "+a+'="'+l(h[a]).replace(/"/g,"&quot;")+'"';}).join("")+">"+(o?"<style>"+l(o)+"</style>":"")+j.body};}
function T(a){if(typeof a!=="string")return"";if(!/^data:image\/svg/i.test(a))return k(a,0);for(var b=0;b<e.length;b++)if(e[b][0]===a||e[b][1]===a)return e[b][1];var c=k(a,0);e.push([a,c]);if(e.length>24)e.shift();return c;}
function at(a){return S(a,0);}
function ao(a){(function c(a,b){if(!a||typeof a!=="object"||b>8)return;if(typeof a.src==="string"&&/^data:image\/svg/i.test(a.src))a.src=T(a.src);Object.keys(a).forEach(function(d){if(d!=="raw")c(a[d],b+1);});})(a,0);return a;}
ae.filelook={keptRules:{"@files":ao},htmlLogo:at,logoSrc:T,kit:{read:z,clean:t,box:K,share:W,MAX:H},carry:ai,things:X,inRow:av,PX:b,band:J,given:as,fonts:p,faced:am,ground:O,cols:u,ink:Q,spot:B,FOOT_SHAPES:m,foot:aq,footOf:M,footKeep:v,footSet:w,fileKeep:an,FORMS:D,forms:ar,steps:az,lit:ax,ICON:s,bar:ah};})();
