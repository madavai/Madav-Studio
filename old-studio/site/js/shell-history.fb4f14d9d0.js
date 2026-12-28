
(function(e){var b=e.PORTAL=e.PORTAL||{},c=900,d=50,f=800,a=null;function i(h){h=h||{};var v=typeof h.limit==="number"&&h.limit>=1?Math.floor(h.limit):d,q=typeof h.change==="function"?h.change:null;var k,n=typeof h.back==="function"?h.back:null;var e=[],f=[],j=0,g=null;function t(a){return a&&typeof a.now==="number"?a.now:Date.now();}
function i(c){if(c!=="push"&&a&&a.line===k)a=null;if(b.history.moved)b.history.moved(k,c);if(q){try{q();}catch(a){}}}
function r(b){if(n)a={line:k,back:n,t:b};}
function m(a){return typeof a==="function"?a():a;}
function w(h,d){var b=d&&d.burst!=null&&d.burst!==false?String(d.burst):"",a=t(d);if(b&&g&&g.key===b&&a-g.t<c){g.t=a;r(a);return false;}
e.push({s:m(h)});l();f=[];g=b?{key:b,t:a}:null;r(a);i("push");return true;}
function l(){var a=e.filter(function(a){return!a.w;}).length;while(a>v){if(!e.shift().w)a--;j++;while(e.length&&e[0].w){e.shift();j++;}}}
function z(b){if(!e.length)return null;var a=e.pop();f.push({s:m(b),w:a.w});g=null;i();return a.s;}
function x(b){if(!f.length)return null;var a=f.pop();e.push({s:m(b),w:a.w});l();g=null;i();return a.s;}
function A(a,c){if(!a.length&&!c.length)return;var b=function(a){return{s:a,w:true};};e=e.concat(a.map(b));f=c.map(b);if(!a.length&&f.length)f[f.length-1].w=undefined;l();g=null;i("push");}
function o(){return j+e.length;}
function y(a){return Math.max(0,o()-(+a||0));}
function s(c){var a=(+c||0)-j;if(!(a>=0)||a>=e.length)return null;var b=e[a].s;e.length=a;f=[];g=null;i();return b;}
function u(){if(!e.length)return null;var a=e.pop().s;g=null;i();return a;}
function p(a){return a.map(function(a){return a.s;});}
return k={push:w,undo:z,redo:x,can:function(){return{undo:e.length>0,redo:f.length>0};},size:function(){return e.length;},top:function(){return e.length?e[e.length-1].s:null;},next:function(){return f.length?f[f.length-1].s:null;},all:function(){return{undos:p(e),redos:p(f)};},lay:function(a){e.concat(f).forEach(function(b){b.s=a(b.s);});},some:function(a){return e.some(function(b){return!!a(b.s);});},words:A,mark:o,since:y,back:s,drop:u,cut:function(){if(f.length){f=[];i("push");}},calm:function(){g=null;},clear:function(){e=[];f=[];g=null;i();}};}
function j(e,f,a){var c={},b=a&&a.p||null,d=String(f==null?"":f);Object.keys(e||{}).forEach(function(a){var d=String(e[a]);c[a]=b&&b[a]===d?b[a]:d;});return{p:c,r:a&&a.r===d?a.r:d};}
function g(a,b){var d=a&&a.p||{},e=b&&b.p||{},c=[];Object.keys(d).forEach(function(a){if(d[a]!==e[a])c.push(a);});Object.keys(e).forEach(function(a){if(!(a in d))c.push(a);});return{keys:c,rest:(a?a.r:"")!==(b?b.r:"")};}
function h(b){var c=typeof b==="number"?b:Date.now();return a&&c-a.t<f&&a.line.size()?{line:a.line,back:a.back}:null;}
b.history={make:i,just:h,moved:null,picture:j,changed:g,BURST:c,LIMIT:d};})(typeof window!=="undefined"?window:globalThis);
