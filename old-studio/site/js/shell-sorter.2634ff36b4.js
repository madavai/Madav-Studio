
(function(){"use strict";var b=window.PORTAL=window.PORTAL||{},d="http://www.w3.org/2000/svg";function a(e,c,d){var b=document.createElement(e),a;for(a in c||{}){if(c[a]==null)continue;if(a==="text")b.textContent=c[a];else if(a==="cls")b.className=c[a];else b.setAttribute(a,c[a]);}
(d||[]).forEach(function(a){if(a!=null)b.appendChild(typeof a==="string"?document.createTextNode(a):a);});return b;}
function e(b){var a=document.createElementNS(d,"svg");a.setAttribute("viewBox","0 0 24 24");a.setAttribute("aria-hidden","true");a.setAttribute("class","icon");(b||[]).forEach(function(c){var b=document.createElementNS(d,"path");b.setAttribute("d",c);a.appendChild(b);});return a;}
function c(d,a,f,b,c){c=c||{};a=(a||[]).filter(function(a){return d.indexOf(a)>=0;});if(d.indexOf(b)<0)return{sel:a,anchor:f,open:!c.ctrl&&!c.shift};if(c.shift){var e=d.indexOf(f!=null&&d.indexOf(f)>=0?f:a.length?a[a.length-1]:b),g=d.indexOf(b),h=d.slice(Math.min(e,g),Math.max(e,g)+1);return{sel:c.ctrl?a.concat(h.filter(function(b){return a.indexOf(b)<0;})):h,anchor:d[e],open:false};}
if(c.ctrl)return{sel:a.indexOf(b)>=0?a.filter(function(a){return a!==b;}):a.concat([b]),anchor:b,open:false};return{sel:a,anchor:b,open:true};}
var g=["M5 12h.01","M12 12h.01","M19 12h.01"],h=["M12 5v14","M5 12h14"];function f(z,f){f=f||{};var d={sel:[],anchor:null,items:[],dead:false};var i=a("div",{cls:"so"}),n=a("div",{cls:"so-line",role:"status","aria-live":"polite"}),j=a("div",{cls:"so-grid"+(f.cls?" "+f.cls:""),role:"list","aria-label":f.label||null});i.appendChild(n);i.appendChild(j);z.appendChild(i);function v(a){return b.shell&&b.shell.lang?b.shell.lang.t(a):a;}
function k(){return!!f.can;}
function m(){return d.items.filter(function(a){return!a.can||a.can.choose!==false;}).map(function(a){return a.key;});}
function u(b){var a=null;Array.prototype.forEach.call(j.querySelectorAll(".so-tile[data-key]"),function(c){if(!a&&c.getAttribute("data-key")===String(b))a=c;});return a;}
function o(){Array.prototype.forEach.call(j.querySelectorAll(".so-tile"),function(b){var a=d.sel.indexOf(b.getAttribute("data-key"))>=0;b.classList.toggle("on",a);if(k())b.setAttribute("aria-selected",String(a));});t();}
function t(){n.textContent="";var e=f.words||["tile","tiles"],b=f.line?f.line():null;if(d.sel.length){n.appendChild(a("b",{cls:"so-count",id:"so-count",text:d.sel.length+" "+(d.sel.length===1?e[0]:e[1])+" chosen"}));var c=a("button",{type:"button",cls:"so-lb",id:"so-none",text:"Let go"});c.title=v("Choose nothing (Esc)");c.addEventListener("click",function(){l([]);});n.appendChild(c);}
if(b&&b.text&&!(Date.now()-(b.at||0)>PORTAL.said.MS))PORTAL.said.say((b.was?b.was+": ":"")+b.text,{key:[b.at||"",b.text,b.was||""].join("|"),as:"slides",undo:b.undo||false,redo:b.redo});}
function l(b){var a=m();d.sel=(b||[]).filter(function(b){return a.indexOf(b)>=0;});if(!d.sel.length)d.anchor=null;o();}
/*app<*/
function w(c,b){if(PORTAL.menu.of(c)){PORTAL.menu.of(c).shut();return;}
var g=d.sel.indexOf(b)>=0?d.sel.slice():[b],e=f.menu?f.menu(b,g)||[]:[];if(!e.length)return;if(d.sel.indexOf(b)<0&&d.sel.length)l([]);PORTAL.menu.open({by:c,host:i,side:"end",cls:"so-menu",line:"so-mi",rows:e.map(function(b){return b.head?{head:b.head,cls:"so-mh"}:{k:b.k||null,bad:b.bad,on:b.on||null,ic:b.icon||a("span",{cls:"so-mgap mn-i"}),t:b.name,own:b.own,s:b.keys,key:true,fn:function(){b.fn();}};})});}
if(f.order)PORTAL.reorder(j,{of:".so-cell[data-mv]",key:function(a){return a.getAttribute("data-mv");},order:f.order,keys:function(b){var a=b.getAttribute("data-mv");return!k()?[]:d.sel.indexOf(a)>=0?d.sel.slice():[a];}});function y(a){return!!a&&(/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName||"")||a.isContentEditable);}
function q(e,p){if(d.dead||!k()||!i.isConnected||e.defaultPrevented)return;var b=f.keys||{},n=e.ctrlKey||e.metaKey,a=e.key,h=d.sel.length?d.sel.slice():p?[p]:[];function g(){e.preventDefault();e.stopPropagation();}
if(a==="Escape"){if(d.sel.length){l([]);g();}return;}
if(n&&!e.shiftKey&&(a==="z"||a==="Z")){if(b.undo){g();b.undo();}return;}
if(n&&(a==="y"||a==="Y"||(e.shiftKey&&(a==="z"||a==="Z")))){if(b.redo){g();b.redo();}return;}
if(n&&(a==="a"||a==="A")){g();l(m());return;}
if((a==="Delete"||a==="Backspace")&&!n&&!e.altKey){if(b.del&&h.length){g();b.del(h);}return;}
if(n&&(a==="d"||a==="D")){if(b.dup&&h.length){g();b.dup(h);}return;}
if(n&&(a==="c"||a==="C")){var r=window.getSelection&&window.getSelection();if(b.copy&&h.length&&(!r||r.isCollapsed)){g();b.copy(h);}return;}
if(n&&(a==="v"||a==="V")){if(b.paste){g();b.paste(h.length?h[h.length-1]:"");}return;}
if(p&&!n&&!e.altKey&&(a==="ArrowLeft"||a==="ArrowRight")){var t=Array.prototype.slice.call(j.querySelectorAll(".so-tile[data-key]")),v=t.indexOf(u(p)),q=t[v+(a==="ArrowRight"?1:-1)];if(q){g();q.focus();if(e.shiftKey){var s=c(m(),d.sel,d.anchor==null?p:d.anchor,q.getAttribute("data-key"),{shift:true});d.sel=s.sel;d.anchor=s.anchor;o();}}}}
function r(b){if(d.dead||!i.isConnected){p();return;}
if(!i.getClientRects().length||y(b.composedPath?b.composedPath()[0]:b.target))return;if(document.querySelector(".pz-back, #ed, .ac-box")||PORTAL.presenting())return;var a=b.composedPath?b.composedPath()[0]:b.target,c=i.contains(a),e=!a||a===document.body||a===document.documentElement||(a.getRootNode&&a.getRootNode()===i.getRootNode()&&!a.closest("button, a, [tabindex]"));if(c&&a.closest&&a.closest(".so-tile"))return;if(c||e)q(b,null);}
function p(){document.removeEventListener("keydown",r);}
document.addEventListener("keydown",r);
/*>app*/
function x(b,r){var p=k()&&(!b.can||b.can.choose!==false),j=a("span",{cls:"so-draw"+(b.wait?" wait":"")}),i=null;try{i=!b.wait&&b.draw?b.draw(320):null;}catch(a){i=null;}
if(i)j.appendChild(i);else if(b.wait)j.appendChild(a("span",{cls:"so-wait",text:b.wait}));var name=a("span",{cls:"so-name"},[b.n!=null?a("small",{cls:"so-n","aria-hidden":"true",text:String(b.n)},b.off?[b.off()]:[]):null,a("b",{text:b.name,translate:b.own?"no":null,title:b.name}),b.mark?a("span",{cls:"pill ready",text:b.mark}):null]);var n=a(b.href?"a":"div",{cls:"item so-tile"+(b.cls?" "+b.cls:"")+(b.wait?" wait":""),href:b.href||null,"data-key":b.key,title:b.note||null,draggable:b.href?"false":null},[j,name]);var h=a("div",{cls:"so-cell",role:"listitem"},[n]);if(b.own&&PORTAL.shell&&PORTAL.shell.lang)PORTAL.shell.lang.named(h,b.name);n.addEventListener("click",function(a){var e=c(m(),d.sel,d.anchor,b.key,{ctrl:p&&(a.ctrlKey||a.metaKey),shift:p&&a.shiftKey});if(!e.open){a.preventDefault();d.sel=e.sel;d.anchor=e.anchor;o();return;}
d.anchor=e.anchor;if(f.open){a.preventDefault();f.open(b.key,a);}});
/*app<*/
if(k()){n.addEventListener("keydown",function(a){q(a,b.key);});if(f.order&&(!b.can||b.can.move!==false))h.setAttribute("data-mv",b.key);if(f.menu&&(!b.can||b.can.menu!==false)){var l=a("button",{type:"button",cls:"so-more","aria-label":"More for "+(b.own||!PORTAL.shell||!PORTAL.shell.lang?b.name:PORTAL.shell.lang.t(b.name)),title:"More","aria-haspopup":"menu","aria-expanded":"false"},[e(g)]);l.addEventListener("click",function(a){a.preventDefault();a.stopPropagation();w(l,b.key);});h.appendChild(l);h.classList.add("more");}}
/*>app*/
return h;}
function s(){if(d.dead)return;var b=document.activeElement&&i.contains(i.getRootNode().activeElement)?(i.getRootNode().activeElement.getAttribute("data-key")||""):"";d.items=(f.items?f.items():[])||[];var g=m();d.sel=d.sel.filter(function(a){return g.indexOf(a)>=0;});j.textContent="";d.items.forEach(function(b,a){j.appendChild(x(b,a));});(k()?(typeof f.add==="function"?f.add():f.add)||[]:[]).forEach(function(b){var c=a("button",{type:"button",cls:"item add so-add",id:b.id||null,title:b.note||null},[a("span",{cls:"so-draw add"},[e(b.icon||h)]),a("span",{cls:"so-name"},[a("b",{},[b.name])])]);c.addEventListener("click",function(){b.fn();});j.appendChild(a("div",{cls:"so-cell",role:"listitem"},[c]));});o();if(b){var c=u(b);if(c)c.focus({preventScroll:true});}}
s();return{paint:s,line:t,chosen:function(){return d.sel.slice();},choose:l,items:function(){return d.items.slice();},focus:function(){var a=j.querySelector(".so-tile[data-key]");if(a)a.focus({preventScroll:true});},destroy:function(){d.dead=true;clearTimeout(d.saidT); /*app<*/ p(); /*>app*/ i.remove();}};}
f.pick=c;b.sorter=f;})();
(function(){var d=window.PORTAL=window.PORTAL||{},a=null,b=[];function c(a,b){return String(a==null?"":a).replace(/\s+/g," ").trim().slice(0,b||80);}
function i(b){var a=d.shell&&d.shell.lang;return b&&a&&a.t?a.t(b):b;}
function g(a,b,c){return c?"A name cannot be empty. "+c:b&&b!==a?"A name cannot be empty. Type “"+b+"” to give its own name back.":a?"A name cannot be empty: “"+a+"” stays.":"A name cannot be empty.";}
function h(e,d,l){var i="",j=false;function k(b){i=c(b,d.max);j=true;a=e;}
function h(m,n){if(!j)return;j=false;if(a===e)a=null;var k=c(e.value,d.max),h=false;if(m&&!k&&i){if(d.empty)d.empty(g(i,d.own,d.how));}
else if(m&&k!==i&&d.keep)h=d.keep(k)!==false;l(h,i);if(d.done)d.done(h,!!n);b.forEach(function(a){if(a[0]===e)setTimeout(function(){f(e);},0);});}
e.addEventListener("keydown",function(a){a.stopPropagation();if(a.key==="Enter"){a.preventDefault();h(true,true);}
else if(a.key==="Escape"){a.preventDefault();h(false,true);}
else if(a.key==="Tab"&&d.tab){a.preventDefault();h(true);d.tab(a.shiftKey);}});e.addEventListener("blur",function(){h(true);});if(d.live)e.addEventListener("input",function(){if(j)d.live(c(e.value,d.max));});e._end=h;return k;}
function j(d,b){b=b||{};if(!d||!d.parentNode)return null;var j=d.ownerDocument||document,g=b.was!=null?b.was:d.textContent,a=j.createElement("input");a.type="text";a.className="ipl"+(b.cls?" "+b.cls:"");if(b.id)a.id=b.id;a.maxLength=b.max||80;a.value=c(g,b.max);a.spellcheck=false;a.autocomplete="off";if(b.hint)a.placeholder=i(b.hint);a.setAttribute("translate","no");if(b.label)a.setAttribute("aria-label",a.title=i(b.label));var e=!b.over&&d.parentNode.closest?d.parentNode.closest("a"):null,f=e?e.getAttribute("draggable"):null;if(e)e.setAttribute("draggable","false");var k=h(a,b,function(){if(e){if(f==null)e.removeAttribute("draggable");else e.setAttribute("draggable",f);}if(!a.parentNode)return;if(b.over)a.remove();else a.parentNode.replaceChild(d,a);});["click","dblclick","pointerdown","mousedown","contextmenu","dragstart"].forEach(function(b){a.addEventListener(b,function(a){a.stopPropagation();if(b==="click")a.preventDefault();});});if(b.over)b.over.appendChild(a);else d.parentNode.replaceChild(a,d);k(g);try{a.focus({preventScroll:true});}catch(b){a.focus();}a.select();return a;}
function k(a,c){var b=h(a,c||{},function(b,c){if(!b)a.value=c;a.blur();});a.addEventListener("focus",function(){b(a.value);});return a;}
function e(b,a){while(a){if(a===b)return true;a=a.parentNode||a.host;}return false;}
function f(a){var c=b.filter(function(b){return b[0]===a;});b=b.filter(function(b){return b[0]!==a;});c.forEach(function(a){a[2]();});}
function l(g,i){var d=a&&a.isConnected&&e(g,a)?a:null,c,h;if(!d){c=document.activeElement;while(c&&c.shadowRoot&&c.shadowRoot.activeElement)c=c.shadowRoot.activeElement;h=!!c&&(c.nodeName==="TEXTAREA"||(c.nodeName==="INPUT"&&!/^(checkbox|radio|button|submit|file|range|color)$/.test(c.type)));if(!h||!e(g,c))return false;d=c;}
if(i&&!b.some(function(a){return a[0]===d&&a[1]===g;})){b.push([d,g,i]);if(d!==a)d.addEventListener("blur",function(){setTimeout(function(){f(d);},0);},{once:true});}
return true;}
d.inplace={edit:j,field:k,clean:c,needs:g,wait:l,on:function(b){return!!a&&a.isConnected&&(!b||e(b,a));}};})();
