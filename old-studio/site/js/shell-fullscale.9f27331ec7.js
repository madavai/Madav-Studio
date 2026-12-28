
(function(){var f=(window.PORTAL=window.PORTAL||{});var a=1440,e=9/16,d=1,c=3;function b(a,b){a=+a;return isFinite(a)&&a>0?a:b;}
function g(g){g=g||{};var h=b(g.width,a),i=b(g.natural,a),j=b(g.height,h*e);var f=Math.min(h/i,j/(i*e));f=Math.round(Math.max(d,Math.min(c,f))*100)/100;return{scale:f,width:Math.round(h/f)};}
f.fullscale={scale:g,laptop:a,floor:d,ceiling:c};})();
