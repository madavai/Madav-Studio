
(function(){"use strict";var a=(window.PORTAL=window.PORTAL||{});a.dbOpen=function(name,a){return new Promise(function(e,d){try{if(!window.indexedDB){d(new Error("no store"));return;}
var c=false,b=indexedDB.open(name,1);b.onupgradeneeded=function(){c=true;a.forEach(function(a){b.result.createObjectStore(a);});};b.onsuccess=function(){e({d:b.result,made:c});};b.onerror=function(a){if(a&&a.preventDefault)a.preventDefault();d(b.error);};}catch(a){d(a);}});};})();
