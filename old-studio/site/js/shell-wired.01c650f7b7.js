
(function(){"use strict";var f=typeof window!=="undefined"?window:globalThis,l=(f.PORTAL=f.PORTAL||{});var k=["slider","dial","stepper"],c=5,j=/^[A-Za-z0-9_-]{1,40}$/,i=/^=[A-Za-z0-9_.,+\-*\/^()<>=&%" ]{1,200}$/,e=["A1","B1","C1","D1","E1"];var a=[["mul","*","×"],["add","+","+"],["sub","-","−"],["div","/","÷"]];function b(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function n(a,g,self){if(!b(a)||typeof a.fm!=="string")return undefined;var f=a.fm.replace(/\s+/g," ").trim();if(!i.test(f))return undefined;var e=(Array.isArray(a["in"])?a["in"]:[]).filter(function(a,c,b){return typeof a==="string"&&j.test(a)&&a!==self&&b.indexOf(a)===c&&(!Array.isArray(g)||g.indexOf(a)>=0);}).slice(0,c);if(e.length<2)return undefined;var d=Math.round(+a.gw);if(!(d>=0&&d<e.length))d=0;return{fm:f,"in":e,gw:d};}
function h(f,b){var d=a.filter(function(a){return a[0]===f;})[0]||a[0];b=Math.max(2,Math.min(c,Math.round(+b)||2));return"="+e.slice(0,b).join(d[1]);}
function p(c,d){var b="";a.forEach(function(a){if(!b&&h(a[0],d)===String(c).replace(/\s+/g,""))b=a[0];});return b;}
function q(e,d){var b=String(e||"").replace(/^=/,""),c=Array.isArray(d)?d:[];a.forEach(function(a){if(a[1]!=="+")b=b.split(a[1]).join(" "+a[2]+" ");else b=b.split("+").join(" + ");});return b.replace(/\b([A-E])1\b/g,function(d,b){var a=b.charCodeAt(0)-65;return c[a]?String(c[a]):d;}).replace(/\s+/g," ").trim();}
function m(b){var a=Math.round(+b*1e9)/1e9;return{t:isFinite(a)?a.toFixed(9).replace(/\.?0+$/,""):""};}
function d(f,h,g){if(!b(f)||typeof g!=="function")return NaN;var c=(Array.isArray(h)?h:[]).slice(0,f["in"].length).map(m);while(c.length<e.length)c.push({t:""});c.push({fm:f.fm,t:""});var a=null;try{a=g({rows:[c]});}catch(b){a=null;}
var d=a&&a[0]&&a[0][c.length-1];return d&&typeof d.v==="number"&&isFinite(d.v)?d.v:NaN;}
function g(d,a){var c=+d.lo,b=+d.hi;if(!isFinite(a))return undefined;if(isFinite(c)&&a<c)a=c;if(isFinite(b)&&a>b)a=b;return d.ck==="stepper"?Math.round(a):Math.round(a*1e6)/1e6;}
function o(k,f,i,j){var e=(Array.isArray(k)?k:[]).filter(function(a){return b(a)&&typeof a.id==="string";}),a={},c={};e.forEach(function(b){a[b.id]=b;});var h=function(b){return b===f?+i:+(a[b]||{}).at;};e.forEach(function(q){var e=q.wf;if(!b(e)||!Array.isArray(e["in"]))return;if(e["in"].indexOf(f)>=0){var x=g(q,d(e,e["in"].map(h),j));if(x!==undefined&&x!==+q.at)c[q.id]=x;return;}
if(q.id!==f)return;var s=e["in"][e.gw||0],o=a[s];if(!o)return;var v=+o.lo,u=+o.hi,y=+i;if(!(isFinite(v)&&isFinite(u)&&u>v&&isFinite(y)))return;var r=function(b){var a=e["in"].map(function(a){return a===s?b:h(a);});return d(e,a,j)-y;};var l=v,m=u,k=r(l),n=r(m),z=Math.abs(k)<=Math.abs(n)?l:m;if(isFinite(k)&&isFinite(n)&&k*n<=0){for(var A=0;A<60;A++){var w=(l+m)/2,p=r(w);if(!isFinite(p))break;if(k*p<=0){m=w;n=p;}else{l=w;k=p;}}
z=Math.abs(k)<=Math.abs(n)?l:m;}
var t=g(o,z);if(t!==undefined&&t!==+o.at)c[s]=t;});return c;}
l.wired={KINDS:k,OPS:a,NIN:c,clean:n,make:h,opOf:p,words:q,value:d,follow:o};})();
