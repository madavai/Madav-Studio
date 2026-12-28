
PORTAL.exact=(function(){var b=10000,c=9007199254740991;var a={S:b,on:true,counts:{plain:0}};function g(d){if(typeof d!=="number"||!isFinite(d))return null;var a=Math.round(d*b);return a/b===d&&Math.abs(a)<=c?a:null;}
function f(d,g){if(d==null)d=0;if(!a.on)return d+g;if(typeof g==="number"){var f=Math.round(g*b),e=d===0?0:Math.round(d*b),h=e+f;if(f/b===g&&e/b===d&&f<=c&&f>=-c&&e<=c&&e>=-c&&h<=c&&h>=-c)return h/b;}
a.counts.plain++;return d+g;}
function i(a){return a/b;}
function l(c){var b=0;for(var a=0;a<c.length;a++)b=f(b,c[a]);return b;}
function m(b){var a=Math.round(Math.abs(b));return b<0&&a?-a:a;}
function d(e){var a=Math.abs(e),c,d;if(a>=1&&a<1000){c=a<100?100:10;d=g(a);a=Math.round(d===null?a*c:d*c/b)/c;if(a%1)return(e<0?"-":"")+a;}
if(!(a>0&&a<1))return(e<0?"-":"")+String(Math.round(a)).replace(/\B(?=(\d{3})+(?!\d))/g,",");c=a.toFixed(4);if(!+c)c=a.toFixed(Math.min(20,Math.ceil(-Math.log(a)/Math.LN10)));c=c.replace(/\.?0+$/,"")||"0";return(e<0&&c!=="0"?"-":"")+c;}
function j(c){var a=Math.abs(c),b=a>=10||!a?String(Math.round(a)):a.toFixed(1);if(a&&!+b)b=d(+a.toPrecision(1));return(c<0&&+b?"-":"")+b+"%";}
function h(a){return a==null?"":Math.abs(a)<1?+d(a):Math.round(a*100)/100;}
function e(b,c){var a=b.toFixed(c).split(".");a[0]=a[0].replace(/\B(?=(\d{3})+(?!\d))/g,",");return a.join(".");}
function k(h,c){if(h==null||isNaN(h))return"\u2013";var a=c.nf||"",b=c.dec===""||c.dec==null?null:+c.dec,f=Math.abs(h),g;if(a==="acc"&&!f)return"\u2013";var i=a==="cur"||a==="acc"||(a!=="num"&&c.money)?c.cur||"":"",j=a==="cur"||a==="acc"?"":c.tail||"";g=a==="k"?e(f/1e3,b==null?1:b)+"K":a==="mil"?e(f/1e6,b==null?2:b)+"M":b==null?d(f):e(f,b);return a==="acc"?(h<0?"("+i+g+")":i+g):(h<0?"-":"")+i+g+j;}
function n(name){name=String(name==null?"":name);return/^[A-Z][^A-Z]*$/.test(name)?name.charAt(0).toLowerCase()+name.slice(1):name;}
a.shape=k;a.plain=d;a.cell=h;a.pct=j;a.word=n;a.units=g;a.add=f;a.of=i;a.sum=l;a.whole=m;return a;})();
PORTAL.howmade=(function(){var a={avg:["average","avg","\u00d8"],sum:["sum","sum","\u03a3"],div:["divided","div.","\u00f7"]},e=0.6;function c(){return PORTAL.shell&&PORTAL.shell.lang;}
function d(b,c,d){if(b)return b==="div"?"div":"avg";var a=PORTAL.ingest&&PORTAL.ingest.page;return a&&a.rated&&a.rated(String(c==null?"":c),d||{})?"sum":"";}
function i(a){return!a||a.way||a.made?"":a.over?"div":a.avg||a.mean?"avg":a.how||(a.sum===true?d(false,a.label,{money:a.cur}):"");}
function b(d){var b=c();return a[d].map(function(a,c){return c<2&&b&&b.t?b.t(a):a;});}
function j(a,c,d){return(c==null?"\u2013":b("div")[0]+" "+d)+" "+(c===1?a.one:a.many);}
function h(h,f){var d=h.createElement("span"),i=d.appendChild(h.createElement("i")),e=c(),g=function(){var a=b(f);d.title=a[0];d.setAttribute("aria-label",a[0]);d.setAttribute("data-s",a[1]);};d.className="howm howm-"+f;d.setAttribute("role","img");i.setAttribute("data-z",a[f][2]);if(e&&e.told)e.told(d,g);else g();return d;}
function g(b,j,i){if(!a[j]||!b)return b;var f=b.ownerDocument,d=b.querySelector("[data-acc]"),g=h(f,j),e,c;if(d&&d.children.length>1){d.style.alignItems="baseline";d.insertBefore(g,d.children[1]);return b;}
e=f.createElement("span");e.className="howm-f";while(b.firstChild)e.appendChild(b.firstChild);c=b.appendChild(f.createElement("span"));c.className="howm-b"+(i==="left"?" howm-l":"");if(i==="left"){c.appendChild(e);c.appendChild(g);}else{c.appendChild(g);c.appendChild(e);if(i==="center")c.appendChild(f.createElement("span")).className="howm-e";}return b;}
function f(c,d){return!a[c]?"":b(c).filter(function(b,a){return(a<2?b.length*e:1)<=d;})[0]||"";}
return{of:d,measure:i,words:b,told:j,lay:g,fit:f};})();
