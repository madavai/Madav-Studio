/*!
 * Madav icon picker — a drop-in icon chooser for any HTML page. No framework needed.
 *
 * 1. Put madav-icon-picker.js and madav-icon-data.js in the same folder of your project.
 * 2. Load the picker once:   <script src="madav-icon-picker.js"></script>
 * 3. Open it from any button:
 *
 *      MadavIconPicker.open().then(function (icon) {
 *        if (!icon) return;                       // the person closed it
 *        myCanvas.insertAdjacentHTML('beforeend', icon.svg);
 *      });
 *
 *    To change an icon already on the page:  MadavIconPicker.edit(svgElement)
 *
 * The person picks an icon, then chooses static or animated, how it plays (always or on hover),
 * the line weight and the colour. You get back { name, svg, settings }.
 *
 * Icon shapes: Lucide (ISC licence), unchanged. Animations: plain CSS inside each SVG.
 * Styled with the Madav House theme. Reads data-theme="light" on <html> for the light face.
 */
(function () {
  'use strict';
  if (window.MadavIconPicker) return;

  var here = (document.currentScript && document.currentScript.src) || '';
  var API = {};
  API.version = '1.0.0';
  API.dataUrl = here ? new URL('madav-icon-data.js', here).href : 'madav-icon-data.js';
  // Swatches offered under "Colour". "currentColor" means the icon takes the text colour around it.
  API.colors = [
    { name: 'Match text', value: 'currentColor' },
    { name: 'Madav blue', value: '#06aefe' },
    { name: 'Ink', value: '#26221a' },
    { name: 'White', value: '#ffffff' },
    { name: 'Ember', value: '#d95926' },
    { name: 'Jade', value: '#199e70' },
    { name: 'Gold', value: '#c98500' },
    { name: 'Rose', value: '#e87ba4' },
    { name: 'Violet', value: '#a371f7' }
  ];
  var DEF = { name: null, motion: 'animated', play: 'loop', weight: 1.5, color: 'currentColor', size: 24 };
  var HEX = /^#[0-9a-f]{6}$/i;
  var STORE = 'madav-icon-picker';

  /* ---------- data ---------- */
  var DATA = null, BY = null, loading = null;
  function load() {
    if (DATA) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise(function (res, rej) {
      if (window.MadavIconData) return res();
      var s = document.createElement('script');
      s.src = API.dataUrl; s.async = true;
      s.onload = function () { window.MadavIconData ? res() : rej(new Error('Icon data was empty')); };
      s.onerror = function () { rej(new Error('Could not load ' + API.dataUrl)); };
      document.head.appendChild(s);
    }).then(function () {
      DATA = window.MadavIconData;
      BY = new Map(DATA.icons.map(function (i) { return [i[0], i]; }));
    }).catch(function (e) { loading = null; throw e; });
    return loading;
  }
  API.ready = load;

  /* ---------- settings and SVG output ---------- */
  function norm(s) {
    s = Object.assign({}, DEF, s || {});
    var w = Math.round(Math.min(3, Math.max(0.5, +s.weight || DEF.weight)) * 4) / 4;
    var size = Math.round(+s.size || DEF.size);
    return {
      name: BY && BY.has(s.name) ? s.name : null,
      motion: s.motion === 'static' ? 'static' : 'animated',
      play: s.play === 'hover' ? 'hover' : 'loop',
      weight: w,
      color: HEX.test(s.color) ? String(s.color).toLowerCase() : 'currentColor',
      size: Math.min(512, Math.max(8, size))
    };
  }
  function css(name, scope, prefix) {
    return BY.get(name)[2].replace(/@(?=[ >])/g, scope).replace(/%(?=[a-z])/g, prefix + name + '-');
  }
  function animEls(name) {
    return BY.get(name)[3].map(function (e, i) { return e.replace(/^<(\w+)/, '<$1 class="e' + (i + 1) + '" pathLength="1"'); }).join('');
  }
  function label(name) { return name.replace(/-/g, ' '); }

  // The finished SVG for a set of settings. Needs the data loaded (use API.svg for the async form).
  function svgNow(settings) {
    if (!DATA) throw new Error('Call MadavIconPicker.ready() first');
    var s = norm(settings);
    if (!s.name) throw new Error('Unknown icon: ' + (settings && settings.name));
    var anim = s.motion === 'animated';
    var cls = 'mi-' + s.name + '-' + s.play;
    var head = '<svg xmlns="http://www.w3.org/2000/svg" width="' + s.size + '" height="' + s.size + '" viewBox="0 0 24 24" fill="none" stroke="' + s.color +
      '" stroke-width="' + s.weight + '" stroke-linecap="round" stroke-linejoin="round" class="madav-icon' + (anim ? ' ' + cls : '') +
      '" data-icon="' + s.name + '" data-motion="' + s.motion + '" data-play="' + s.play + '" data-weight="' + s.weight + '" data-color="' + s.color +
      '" role="img" aria-label="' + label(s.name) + '">';
    if (!anim) return head + BY.get(s.name)[3].join('') + '</svg>';
    var scope = s.play === 'hover' ? '.' + cls + ':hover' : '.' + cls;
    return head + '<style>.' + cls + ' *{transform-box:view-box}' + css(s.name, scope, 'mi-') +
      '@media (prefers-reduced-motion:reduce){.' + cls + ' *{animation:none!important}}</style>' + animEls(s.name) + '</svg>';
  }
  API.svgNow = svgNow;
  API.svg = function (settings) { return load().then(function () { return svgNow(settings); }); };
  API.settingsOf = function (el) {
    if (!el || !el.getAttribute || !el.getAttribute('data-icon')) return null;
    return {
      name: el.getAttribute('data-icon'), motion: el.getAttribute('data-motion'), play: el.getAttribute('data-play'),
      weight: +el.getAttribute('data-weight'), color: el.getAttribute('data-color'), size: +el.getAttribute('width') || DEF.size
    };
  };
  API.names = function () { return load().then(function () { return DATA.icons.map(function (i) { return i[0]; }); }); };

  /* ---------- the dialog ---------- */
  var STYLE = [
    ':host{all:initial;position:fixed;inset:0;z-index:200;display:none;',
    '--canvas:rgb(23,21,18);--panel:rgb(32,31,28);--tint:rgba(233,228,220,.07);--at:rgba(6,174,254,.16);--line:rgba(233,228,220,.11);--line2:rgba(233,228,220,.22);',
    '--text:rgb(239,234,226);--text2:rgb(170,163,150);--text3:rgb(156,149,137);--accent:#06aefe;--adown:rgb(5,139,203);--on:#fff;',
    '--scrim:rgba(12,11,9,.6);--shadow:0 12px 32px rgba(0,0,0,.45);--scroll:rgba(233,228,220,.12);--well:rgba(233,228,220,.035);',
    '--ft:"Madav Display",Fraunces,Georgia,"Times New Roman",serif;--fr:"Source Serif 4","Madav Text",Inter,"Segoe UI",system-ui,sans-serif;',
    '--ease:cubic-bezier(.33,.02,.2,1);--ctl:32px;--w:1.5;--c:var(--text);color-scheme:dark}',
    ':host([data-theme=light]){--canvas:rgb(252,251,248);--panel:#fff;--tint:rgba(62,55,42,.05);--at:rgba(6,174,254,.1);--line:rgba(62,55,42,.12);--line2:rgba(62,55,42,.24);',
    '--text:rgb(38,34,26);--text2:rgb(92,85,74);--text3:rgb(120,112,98);--scrim:rgba(38,34,26,.25);--shadow:0 12px 32px rgba(62,55,42,.16);--scroll:rgba(62,55,42,.2);--well:rgb(252,251,248);color-scheme:light}',
    ':host([open]){display:block}',
    '*{box-sizing:border-box;min-width:0}',
    'button,input{font:inherit;color:inherit}',
    ':focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
    '.scrim{position:absolute;inset:0;background:var(--scrim);animation:fade .2s var(--ease)}',
    '.dlg{position:absolute;left:50%;top:50%;translate:-50% -50%;width:min(960px,94vw);height:min(680px,92vh);display:flex;flex-direction:column;background:var(--panel);color:var(--text);',
    'border:1px solid var(--line);border-radius:9px;box-shadow:var(--shadow);font:400 14px/1.5 var(--fr);overflow:hidden;animation:rise .2s var(--ease)}',
    '@keyframes fade{from{opacity:0}}@keyframes rise{from{opacity:0;transform:scale(.98)}}',
    '.hd{display:flex;align-items:center;gap:12px;padding:16px 16px 16px 24px;border-bottom:1px solid var(--line)}',
    'h2{margin:0;flex:1;font:500 22px/1.25 var(--ft);letter-spacing:-.01em}h2 em{color:var(--accent);font-style:italic;font-weight:500}',
    '.ib{width:var(--ctl);height:var(--ctl);display:grid;place-items:center;border:0;background:none;border-radius:9px;cursor:pointer;color:var(--text2);transition:background .12s var(--ease),color .12s var(--ease)}',
    '.ib:hover{background:var(--at);color:var(--text)}.ib svg{width:16px;height:16px}',
    '.bd{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 300px}',
    '.lt{display:flex;flex-direction:column;min-height:0}',
    '.sr{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--line)}',
    '.sf{flex:1;display:flex;align-items:center;gap:8px;height:var(--ctl);padding:0 12px;border:1px solid var(--line);border-radius:9px;background:var(--well);transition:border-color .12s var(--ease)}',
    '.sf:focus-within{border-color:var(--accent)}.sf svg{width:16px;height:16px;color:var(--text3);flex:none}',
    '.sf input{flex:1;height:100%;border:0;outline:0;background:none;font-size:14px}.sf input::placeholder{color:var(--text3)}',
    '.sf input::-webkit-search-cancel-button{display:none}',
    '.ct{font-size:12.5px;color:var(--text3);white-space:nowrap}',
    '.gs{flex:1;min-height:0;overflow:auto;padding:12px 16px 16px;scrollbar-color:var(--scroll) transparent}',
    '.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:4px}',
    '.t{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;aspect-ratio:1/.92;padding:8px 6px;border:1px solid transparent;border-radius:6px;background:none;cursor:pointer;color:var(--text);transition:background .12s var(--ease),border-color .12s var(--ease);content-visibility:auto;contain-intrinsic-size:auto 82px}',
    '.t:hover{background:var(--at)}',
    '.t[aria-selected=true]{border-color:var(--accent);background:var(--at)}',
    '.t span{max-width:100%;font-size:12.5px;line-height:1.3;color:var(--text3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.t:hover span,.t[aria-selected=true] span{color:var(--text)}',
    'svg.ic{display:block;width:24px;height:24px;stroke-width:var(--w);overflow:visible}svg.ic *{transform-box:view-box}',
    '.t[aria-selected=true] svg.ic{color:var(--c)}',
    '.more{height:1px}',
    '.msg{padding:48px 16px;text-align:center;color:var(--text2)}',
    '.sd{border-left:1px solid var(--line);overflow:auto;padding:16px;display:flex;flex-direction:column;gap:16px;scrollbar-color:var(--scroll) transparent}',
    '.sd>*{flex:none}',
    '.pv{position:relative;height:168px;display:grid;place-items:center;overflow:hidden;border:1px solid var(--line);border-radius:9px;background:var(--well);',
    'background-image:radial-gradient(var(--line2) .8px,transparent 1px);background-size:16px 16px;background-position:center}',
    '.pv svg.ic{width:88px;height:88px;color:var(--c)}',
    '.pv .hint{position:absolute;left:0;right:0;bottom:8px;text-align:center;font-size:12.5px;color:var(--text3)}',
    '.nm{margin:0;font:500 16px/1.25 var(--ft);overflow-wrap:anywhere}',
    '.st{margin:2px 0 0;font-size:12.5px;color:var(--text2)}',
    '.lb{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 8px;font-size:12.5px;color:var(--text2)}',
    '.num{font:500 16px/1 var(--ft);color:var(--text)}',
    '.seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:2px;padding:2px;border:1px solid var(--line);border-radius:9px}',
    '.seg button{height:calc(var(--ctl) - 6px);border:0;border-radius:6px;background:none;cursor:pointer;font-weight:500;color:var(--text2);transition:background .12s var(--ease),color .12s var(--ease)}',
    '.seg button:hover{background:var(--tint);color:var(--text)}',
    '.seg button[aria-pressed=true]{background:var(--at);color:var(--text);box-shadow:inset 0 0 0 1px var(--accent)}',
    '.fd[hidden]{display:none}',
    'input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:var(--ctl);margin:0;background:none;cursor:pointer}',
    'input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:linear-gradient(var(--accent),var(--accent)) 0/calc(var(--f,.4)*100%) 100% no-repeat,var(--line2)}',
    'input[type=range]::-moz-range-track{height:4px;border-radius:2px;background:linear-gradient(var(--accent),var(--accent)) 0/calc(var(--f,.4)*100%) 100% no-repeat,var(--line2)}',
    'input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-6px;border-radius:50%;background:var(--accent);border:2px solid var(--panel)}',
    'input[type=range]::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:var(--accent);border:2px solid var(--panel)}',
    '.sw{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}',
    '.sw button,.sw label{position:relative;height:var(--ctl);border:1px solid var(--line2);border-radius:6px;cursor:pointer;padding:0}',
    '.sw [aria-pressed=true]{outline:2px solid var(--accent);outline-offset:2px}',
    '.sw .mt{background:linear-gradient(135deg,var(--text) 0 50%,var(--canvas) 50%)}',
    '.sw label{background:conic-gradient(#ff5c5c,#ffd166,#4caf72,#06aefe,#a371f7,#ff5c5c)}',
    '.sw label input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}',
    '.cn{margin:8px 0 0;font-size:12.5px;color:var(--text3)}',
    '.ft{display:flex;align-items:center;gap:8px;padding:12px 16px 12px 24px;border-top:1px solid var(--line)}',
    '.ft p{margin:0 auto 0 0;font-size:12.5px;color:var(--text3)}',
    '.bt{height:var(--ctl);padding:0 14px;border:1px solid var(--line2);border-radius:9px;background:none;cursor:pointer;font-weight:500;white-space:nowrap;transition:background .12s var(--ease)}',
    '.bt:hover{background:var(--at)}',
    '.bt.pr{background:var(--accent);border-color:var(--accent);color:var(--on)}.bt.pr:active{background:var(--adown)}',
    '.bt:disabled{opacity:.45;cursor:default;background:none}.bt.pr:disabled{background:var(--accent)}',
    '@media (max-width:720px){:host{--ctl:44px}.dlg{inset:0;left:0;top:0;translate:none;width:100%;height:100%;border:0;border-radius:0}',
    '.bd{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto}.sd{border-left:0;border-top:1px solid var(--line);max-height:46vh;display:grid;grid-template-columns:88px minmax(0,1fr);align-items:center;gap:12px}',
    '.pv{height:88px}.pv svg.ic{width:48px;height:48px}.pv .hint{display:none}.hd{padding:8px 8px 8px 16px}.sr{padding:8px 12px}.gs{padding:8px 12px 12px}.sd>.fd{grid-column:1/-1}.ft p{display:none}.ft .bt{flex:1}.g{grid-template-columns:repeat(auto-fill,minmax(76px,1fr))}}',
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}'
  ].join('\n');

  var X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  var MAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>';

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var host = null, R = null, cur = null;   // R: element refs; cur: the open session
  function build() {
    host = document.createElement('div');
    host.setAttribute('data-madav-icon-picker', '');
    var root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + STYLE + '</style>' +
      '<div class="scrim" part="scrim"></div>' +
      '<div class="dlg" role="dialog" aria-modal="true" aria-labelledby="ttl">' +
      '<div class="hd"><h2 id="ttl"></h2><button class="ib" id="x" aria-label="Close" title="Close">' + X + '</button></div>' +
      '<div class="bd"><div class="lt">' +
      '<div class="sr"><label class="sf">' + MAG + '<input id="q" type="search" placeholder="Search icons, e.g. bell, arrow, weather" aria-label="Search icons" autocomplete="off" spellcheck="false"></label><span class="ct" id="ct" aria-live="polite"></span></div>' +
      '<div class="gs" id="gs"><div class="g" id="g" role="listbox" aria-label="Icons"></div><div class="more" id="more"></div><p class="msg" id="msg" hidden></p></div>' +
      '</div><div class="sd">' +
      '<div class="pv" id="pv"></div>' +
      '<div><p class="nm" id="nm"></p><p class="st" id="sto"></p></div>' +
      '<div class="fd"><p class="lb">Style</p><div class="seg" id="motion" role="group" aria-label="Style"><button data-v="static">Static</button><button data-v="animated">Animated</button></div></div>' +
      '<div class="fd" id="playf"><p class="lb">Plays</p><div class="seg" id="play" role="group" aria-label="Plays"><button data-v="loop">Always</button><button data-v="hover">On hover</button></div></div>' +
      '<div class="fd"><label class="lb" for="w">Weight <span class="num" id="wv"></span></label><input id="w" type="range" min="0.5" max="3" step="0.25"></div>' +
      '<div class="fd"><p class="lb">Colour</p><div class="sw" id="sw" role="group" aria-label="Colour"></div><p class="cn" id="cn"></p></div>' +
      '</div></div>' +
      '<div class="ft"><p>Double-click an icon to add it straight away.</p><button class="bt" id="cancel">Cancel</button><button class="bt pr" id="ok"></button></div>' +
      '</div>';
    var $ = function (id) { return root.getElementById(id); };
    R = { root: root, $: $, g: $('g'), gs: $('gs'), q: $('q'), styled: new Set(), io: null };
    document.body.appendChild(host);

    $('x').onclick = function () { finish(null); };
    $('cancel').onclick = function () { finish(null); };
    root.querySelector('.scrim').onclick = function () { finish(null); };
    $('ok').onclick = function () { add(); };
    var qt;
    R.q.addEventListener('input', function () { clearTimeout(qt); qt = setTimeout(filter, 90); });
    R.q.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); focusTile(cur.sel && cur.F.indexOf(cur.sel) >= 0 ? cur.sel : cur.F[0]); }
      else if (e.key === 'Enter') { e.preventDefault(); if (cur.sel && cur.F.indexOf(cur.sel) >= 0) add(); else if (cur.F[0]) select(cur.F[0]); }
    });
    R.g.addEventListener('click', function (e) { var t = e.target.closest('.t'); if (t) select(t.dataset.n); });
    R.g.addEventListener('dblclick', function (e) { var t = e.target.closest('.t'); if (t) { select(t.dataset.n); add(); } });
    R.g.addEventListener('keydown', gridKeys);
    $('motion').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { cur.s.motion = b.dataset.v; look(); } });
    $('play').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { cur.s.play = b.dataset.v; look(); } });
    $('w').addEventListener('input', function (e) { cur.s.weight = +e.target.value; look(); });
    $('sw').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { cur.s.color = b.dataset.c; look(); } });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); finish(null); return; }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(root.querySelectorAll('button,input,[tabindex="0"]'), function (el) { return !el.disabled && el.offsetParent !== null; });
      if (!f.length) return;
      var a = root.activeElement, i = f.indexOf(a);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    });
    R.io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) more(); }, { root: R.gs, rootMargin: '600px 0px' });
    R.io.observe($('more'));
  }

  function swatches() {
    var $ = R.$;
    $('sw').innerHTML = API.colors.map(function (c) {
      var v = c.value === 'currentColor' ? 'currentColor' : (HEX.test(c.value) ? c.value.toLowerCase() : null);
      if (!v) return '';
      return '<button data-c="' + v + '" aria-pressed="false" aria-label="' + esc(c.name) + '" title="' + esc(c.name) + '"' +
        (v === 'currentColor' ? ' class="mt"' : ' style="background:' + v + '"') + '></button>';
    }).join('') + '<label title="Custom colour"><input type="color" id="cc" aria-label="Custom colour"></label>';
    $('cc').addEventListener('input', function (e) { cur.s.color = e.target.value.toLowerCase(); look(); });
  }

  // Animation rules for the picker's own tiles and preview, added only for icons that have been drawn.
  function ensureCss(names) {
    var todo = names.filter(function (n) { return !R.styled.has(n); });
    if (!todo.length) return;
    var el = document.createElement('style');
    el.textContent = todo.map(function (n) {
      R.styled.add(n);
      return css(n, ':is(.g.anim .t:hover,.g.anim .t:focus-visible,.pv.loop,.pv.hover:hover) .a-' + n, 'p-');
    }).join('\n');
    R.root.appendChild(el);
  }
  function icon(n) {
    return '<svg class="ic a-' + n + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + animEls(n) + '</svg>';
  }
  function tile(n) {
    var on = cur.sel === n;
    return '<button class="t" role="option" data-n="' + n + '" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" title="' + n + '">' + icon(n) + '<span>' + n + '</span></button>';
  }
  var BATCH = 180;
  function more() {
    if (!cur || cur.shown >= cur.F.length) return;
    var next = cur.F.slice(cur.shown, cur.shown + BATCH);
    cur.shown += next.length;
    ensureCss(next);
    R.g.insertAdjacentHTML('beforeend', next.map(tile).join(''));
  }
  function renderGrid() {
    R.g.innerHTML = ''; cur.shown = 0; more();
    var msg = R.$('msg');
    msg.hidden = cur.F.length > 0;
    if (!cur.F.length) msg.textContent = 'No icons match “' + R.q.value.trim() + '”. Try a simpler word, such as arrow, star or sound.';
    var n = cur.F.length;
    R.$('ct').textContent = cur.q ? n.toLocaleString() + (n === 1 ? ' icon' : ' icons') : n.toLocaleString() + ' icons';
  }
  function filter() {
    var q = R.q.value.trim().toLowerCase();
    cur.q = q;
    var words = q.split(/\s+/).filter(Boolean);
    cur.F = DATA.icons.filter(function (i) {
      if (!words.length) return true;
      var hay = i[0] + ' ' + i[4] + ' ' + i[1].toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) >= 0; });
    }).map(function (i) { return i[0]; });
    // exact and name matches first
    if (words.length) {
      cur.F.sort(function (a, b) { return rank(a, q) - rank(b, q) || a.localeCompare(b); });
    }
    renderGrid();
    R.gs.scrollTop = 0;
  }
  function rank(n, q) { return n === q ? 0 : n.indexOf(q) === 0 ? 1 : n.indexOf(q) >= 0 ? 2 : 3; }
  function tileOf(n) { return R.g.querySelector('.t[data-n="' + n + '"]'); }
  function reveal(n) {
    var i = cur.F.indexOf(n);
    if (i < 0) return null;
    while (cur.shown <= i) more();
    return tileOf(n);
  }
  function focusTile(n) { if (!n) return; select(n); var t = tileOf(n); if (t) t.focus(); }
  function select(n, opts) {
    if (!BY.has(n)) return;
    var old = cur.sel && tileOf(cur.sel);
    if (old) { old.setAttribute('aria-selected', 'false'); old.tabIndex = -1; }
    cur.sel = n; cur.s.name = n;
    var t = reveal(n);
    if (t) { t.setAttribute('aria-selected', 'true'); t.tabIndex = 0; if (!opts || opts.scroll !== false) t.scrollIntoView({ block: 'nearest' }); }
    ensureCss([n]);
    var it = BY.get(n);
    R.$('pv').innerHTML = icon(n) + '<span class="hint" id="hint"></span>';
    R.$('nm').textContent = label(n);
    R.$('sto').textContent = it[1];
    look();
  }
  function gridKeys(e) {
    var keys = ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Enter'];
    if (keys.indexOf(e.key) < 0) return;
    e.preventDefault();
    if (e.key === 'Enter') { if (cur.sel) add(); return; }
    var first = R.g.firstElementChild;
    var cols = first ? Math.max(1, Math.round(R.g.clientWidth / (first.offsetWidth + 4))) : 1;
    var i = Math.max(0, cur.F.indexOf(cur.sel));
    var d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
    if (e.key === 'Home') i = 0; else if (e.key === 'End') i = cur.F.length - 1; else i = Math.min(cur.F.length - 1, Math.max(0, i + d));
    focusTile(cur.F[i]);
  }

  // Reflect the chosen settings in the controls, the grid and the preview.
  function look() {
    var s = cur.s, $ = R.$;
    host.style.setProperty('--w', s.weight);
    host.style.setProperty('--c', s.color === 'currentColor' ? 'var(--text)' : s.color);
    R.g.classList.toggle('anim', s.motion === 'animated');
    var pv = $('pv');
    pv.className = 'pv' + (s.motion === 'animated' ? ' ' + s.play : '');
    var hint = $('hint');
    if (hint) hint.textContent = cur.sel && s.motion === 'animated' && s.play === 'hover' ? 'Point at it to play' : '';
    [['motion', s.motion], ['play', s.play]].forEach(function (p) {
      Array.prototype.forEach.call($(p[0]).querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === p[1])); });
    });
    $('playf').hidden = s.motion !== 'animated';
    $('w').value = s.weight; $('w').style.setProperty('--f', (s.weight - 0.5) / 2.5);
    $('wv').textContent = s.weight;
    var known = null;
    Array.prototype.forEach.call($('sw').querySelectorAll('button'), function (b) {
      var on = b.dataset.c === s.color; b.setAttribute('aria-pressed', String(on));
      if (on) known = b.getAttribute('aria-label');
    });
    var lbl = $('sw').querySelector('label');
    lbl.setAttribute('aria-pressed', String(!known));
    if (!known) lbl.style.background = s.color; else lbl.style.background = '';
    if (s.color !== 'currentColor') $('cc').value = s.color;
    $('cn').textContent = s.color === 'currentColor' ? 'Match text: takes the colour of the text around it.' : (known || 'Custom') + ' · ' + s.color.toUpperCase();
    $('ok').disabled = !cur.sel;
    if (!cur.sel) { $('nm').textContent = 'No icon chosen yet'; $('sto').textContent = 'Pick one from the list.'; }
  }

  function add() {
    if (!cur || !cur.sel) return;
    var s = norm(cur.s);
    try { localStorage.setItem(STORE, JSON.stringify({ motion: s.motion, play: s.play, weight: s.weight, color: s.color })); } catch (e) { /* storage may be off */ }
    finish({ name: s.name, svg: svgNow(s), settings: s });
  }
  function finish(result) {
    if (!cur) return;
    var c = cur; cur = null;
    host.removeAttribute('open');
    document.documentElement.style.overflow = c.overflow;
    if (c.back && c.back.focus) { try { c.back.focus({ preventScroll: true }); } catch (e) { /* gone */ } }
    c.resolve(result);
  }

  /**
   * Open the picker. Resolves with { name, svg, settings } or null if closed.
   * options.value   settings to start from (to change an existing icon)
   * options.title   dialog title (default "Choose an icon.")
   * options.button  words on the main button (default "Add icon")
   * options.size    width and height written into the SVG (default 24)
   * options.theme   "light" or "dark" (default: follows data-theme on <html>)
   */
  API.open = function (options) {
    options = options || {};
    if (cur) finish(null);
    var back = document.activeElement;
    return new Promise(function (resolve) {
      if (!host) build();
      var $ = R.$;
      var theme = options.theme || document.documentElement.getAttribute('data-theme');
      if (theme === 'light') host.setAttribute('data-theme', 'light'); else host.removeAttribute('data-theme');
      var t = String(options.title || 'Choose an icon.').trim();
      var m = t.match(/^(.*\s)?(\S+?)([.!?]?)$/);
      $('ttl').innerHTML = m ? esc(m[1] || '') + '<em>' + esc(m[2]) + '</em>' + esc(m[3]) : esc(t);
      $('ok').textContent = options.button || 'Add icon';
      cur = { resolve: resolve, back: back, overflow: document.documentElement.style.overflow, F: [], shown: 0, q: '', sel: null, s: null };
      document.documentElement.style.overflow = 'hidden';
      host.setAttribute('open', '');
      R.q.value = '';
      R.g.innerHTML = '';
      $('msg').hidden = false; $('msg').textContent = 'Loading icons…';
      $('ct').textContent = '';
      R.q.focus();
      var session = cur;
      load().then(function () {
        if (cur !== session) return;
        if (!$('sw').firstChild) swatches();
        var remembered = {};
        try { remembered = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { remembered = {}; }
        var start = Object.assign({}, remembered, options.value || {});
        if (options.size) start.size = options.size;
        cur.s = norm(start);
        filter();
        if (cur.s.name) select(cur.s.name); else { R.$('pv').innerHTML = '<span class="hint" id="hint"></span>'; look(); }
      }).catch(function (err) {
        if (cur !== session) return;
        $('msg').hidden = false;
        $('msg').textContent = 'The icons didn’t load. Check that madav-icon-data.js sits next to madav-icon-picker.js. (' + err.message + ')';
      });
    });
  };

  /** Change an icon already on the page: opens the picker on its settings and swaps it in place. */
  API.edit = function (el, options) {
    var s = API.settingsOf(el);
    return API.open(Object.assign({ value: s, size: s && s.size, title: 'Change this icon.', button: 'Save icon' }, options || {})).then(function (r) {
      if (r && el && el.parentNode) {
        var tpl = document.createElement('template');
        tpl.innerHTML = r.svg;
        var n = tpl.content.firstElementChild;
        el.replaceWith(n);
        r.element = n;
      }
      return r;
    });
  };

  window.MadavIconPicker = API;
})();
