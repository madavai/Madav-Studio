
(function(){var f=(window.PORTAL=window.PORTAL||{});var e=40;function o(a,b){return String(a==null?"":a).replace(/[\u0000-\u001f<>]/g," ").replace(/\s+/g," ").trim().slice(0,b);}
function h(a){return/^[a-z0-9][a-z0-9-]{0,60}$/.test(String(a||""));}
function b(a){if(!a||typeof a!=="object"||Array.isArray(a)||!h(a.from))return null;var b={from:String(a.from)};if(/^[\w-]{1,40}$/.test(String(a.std||"")))b.std=String(a.std);else if(a.kpi&&typeof a.kpi==="object"&&!Array.isArray(a.kpi)){var c="";try{c=JSON.stringify(a.kpi);}catch(a){return null;}if(c.length>6000)return null;b.kpi=JSON.parse(c);["id","tab","at","over","hide","shows","se","pk"].forEach(function(a){delete b.kpi[a];});}else return null;var d=o(a.name,80);if(d)b.name=d;if(h(a.at))b.at=String(a.at);return b;}
function c(a){return a.from+"\u0001"+(a.std?"s"+a.std:"k"+JSON.stringify(a.kpi));}
function a(a){var g=a&&typeof a==="object"&&Array.isArray(a.list)?a.list:[],f={},d=[];g.forEach(function(h){var a=b(h);if(!a||d.length>=e)return;var g=c(a);if(f[g])return;f[g]=1;d.push(a);});return{list:d,keep:a&&a.keep?1:0};}
function g(f,g){var d=b(g);if(!d)return false;var e=c(d);return a(f).list.some(function(a){return c(a)===e;});}
function j(f,h){var c=a(f),d=b(h);if(!d||g(c,d))return{b:c,added:false,full:false};if(c.list.length>=e)return{b:c,added:false,full:true};c.list.push(d);return{b:c,added:true,full:false};}
function k(g,h){var d=a(g),e=b(h);if(!e)return d;var f=c(e);d.list=d.list.filter(function(a){return c(a)!==f;});return d;}
function l(c){var b=a(c);b.list=[];return b;}
function m(c,d){var b=a(c);b.keep=d?1:0;return b;}
function i(c){var b={};a(c).list.forEach(function(a){b[a.at||a.from]=1;});return Object.keys(b).length;}
function n(c){var d=a(c).list.length,b=i(c);return d+" from "+b+(b===1?" dashboard":" dashboards");}
function p(e,d){var a=b(e);if(!a)return null;var c={id:String(d||""),type:"far",from:a.from,size:"w6"};if(a.std){c.std=a.std;if(a.name)c.name=a.name;}else{c.kpi=a.kpi;if(a.kpi.size&&/^w(3|4|5|6|8|9|12)$/.test(String(a.kpi.size)))c.size=a.kpi.size;delete c.kpi.size;}
return c;}
var d=f.cutKeepingAppAlone.basketKept({small:function(){return localStorage;},clean:a,one:b,sig:c,told:function(){document.dispatchEvent(new CustomEvent("portal:basket"));}});f.collect={KEY:d.KEY,MAX:e,clean:a,count:d.count,holds:d.holds,has:g,add:j,drop:k,empty:l,keeping:m,pages:i,says:n,tile:p,read:d.read,keep:d.keep};})();
