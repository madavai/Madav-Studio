
(function(){var n=(window.PORTAL=window.PORTAL||{});var e="portal.basket",f=40;function v(a,b){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b);}
function k(a){return/^[a-z0-9][a-z0-9-]{0,60}$/.test(String(a||""));}
function d(a){if(!a||typeof a!=="object"||Array.isArray(a)||!k(a.from))return null;var b={from:String(a.from)};if(/^[\w-]{1,40}$/.test(String(a.std||"")))b.std=String(a.std);else if(a.kpi&&typeof a.kpi==="object"&&!Array.isArray(a.kpi)){var c="";try{c=JSON.stringify(a.kpi);}catch(a){return null;}if(c.length>6000)return null;b.kpi=JSON.parse(c);["id","tab","at","over","hide","shows","se","pk"].forEach(function(a){delete b.kpi[a];});}else return null;var d=v(a.name,80);if(d)b.name=d;if(k(a.at))b.at=String(a.at);return b;}
function c(a){return a.from+"\u0001"+(a.std?"s"+a.std:"k"+JSON.stringify(a.kpi));}
function a(a){var g=a&&typeof a==="object"&&Array.isArray(a.list)?a.list:[],e={},b=[];g.forEach(function(h){var a=d(h);if(!a||b.length>=f)return;var g=c(a);if(e[g])return;e[g]=1;b.push(a);});return{list:b,keep:a&&a.keep?1:0};}
function j(f,g){var b=d(g);if(!b)return false;var e=c(b);return a(f).list.some(function(a){return c(a)===e;});}
function o(e,g){var b=a(e),c=d(g);if(!c||j(b,c))return{b:b,added:false,full:false};if(b.list.length>=f)return{b:b,added:false,full:true};b.list.push(c);return{b:b,added:true,full:false};}
function p(g,h){var b=a(g),e=d(h);if(!e)return b;var f=c(e);b.list=b.list.filter(function(a){return c(a)!==f;});return b;}
function q(c){var b=a(c);b.list=[];return b;}
function t(c,d){var b=a(c);b.keep=d?1:0;return b;}
function l(c){var b={};a(c).list.forEach(function(a){b[a.at||a.from]=1;});return Object.keys(b).length;}
function u(c){var d=a(c).list.length,b=l(c);return d+" from "+b+(b===1?" dashboard":" dashboards");}
function w(e,c){var a=d(e);if(!a)return null;var b={id:String(c||""),type:"far",from:a.from,size:"w6"};if(a.std){b.std=a.std;if(a.name)b.name=a.name;}else{b.kpi=a.kpi;if(a.kpi.size&&/^w(3|4|5|6|8|9|12)$/.test(String(a.kpi.size)))b.size=a.kpi.size;delete b.kpi.size;}
return b;}
var g=null,b=null,h=null;function m(){var d="";try{d=localStorage.getItem(e)||"";}catch(a){d="";}
if(d===g&&b)return{list:b.list.slice(),keep:b.keep};try{b=a(d?JSON.parse(d):null);}catch(c){b=a(null);}
g=d;h={};b.list.forEach(function(a){h[c(a)]=1;});return{list:b.list.slice(),keep:b.keep};}
function i(){var a="";try{a=localStorage.getItem(e)||"";}catch(b){a="";}if(!a)return 0;if(a!==g||!b)m();return b.list.length;}
function r(b){if(!i())return false;var a=d(b);return!!a&&!!h[c(a)];}
function s(c){var b=a(c);try{if(b.list.length||b.keep)localStorage.setItem(e,JSON.stringify(b));else localStorage.removeItem(e);}catch(a){return false;}
try{document.dispatchEvent(new CustomEvent("portal:basket"));}catch(a){}
return true;}
n.collect={KEY:e,MAX:f,clean:a,count:i,holds:r,has:j,add:o,drop:p,empty:q,keeping:t,pages:l,says:u,tile:w,read:m,keep:s};})();
