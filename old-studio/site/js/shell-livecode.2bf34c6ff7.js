
(function(){"use strict";var e=typeof window!=="undefined"?window:globalThis,o=(e.PORTAL=e.PORTAL||{});var f=10;var m=[0,10,16,26,18,24,16,18,22,22,26];var d=[null,[[1,16]],[[1,28]],[[1,44]],[[2,32]],[[2,43]],[[4,27]],[[4,31]],[[2,38],[2,39]],[[3,36],[2,37]],[[4,43],[1,44]]];var k=[null,[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];var a=[],c=[];(function(){var b=1;for(var d=0;d<255;d++){a[d]=b;c[b]=d;b<<=1;if(b&256)b^=0x11d;}for(var e=255;e<512;e++)a[e]=a[e-255];})();function h(b,d){return b&&d?a[c[b]+c[d]]:0;}
function w(f){var c=[1];for(var d=0;d<f;d++){var e=[];for(var b=0;b<=c.length;b++)e[b]=(b<c.length?c[b]:0)^(b>0?h(c[b-1],a[d]):0);c=e;}return c;}
function u(e,g){var f=w(g),c=e.concat(new Array(g).fill(0));for(var a=0;a<e.length;a++){var d=c[a];if(d)for(var b=0;b<f.length;b++)c[a+b]^=h(f[b],d);}
return c.slice(e.length);}
function j(d){var c=[];d=String(d);for(var b=0;b<d.length;b++){var a=d.charCodeAt(b);if(a>=0xd800&&a<0xdc00&&b+1<d.length){var e=d.charCodeAt(b+1);if(e>=0xdc00&&e<0xe000){a=0x10000+((a-0xd800)<<10)+(e-0xdc00);b++;}}
if(a<0x80)c.push(a);else if(a<0x800)c.push(0xc0|a>>6,0x80|a&63);else if(a<0x10000)c.push(0xe0|a>>12,0x80|a>>6&63,0x80|a&63);else c.push(0xf0|a>>18,0x80|a>>12&63,0x80|a>>6&63,0x80|a&63);}
return c;}
function t(a){return d[a].reduce(function(b,a){return b+a[0]*a[1];},0);}
function i(a){return 17+4*a;}
function G(i,k){var d=t(k),a=[],j=k<10?8:16;function c(d,c){for(var b=c-1;b>=0;b--)a.push(d>>b&1);}
c(4,4);c(i.length,j);i.forEach(function(a){c(a,8);});if(a.length>d*8)return null;c(0,Math.min(4,d*8-a.length));while(a.length%8)a.push(0);var b=[];for(var e=0;e<a.length;e+=8){var g=0;for(var f=0;f<8;f++)g=g<<1|a[e+f];b.push(g);}
for(var h=0;b.length<d;h++)b.push(h%2?0x11:0xec);return b;}
function C(j,i){var a=[],c=0,g=m[i];d[i].forEach(function(b){for(var e=0;e<b[0];e++){var d=j.slice(c,c+b[1]);c+=b[1];a.push({d:d,e:u(d,g)});}});var f=[],h=Math.max.apply(null,a.map(function(a){return a.d.length;}));for(var b=0;b<h;b++)a.forEach(function(a){if(b<a.d.length)f.push(a.d[b]);});for(var e=0;e<g;e++)a.forEach(function(a){f.push(a.e[e]);});return f;}
function v(d){var b=d,a=b;for(var c=0;c<10;c++)a=(a<<1)^((a>>>9)*0x537);return(b<<10|a)^0x5412;}
function E(c){var a=c;for(var b=0;b<12;b++)a=(a<<1)^((a>>>11)*0x1f25);return c<<12|a;}
function q(o){var a=i(o),l=[],f=[];for(var n=0;n<a;n++){l.push(new Array(a).fill(0));f.push(new Array(a).fill(false));}
function b(c,b,d){if(c<0||b<0||c>=a||b>=a)return;l[c][b]=d?1:0;f[c][b]=true;}
function j(f,e){for(var c=-1;c<=7;c++)for(var a=-1;a<=7;a++){var d=Math.max(Math.abs(c-3),Math.abs(a-3));b(f+c,e+a,c>=0&&c<=6&&a>=0&&a<=6&&d!==2);}}
j(0,0);j(0,a-7);j(a-7,0);for(var e=8;e<a-8;e++){b(6,e,e%2===0);b(e,6,e%2===0);}
var h=k[o],m=h.length-1;h.forEach(function(c,a){h.forEach(function(g,f){if((a===0&&f===0)||(a===0&&f===m)||(a===m&&f===0))return;for(var e=-2;e<=2;e++)for(var d=-2;d<=2;d++)b(c+e,g+d,Math.max(Math.abs(e),Math.abs(d))!==1);});});b(a-8,8,1);for(var c=0;c<9;c++){if(!f[8][c])b(8,c,0);if(!f[c][8])b(c,8,0);}for(var g=0;g<8;g++){b(8,a-1-g,0);b(a-1-g,8,0);}
if(o>=7)for(var d=0;d<18;d++){b(Math.floor(d/3),a-11+d%3,0);b(a-11+d%3,Math.floor(d/3),0);}
return{n:a,m:l,fn:f};}
function z(g,k){var f=g.n,c=[];k.forEach(function(b){for(var a=7;a>=0;a--)c.push(b>>a&1);});var e=0;for(var a=f-1;a>=1;a-=2){if(a===6)a=5;for(var b=0;b<f;b++)for(var d=0;d<2;d++){var h=a-d,j=((a+1)&2)===0,i=j?f-1-b:b;if(g.fn[i][h])continue;g.m[i][h]=e<c.length?c[e]:0;e++;}}}
var n=[function(b,a){return(b+a)%2===0;},function(a){return a%2===0;},function(b,a){return a%3===0;},function(b,a){return(b+a)%3===0;},function(b,a){return(Math.floor(b/2)+Math.floor(a/3))%2===0;},function(b,a){return b*a%2+b*a%3===0;},function(b,a){return(b*a%2+b*a%3)%2===0;},function(b,a){return((b+a)%2+b*a%3)%2===0;}];function x(a,h,m,o){var l=v(o),b=function(a){return l>>a&1;};for(var f=0;f<=5;f++)a[f][8]=b(f);a[7][8]=b(6);a[8][8]=b(7);a[8][7]=b(8);for(var g=9;g<15;g++)a[8][14-g]=b(g);for(var d=0;d<8;d++)a[8][h-1-d]=b(d);for(var e=8;e<15;e++)a[h-15+e][8]=b(e);a[h-8][8]=1;if(m>=7){var n=E(m);for(var c=0;c<18;c++){var k=n>>c&1,j=Math.floor(c/3),i=h-11+c%3;a[j][i]=k;a[i][j]=k;}}}
function B(d){var c=d.length,e=0,b,a;for(var h=0;h<2;h++)for(b=0;b<c;b++){var g=1,f=[];for(a=0;a<c;a++)f.push(h?d[a][b]:d[b][a]);for(a=1;a<=c;a++){if(a<c&&f[a]===f[a-1])g++;else{if(g>=5)e+=g-2;g=1;}}
for(a=0;a+11<=c;a++){var j=f.slice(a,a+11).join("");if(j==="10111010000"||j==="00001011101")e+=40;}}
for(b=0;b<c-1;b++)for(a=0;a<c-1;a++){var i=d[b][a];if(i===d[b][a+1]&&i===d[b+1][a]&&i===d[b+1][a+1])e+=3;}
var k=0;d.forEach(function(a){a.forEach(function(a){k+=a;});});e+=Math.floor(Math.abs(k*20-c*c*10)/(c*c))*10;return e;}
function y(l){if(typeof l!=="string"||!l)return null;var o=j(l),b=1,h=null;for(;b<=f;b++){h=G(o,b);if(h)break;}
if(!h)return null;var m=C(h,b),c=null;for(var e=0;e<8;e++){var a=q(b);z(a,m);for(var g=0;g<a.n;g++)for(var d=0;d<a.n;d++)if(!a.fn[g][d]&&n[e](g,d))a.m[g][d]^=1;x(a.m,a.n,b,e);var k=B(a.m);if(!c||k<c.s)c={s:k,k:e,m:a.m};}
return{v:b,n:i(b),mask:c.k,m:c.m};}
function g(a,b){return typeof a==="string"&&/^#[0-9A-Fa-f]{6}$/.test(a)?a:b;}
function D(b,a){if(!b||!Array.isArray(b.m))return"";a=a||{};var d=4,c=b.n+2*d,f=Math.max(16,Math.min(2000,+a.px||c*4)),e="";b.m.forEach(function(f,g){var a=0;while(a<b.n){if(!f[a]){a++;continue;}var c=a;while(a<b.n&&f[a])a++;e+="M"+(c+d)+" "+(g+d)+"h"+(a-c)+"v1h"+(c-a)+"z";}});return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+c+" "+c+'" width="'+f+'" height="'+f+'" shape-rendering="crispEdges" role="img" aria-label="'+(typeof a.label==="string"?a.label.replace(/[<>&"]/g,""):"")+'">'+'<rect width="'+c+'" height="'+c+'" fill="'+g(a.bg,"#FFFFFF")+'"/><path d="'+e+'" fill="'+g(a.ink,"#000000")+'"/></svg>';}
var l=(function(){var d=[];for(var b=0;b<256;b++){var a=b;for(var c=0;c<8;c++)a=a&1?0xedb88320^(a>>>1):a>>>1;d[b]=a>>>0;}return d;})();function s(c,d,e){var a=0xffffffff;for(var b=d;b<e;b++)a=l[(a^c[b])&255]^(a>>>8);return(a^0xffffffff)>>>0;}
function A(f,t){if(!f||!Array.isArray(f.m))return null;t=t||{};var n=4,p=Math.max(1,Math.min(16,Math.round(+t.scale||4))),a=(f.n+2*n)*p,c=[];for(var r=0;r<a;r++){c.push(0);var o=Math.floor(r/p)-n;for(var q=0;q<a;q++){var j=Math.floor(q/p)-n,v=o>=0&&j>=0&&o<f.n&&j<f.n&&f.m[o][j];c.push(v?0:255);}}
var i=[0x78,0x01],e=1,h=0;for(var g=0;g<c.length;g+=65535){var d=c.slice(g,g+65535),w=g+65535>=c.length?1:0;i.push(w,d.length&255,d.length>>8,~d.length&255,(~d.length>>8)&255);for(var l=0;l<d.length;l++)i.push(d[l]);}
for(var m=0;m<c.length;m++){e=(e+c[m])%65521;h=(h+e)%65521;}
i.push(h>>8&255,h&255,e>>8&255,e&255);var b=[137,80,78,71,13,10,26,10];function u(a){b.push(a>>>24&255,a>>>16&255,a>>>8&255,a&255);}
function k(f,d){u(d.length);var e=b.length;for(var c=0;c<4;c++)b.push(f.charCodeAt(c));for(var a=0;a<d.length;a++)b.push(d[a]);u(s(b,e,b.length));}
k("IHDR",[a>>>24&255,a>>>16&255,a>>>8&255,a&255,a>>>24&255,a>>>16&255,a>>>8&255,a&255,8,0,0,0,0]);k("IDAT",i);k("IEND",[]);return typeof Uint8Array==="function"?new Uint8Array(b):b;}
var b="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";function p(c){var e="";if(!c)return e;for(var a=0;a<c.length;a+=3){var f=c[a],g=a+1<c.length?c[a+1]:0,h=a+2<c.length?c[a+2]:0,d=f<<16|g<<8|h;e+=b[d>>18&63]+b[d>>12&63]+(a+1<c.length?b[d>>6&63]:"=")+(a+2<c.length?b[d&63]:"=");}
return e;}
function F(e,a){a=a&&typeof a==="object"?a:{};var b=typeof e==="string"&&/^[A-Za-z0-9_-]{1,80}$/.test(e)?e:"";var d=typeof a.own==="string"?a.own.trim().match(/^(https:\/\/[A-Za-z0-9.-]+(?::\d+)?)(\/[^\s#?<>"'`\\]*)?$/):null;if(d)return d[1]+(d[2]||"/")+(b?"#"+b:"");if(a.framed||a.file||typeof a.href!=="string")return"";var c=a.href.match(/^(https:\/\/[A-Za-z0-9.-]+(?::\d+)?)(\/[^\s#?<>"]*)?/);if(!c)return"";return c[1]+(c[2]||"/")+(b?"#"+b:"");}
function r(e,d,c,b,a){var f=(Array.isArray(e)?e:[]).filter(function(a){return Array.isArray(a)&&a.every(isFinite)&&!(a[0]<=d*0.02&&a[1]<=c*0.02&&a[0]+a[2]>=d*0.98&&a[1]+a[3]>=c*0.98);});return[[d-b-a,c-b-a],[a,c-b-a],[d-b-a,a],[a,a]].filter(function(a){return!f.some(function(c){return c[0]<a[0]+b&&c[0]+c[2]>a[0]&&c[1]<a[1]+b&&c[1]+c[3]>a[1];});})[0]||null;}
o.livecode={corner:r,VMAX:f,make:y,svg:D,png:A,b64:p,where:F,utf8:j};})();
