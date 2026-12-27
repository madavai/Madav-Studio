
(function(){"use strict";var r=typeof window!=="undefined"?window:globalThis,t=(r.PORTAL=r.PORTAL||{});var x=["over","click","in","across","value","drag","after"];var m=["grow","glow","count","turn","path","colour","draw","fade","shake","blink","show","look"];var k={click:1,"in":1,drag:1,after:1},u=["line","arc","wave","loop"];var o={over:"The pointer is over it",click:"It is clicked","in":"The slide comes in",across:"The pointer moves across the slide",value:"A value changes",drag:"It is dragged",after:"Another recipe ends"};var n={grow:"Grows",glow:"Glows",count:"Counts up",turn:"Turns",path:"Travels a path",colour:"Changes colour",draw:"Draws itself",fade:"Fades",shake:"Shakes",blink:"Blinks",show:"Shows or hides another thing",look:"Goes to look"};var e={n:6,s:[0.2,20],grow:[20,400],turn:[-1440,1440],count:[0,1e12],shake:[1,12],blink:[1,12],d:[-30,30],things:40};var d={s:0.8,grow:120,turn:360,shake:4,blink:3,c:"brand",pa:"line",dx:2,dy:0};var s={shape:1,text:1,pic:1,icon:1,table:1,chart:1,blk:1},H={shape:1,text:1,icon:1};var I=["brand","strong","ink","deep","dark","grey","white","panel"],j=/^#[0-9A-Fa-f]{6}$/,l=/^[A-Za-z][\w-]{0,39}$/,w=/^r[1-9]$/,F=/^k[1-9]$/;var G=0.08;function a(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function i(a,b){return typeof a==="number"&&isFinite(a)?Math.max(b[0],Math.min(b[1],a)):undefined;}
function c(a){return Math.round(a*100)/100;}
function b(a){a=+a;return a>0?(a<1?a:1):0;}
function K(a){return typeof a==="string"&&(I.indexOf(a)>=0||j.test(a))?(j.test(a)?a.toUpperCase():a):"";}
function y(a){return JSON.parse(JSON.stringify(a));}
function g(){return t.motion;}
function f(b){var a=g();return a&&a.figAt?a.figAt(b):-1;}
function p(a,b){if(!s[a])return[];return m.filter(function(c){return c==="count"?a==="text"&&!!(b&&b.figure):c==="colour"?!!H[a]:true;});}
function q(b,a){return b+":"+(a&&a.id);}
function N(b,r,h){if(!a(b)||x.indexOf(b.w)<0||m.indexOf(b.t)<0||p(r,h).indexOf(b.t)<0)return null;var f={id:w.test(b.id)?b.id:"",w:b.w};if(b.w==="value"){if(typeof b.ctl!=="string"||!l.test(b.ctl))return null;f.ctl=b.ctl;}
if(b.w==="after"){if(typeof b.of!=="string"||!l.test(b.of)||!w.test(b.after))return null;if(h&&b.of===h.id&&b.after===b.id)return null;f.of=b.of;f.after=b.after;}
f.t=b.t;var g;if(b.t==="grow"||b.t==="turn"||b.t==="shake"||b.t==="blink"){g=i(b.v,e[b.t]);f.v=g===undefined?d[b.t]:b.t==="shake"||b.t==="blink"?Math.round(g):c(g);}
else if(b.t==="count"){g=i(b.v,e.count);if(g!==undefined)f.v=c(g);}
else if(b.t==="glow"||b.t==="colour")f.c=K(b.c)||d.c;else if(b.t==="path"){f.pa=u.indexOf(b.pa)>=0?b.pa:d.pa;var j=i(b.dx,e.d),n=i(b.dy,e.d);f.dx=j===undefined?d.dx:c(j);f.dy=n===undefined?d.dy:c(n);}
else if(b.t==="fade")f.io=b.io==="out"?"out":"in";else if(b.t==="show"){var q=(Array.isArray(b.things)?b.things:[]).filter(function(a,d,c){return typeof a==="string"&&l.test(a)&&c.indexOf(a)===d&&!(h&&a===h.id&&b["do"]!=="hide");}).slice(0,e.things);if(!q.length)return null;f["do"]=b["do"]==="hide"?"hide":"show";f.things=q;}
else if(b.t==="look"){if(typeof b.lk!=="string"||!F.test(b.lk))return null;f.lk=b.lk;}
if(k[b.w]){var o=i(b.s,e.s);f.s=o===undefined?d.s:c(o);}
if(b.ease==="spring"||b.ease==="steady")f.ease=b.ease;return f;}
function J(f,d,c){if(!Array.isArray(f)||!s[d])return null;var a=[],b={};f.forEach(function(g){if(a.length>=e.n)return;var f=N(g,d,c);if(!f)return;if(f.id&&b[f.id])f.id="";if(f.id)b[f.id]=1;a.push(f);});a.forEach(function(c){if(c.id)return;for(var a=1;a<=9;a++)if(!b["r"+a]){c.id="r"+a;b[c.id]=1;return;}});a.forEach(function(a){if(a.w==="after"&&c&&a.of===c.id&&a.after===a.id)a.drop=1;});a=a.filter(function(a){if(a.drop)return false;return true;});return a.length?a:null;}
function L(f){var d=(Array.isArray(f)?f:[]).filter(a),b={};d.forEach(function(a){if(typeof a.id==="string")b[a.id]=a;});function h(c){var a=b[c];return!!a&&a.k!=="steps";}
d.forEach(function(c){if(!Array.isArray(c.rc))return;c.rc=c.rc.filter(function(d){if(!a(d))return false;if(d.w==="value"&&!(b[d.ctl]&&b[d.ctl].k==="ctl"))return false;if(d.t==="show"){d.things=(d.things||[]).filter(function(a){return a!==c.id||d["do"]==="hide"?h(a):false;});if(!d.things.length)return false;}
return true;});if(!c.rc.length)delete c.rc;});function e(c,d){var a=b[c];return a&&Array.isArray(a.rc)?a.rc.filter(function(a){return a.id===d;})[0]||null:null;}
for(var g=0;g<8;g++){var c=false;d.forEach(function(a){if(!Array.isArray(a.rc))return;a.rc=a.rc.filter(function(d){if(d.w!=="after")return true;if(!e(d.of,d.after)){c=true;return false;}
var h={},b={id:a.id,r:d};while(b&&b.r.w==="after"){var f=b.id+":"+b.r.id;if(h[f])break;h[f]=1;var g=e(b.r.of,b.r.after);b=g?{id:b.r.of,r:g}:null;}
if(b&&b.r.w==="after"){c=true;return false;}
return true;});if(!a.rc.length)delete a.rc;});if(!c)break;}
return f;}
function h(a,c){if(j.test(a||""))return a.toUpperCase();var b=c&&typeof c[a]==="string"?c[a]:"";return j.test(b)?b.toUpperCase():"";}
function A(c,b){var a=c.f||{};return h(c.k==="shape"?a.fill||"brand":a.c||"ink",b)||h("dark",b)||"#808080";}
function C(m,c,e){m=(Array.isArray(m)?m:[]).filter(a);c=c||{};e=e||{};var j=g(),i={things:{},keys:{},looks:[],busy:false},l={},p={};m.forEach(function(b){if(typeof b.id==="string")p[b.id]=b;if(!Array.isArray(b.rc)||!b.id)return;b.rc.forEach(function(c){if(a(c)&&c.id)l[q(b.id,c)]={q:b,r:c};});});if(!Object.keys(l).length)return i;var y=j?j.state(m.filter(function(a){return a.k==="ctl";}),{ctl:c.ctl||{}},{done:e.done,lists:e.lists}).ctl:{};var v=a(e.pin)?e.pin:{},r=a(c.k)?c.k:{},u=a(c.fired)?c.fired:{},t=a(c.ended)?c.ended:{},n=a(c.from)?c.from:null;function s(a){return(a.s||d.s)*1000;}
function x(i,j){var d=l[i];if(!d||j>12)return undefined;var a=d.r;if(e.done)return Infinity;if(a.w==="in")return e.calm?Infinity:Math.max(0,(+c.ms||0)-(n&&typeof n[d.q.id]==="number"?n[d.q.id]:0));if(a.w==="click"||a.w==="drag")return typeof u[i]==="number"?(e.calm?Infinity:u[i]):undefined;if(a.w==="after"){var f=a.of+":"+a.after,g=l[f];if(!g)return undefined;var b;if(k[g.r.w]){var h=x(f,j+1);if(h===undefined)return undefined;b=h===Infinity?Infinity:h-s(g.r);}
else b=typeof t[f]==="number"?t[f]:undefined;if(b===undefined||b<0)return undefined;return e.calm?Infinity:b;}
return undefined;}
function w(d){var g=l[d],a=g.r,m=g.q;if(Object.prototype.hasOwnProperty.call(v,d))return b(v[d]);if(e.done)return 1;if(k[a.w]){var f=x(d,0);if(f===undefined)return 0;var h=f===Infinity?1:b(f/s(a));if(h<1)i.busy=true;return h;}
if(a.w==="over"){var j=!!c.ptr&&(c.ptr.over||[]).indexOf(m.id)>=0;return!e.calm&&typeof r[d]==="number"?b(r[d]):j?1:0;}
if(a.w==="across")return c.ptr?b(c.ptr.x):0;if(a.w==="value")return y[a.ctl]?y[a.ctl].k:0;return 0;}
function o(a){return i.things[a]||(i.things[a]={sc:1,rot:0,dx:0,dy:0,op:1});}
Object.keys(l).forEach(function(m){var q=l[m],a=q.r,k=q.q;if(a.t==="look"){var n=w(m);i.keys[m]={k:n,e:n};if(n>0)i.looks.push({key:m,lk:a.lk,s:a.s,ease:a.ease});return;}
var g=w(m),d=j?j.ease(a.ease,g):g,c=o(k.id);i.keys[m]={k:g,e:d};if(a.t==="grow")c.sc*=1+(a.v/100-1)*d;else if(a.t==="turn")c.rot+=a.v*d;else if(a.t==="glow"){var u=h(a.c,e.palette)||A(k,e.palette);c.glow={c:u,a:Math.max(c.glow?c.glow.a:0,b(d))};}
else if(a.t==="colour"){var s=h(a.c,e.palette);if(s&&j)c.c=j.mix(A(k,e.palette),s,b(d));}
else if(a.t==="count"){var r=a.v!=null?a.v:j&&f(k)>=0?j.reads(k.paras[f(k)].t):null;if(r!=null)c.n=r*b(d);}
else if(a.t==="draw")c.draw=Math.min(c.draw==null?1:c.draw,b(d));else if(a.t==="fade")c.op*=a.io==="out"?1-b(d):b(d);else if(a.t==="shake"){if(g>0&&g<1)c.dx+=Math.sin(g*Math.PI*2*a.v)*G*(1-g);}
else if(a.t==="blink"){if(g>0&&g<1)c.op*=0.55+0.45*Math.cos(2*Math.PI*a.v*g);}
else if(a.t==="path"){var t=B(a,d);c.dx+=t[0];c.dy+=t[1];}
else if(a.t==="show")a.things.forEach(function(c){if(!p[c])return;o(c).op*=a["do"]==="hide"?1-b(d):b(d);});});if(!e.done&&a(c.drag))Object.keys(c.drag).forEach(function(d){var b=c.drag[d];if(!p[d]||!a(b))return;var e=o(d);e.dx+=+b.dx||0;e.dy+=+b.dy||0;});Object.keys(i.things).forEach(function(b){var a=i.things[b];a.sc=Math.round(a.sc*10000)/10000;a.rot=Math.round(a.rot*10)/10;a.dx=Math.round(a.dx*1000)/1000;a.dy=Math.round(a.dy*1000)/1000;a.op=Math.round(Math.max(0,Math.min(1,a.op))*1000)/1000;if(a.glow)a.glow.a=Math.round(a.glow.a*1000)/1000;if(a.draw!=null)a.draw=Math.round(a.draw*1000)/1000;});return i;}
function B(e,a){var c=e.dx,d=e.dy,f=Math.sqrt(c*c+d*d)||1;if(e.pa==="arc"){var i=Math.max(0.5,f*0.35);return[c*a,d*a-Math.sin(Math.PI*b(a))*i];}
if(e.pa==="wave")return[c*a,d*a+Math.sin(Math.PI*4*a)*Math.max(0.2,f*0.12)];if(e.pa==="loop"){var h=Math.max(0.3,f/2),g=Math.PI*2*a;return[Math.sin(g)*h*(c<0?-1:1),-(1-Math.cos(g))*h];}
return[c*a,d*a];}
function E(h,d){if(!a(h)||!d)return h;var b=y(h),e;if(d.sc!==1&&h.w>0){var p=h.w*d.sc,m=h.h*d.sc;b.x=c(h.x-(p-h.w)/2);b.y=c(h.y-(m-h.h)/2);b.w=c(p);b.h=c(m);}
if(d.dx||d.dy){b.x=c((b.x||0)+d.dx);b.y=c((b.y||0)+d.dy);}
if(d.rot){var o=((((+h.rot||0)+d.rot)%360)+360)%360;if(o)b.rot=Math.round(o*10)/10;else delete b.rot;}
if(d.op<0.01)b.hide=1;else if(d.op<1){e=b.f=b.f||{};e.op=Math.round((e.op!=null?e.op:100)*d.op);}
if(d.c){e=b.f=b.f||{};if(h.k==="shape")e.fill=d.c;else e.c=d.c;}
if(d.glow&&d.glow.a>0.5){e=b.f=b.f||{};var l=(Array.isArray(e.fx)?e.fx:[]).filter(function(b){return!a(b)||b.t!=="glow";});l.push({t:"glow",b:10,a:40,c:d.glow.c});e.fx=l.slice(0,8);}
if(d.n!=null&&Array.isArray(b.paras)){var j=g(),n=f(b);if(j&&n>=0){var i=b.paras[n],k=Array.isArray(i.runs)?i.runs.filter(function(b){return a(b)&&j.reads(b.t)!=null;})[0]:null;if(k){k.t=j.figure(k.t,d.n);i.t=i.runs.map(function(a){return a.t||"";}).join("");}else{i.t=j.figure(i.t,d.n);delete i.runs;}}}
delete b.rc;return b;}
function D(a,b){return a.w==="click"&&(a.t==="grow"||a.t==="turn"||(a.t==="colour"&&b.k==="shape")||(a.t==="fade"&&a.io==="out")||a.t==="show");}
function P(d,e){d=(Array.isArray(d)?d:[]).filter(a);e=e||{};var i={},g=[],c=0,b=0;d.forEach(function(d){if(!Array.isArray(d.rc))return;d.rc.forEach(function(f){if(!a(f)||f.t==="look")return;if(!e.still&&D(f,d)){c++;i[q(d.id,f)]=f.t==="show"&&f["do"]!=="hide"?1:0;var j={id:d.id,t:f.t};if(f.v!=null)j.v=f.v;if(f.t==="colour")j.c=h(f.c,e.palette);if(f.io)j.io=f.io;if(f.s)j.s=f.s;if(f.t==="show"){j["do"]=f["do"];j.things=f.things.slice();}
g.push(j);}else b++;});});if(!c&&!b)return{objs:d,clicks:[],said:[],n:0};var j=C(d,null,{done:true,pin:i,palette:e.palette,lists:e.lists}),k=d.map(function(a){var b=j.things[a.id];return b?E(a,b):a.rc?(function(){var b=y(a);delete b.rc;return b;})():a;});var f=[];if(c)f.push(c===1?"1 recipe on a click is the file's own trigger.":c+" recipes on a click are the file's own triggers.");if(b)f.push(b===1?"1 recipe stands in its finished state.":b+" recipes stand in their finished state.");return{objs:k,clicks:g,said:f,n:c+b};}
function z(e,c,d,a){a=a||{};var b={w:e,t:c};if(e==="value"){if(!a.ctl)return null;b.ctl=a.ctl;}
if(e==="after"){if(!a.of||!a.after)return null;b.of=a.of;b.after=a.after;}
if(c==="show"){if(!a.things||!a.things.length)return null;b["do"]=a["do"]==="hide"?"hide":"show";b.things=a.things.slice();}
if(c==="count"&&d&&f(d)>=0&&g()){var h=g().reads(d.paras[f(d)].t);if(h!=null)b.v=h;}
if(c==="glow"||c==="colour")b.c=c==="colour"?(d&&d.k==="shape"&&(d.f||{}).fill==="strong"?"brand":"strong"):"brand";if(c==="path"){b.pa="arc";b.dx=2;b.dy=0;}
if(c==="fade")b.io=e==="over"||e==="click"?"out":"in";if(c==="look"){if(!a.look)return null;b.lk=a.look;}
return b;}
var v=[["over","grow"],["click","glow"],["in","fade"],["in","count"],["click","turn"],["across","path"],["value","colour"],["in","draw"]];function O(b,a){a=a||{};var c=p(b&&b.k,{figure:f(b)>=0});return v.filter(function(b){return c.indexOf(b[1])>=0&&(b[0]!=="value"||!!a.ctl);}).map(function(c){return{k:c[0]+"-"+c[1],w:c[0],t:c[1],rc:z(c[0],c[1],b,a)};});}
function M(a){return a&&o[a.w]&&n[a.t]?o[a.w]+" · "+n[a.t]:"";}
t.recipes={WHENS:x,THENS:m,TIMED:k,PATHS:u,LIM:e,DFLT:d,WHEN_W:o,THEN_W:n,can:p,key:q,clean:J,held:L,state:C,path:B,wear:E,twin:P,twinOf:D,first:z,PRESETS:v,presets:O,line:M};})();
