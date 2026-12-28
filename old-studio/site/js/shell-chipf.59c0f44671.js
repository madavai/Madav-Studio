
(function(){"use strict";var a=typeof window!=="undefined"?window:globalThis;a.PORTAL=a.PORTAL||{};var g=7,f=23,j=59,e=/^[\w-]{1,60}$/;function i(d,name,b){var a=[],c={};b=b||g;(Array.isArray(d)?d:[]).slice().sort(function(a,b){return(+b[1]||0)-(+a[1]||0);}).forEach(function(e){if(a.length>=b||!Array.isArray(e))return;var d="";try{d=String(name(e[0])==null?"":name(e[0])).replace(/\s+/g," ").trim().slice(0,40);}catch(a){d="";}
if(!d||c[d])return;c[d]=1;a.push(d);});return a;}
function k(f,g,d){var c=!!(d&&d.month);var a=[],b={};(Array.isArray(f)?f:[]).forEach(function(d){if(!d||d.k!=="chart"||typeof d.from!=="string"||!e.test(d.from)||b[d.from])return;b[d.from]=1;var f=null;try{f=g(d.from);}catch(a){f=null;}
((f&&f.dims)||[]).forEach(function(b){if(b&&(c||b.key!=="month")&&e.test(String(b.key)))a.push({pg:d.from,dim:String(b.key),label:String(b.label||b.key)});});});return a;}
function m(c,d){var b=a.PORTAL.dctl;return b&&b.fits?b.fits(c,d):c==="chips";}
function c(a){return a&&a.k==="ctl"&&Array.isArray(a.fl)&&a.fl.length===2&&Array.isArray(a.list)&&m(a.ck,a.fl[1]==="month"?"month":"member")?a.fl:null;}
function l(b){var a=c(b);return!a?"":a[1]==="month"?"month":"member";}
function d(c){var b=null;try{b=a.PORTAL.farWake?a.PORTAL.farWake(c):null;}catch(a){b=null;}return b&&b.filt&&b.lens?b:null;}
function o(g,b,e){var c=d(g),a=null;if(!c)return[];try{a=c.filt(null);}catch(b){a=null;}if(!a)return[];if(b==="month")return a.list("month").map(function(a){return String(a[0]);}).sort().slice(-f).map(function(b){return String(a.name("month",b));});return i(a.list(b),function(c){return a.name(b,c);},e);}
function h(d,e){var a=null;try{a=d.filt(null);}catch(b){a=null;}if(!a)return null;var c=a.list("month");for(var b=0;b<c.length;b++)if(String(a.name("month",c[b][0]))===e)return String(c[b][0]);return null;}
var b=typeof WeakMap==="function"?new WeakMap():null;function n(k,f,j){if(!f||!b)return false;var g=a.PORTAL,l=function(a){return!g.core||!g.core.allowed||g.core.allowed(a.ck==="chips"?"chipf":"ctl","slides");};var e=b.get(f)||{},i=false;b.set(f,e);(Array.isArray(k)?k:[]).forEach(function(a){var b=c(a);if(!b||!l(a))return;var g=typeof j==="function"?j(a.id):undefined;if(a.ck==="range"&&b[1]==="month"){var m=Array.isArray(g)&&g.length===2?g:[a.at||0,a.at2==null?a.list.length-1:a.at2],y=a.list.length,n=function(a){return Math.max(0,Math.min(y-1,Math.round(+a||0)));},o=Math.min(n(m[0]),n(m[1])),p=Math.max(n(m[0]),n(m[1]));var u=b[0]+"|month|"+o+"-"+p;if(e[a.id]===u)return;var r=d(b[0]);if(!r)return;var A=f[b[0]]||(f[b[0]]=r.lens()),t=[];for(var s=o;s<=p;s++){var x=h(r,String(a.list[s]));if(x)t.push(x);}
if(!t.length)return;try{if(o===0&&p===y-1&&e[a.id]===undefined){e[a.id]=u;return;}A.set("month",t);}catch(a){return;}
e[a.id]=u;i=true;return;}
if(typeof g!=="number")g=a.at||0;g=Math.max(0,Math.min(a.list.length-1,Math.round(g)));var k=g>0?String(a.list[g]):"",v=b[0]+"|"+b[1]+"|"+k;if(e[a.id]===v)return;if(!k&&e[a.id]===undefined){e[a.id]=v;return;}
var q=d(b[0]);if(!q)return;var w=f[b[0]]||(f[b[0]]=q.lens());var z=k&&b[1]==="month"?h(q,k):k;if(k&&!z)return;try{if(k)w.set(b[1],[z]);else w.drop(b[1]);}catch(a){return;}
e[a.id]=v;i=true;});return i;}
a.PORTAL.chipf={MAX:g,LIST:f,LONG:j,pick:i,dims:k,chip:c,drives:l,members:o,lay:n};})();
