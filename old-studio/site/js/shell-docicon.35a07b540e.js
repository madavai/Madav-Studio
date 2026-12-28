
(function(){var e=(typeof window!=="undefined"?(window.PORTAL=window.PORTAL||{}):this.PORTAL||(this.PORTAL={}));var a={dashboard:["M4 4h7v9H4z","M13 4h7v5h-7z","M13 11h7v9h-7z","M4 15h7v5H4z"],presentation:["M3 4h18v12H3z","M12 16v4","M8 20h8","M7 12l3-3 2 2 4-4"]};var b=/^[\w.:-]{1,80}$/,d=200;function c(a){return a&&typeof a==="object"&&typeof a.ic==="string"&&a.ic?a:null;}
function f(a,g){var e={},f=typeof g==="function"?g:c;if(!a||typeof a!=="object"||Array.isArray(a))return e;Object.keys(a).filter(function(a){return b.test(a)&&a!=="__proto__";}).slice(0,d).forEach(function(c){var b=f(a[c]);if(b)e[c]=b;});return e;}
function g(b){return Array.isArray(b)&&b.length?b.slice():typeof b==="string"&&a[b]?a[b].slice():a.dashboard.slice();}
function h(e,d,f){var a=e&&b.test(String(d||""))?c(e[d]):null;return a?{own:a}:{def:g(f)};}
function i(f,e,g){var a={};Object.keys(f&&typeof f==="object"?f:{}).forEach(function(b){a[b]=f[b];});if(!b.test(String(e||"")))return a;if(c(g)){if(!(e in a)&&Object.keys(a).length>=d)return a;a[e]=g;}else delete a[e];return a;}
e.docicon={KIND:a,clean:f,of:h,set:i};})();
