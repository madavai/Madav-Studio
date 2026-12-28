
(function(){var c=(typeof window!=="undefined"?(window.PORTAL=window.PORTAL||{}):(globalThis.PORTAL=globalThis.PORTAL||{}));function b(a){a=+a;return isFinite(a)&&a>0?a:0;}
function a(g){var d=(Array.isArray(g)?g:[]).map(b),c=d.reduce(function(a,b){return a+b;},0),a=[],f=0;if(!(c>0))return{total:0,parts:[]};var e=-1;d.forEach(function(b,a){if(b>0)e=a;});d.forEach(function(b,d){if(!(b>0))return;f+=b;a.push({i:d,v:b,top:d===e?100:Math.round(f/c*10000)/100});});a.forEach(function(c,b){c.z=a.length-b;});return{total:c,parts:a};}
function e(e){var d=Array.isArray(e)?e:[],c=a(d),b=a(d.map(function(a){return-a;}));return{up:c,down:b,hi:c.total,lo:b.total?-b.total:0};}
function f(c){var a=0;return(Array.isArray(c)?c:[]).map(function(c){a+=b(c);return a;});}
function d(c){var b=[];for(var a=Math.max(0,Math.floor(+c||0))-1;a>=0;a--)b.push(a);return b;}
c.stack={parts:a,signed:e,tops:f,order:d};})();
