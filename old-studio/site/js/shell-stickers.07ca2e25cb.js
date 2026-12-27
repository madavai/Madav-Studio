
(function(){"use strict";var b=typeof window!=="undefined"?window:globalThis;b.PORTAL=b.PORTAL||{};var g=["ly","top","share","run"],a={ly:"yoy",share:"share",run:"run"};var m={ly:"Against last year",top:"Top 3",share:"Share of the total",run:"Running total"};function d(a){return!!a&&typeof a==="object"&&!Array.isArray(a);}
function f(a){return g.indexOf(a)>=0;}
function l(b){if(a[b])return[["calc",a[b]]];if(b==="top")return[["top",3],["rank",true]];return[];}
function j(b){if(a[b])return[["calc",""]];if(b==="top")return[["top",0],["rank",false]];return[];}
function i(b,c){if(!d(b))return false;if(a[c])return b.calc===a[c];if(c==="top")return+b.top===3;return false;}
function e(b,c){var a=[];(Array.isArray(b)?b:[]).forEach(function(b){b=String(b);if(f(b)&&a.indexOf(b)<0&&i(c,b))a.push(b);});return a;}
function o(a){return Array.isArray(a.dims)?a.dims:[];}
function h(c,d){var b={},a="";c.forEach(function(c){c=String(c);b[c]=1;if(c.slice(0,4)>a)a=c.slice(0,4);});return c.some(function(c){c=String(c);return(!d||c.slice(0,4)===a)&&b[(+c.slice(0,4)-1)+c.slice(4)]===1;});}
function k(i,b,e){e=e||{};if(!f(b))return"This sticker is not known here.";if(!d(i))return"This chart cannot wear a sticker.";var g=o(i),c=!g.length,a=g.length===1&&g[0]==="month";if(i.form==="text"||i.kind)return"A sticker goes on a chart.";if(b==="ly"){if(!e.month)return"This data has no months, so there is no last year.";if(!a&&!c)return"Against last year needs a chart by month, or one figure.";if(Array.isArray(e.have)&&!h(e.have,c))return"Against last year needs a month and the same month a year before: there is none here.";}
if(b==="run"&&!a)return"A running total needs a chart by month.";if(b==="share"&&(c||a))return"Share of the total needs a grouping other than the month.";if(b==="top"&&(c||a))return"Top 3 needs a grouping other than the month.";return"";}
function n(a){return JSON.parse(JSON.stringify(a));}
function c(e,d,f){var c=e;for(var b=0;b<d.length;b++){var a=null;try{a=f(c,d[b][0],d[b][1]);}catch(b){a=null;}if(!a||a.why||!a.d)return{why:(a&&a.why)||"This chart cannot be shown that way."};c=a.d;}
return{d:c};}
function p(b,d,q,m){if(typeof m!=="function")return{why:"This chart cannot be changed here."};var o=k(b,d,q);if(o)return{why:o};var i=e(b.sk,b);if(i.indexOf(d)>=0)return{d:n(b),same:true};var h=a[d]?i.filter(function(b){return a[b];})[0]||"":"";var f=c(b,l(d),m);if(f.why)return f;var p=i.filter(function(a){return a!==h;}).concat([d]);var g=c(f.d,[["sk",p]],m);if(g.why)return g;var j={d:g.d};if(h)j.took=h;return j;}
function q(a,g,i,h){if(typeof h!=="function")return{why:"This chart cannot be changed here."};if(!f(g)||!d(a))return{why:"This sticker is not on this chart."};var b=c(a,j(g),h);if(b.why)return b;return c(b.d,[["sk",e(a.sk,a).filter(function(a){return a!==g;})]],h);}
function name(d,e,f){var a=b.PORTAL.register,c=a&&a.words?a.words("sticker:"+d,e||"en",f):null;return c&&c.name?c.name:m[d]||d;}
b.PORTAL.stickers={IDS:g.slice(),CALC:a,sets:l,offs:j,holds:i,keep:e,before:h,own:k,drop:p,peel:q,name:name};})();
