/* Point+Cash prototype · press feedback (same as homepage .pz/.press) + in-place page swap (no reload flash) */
(function () {
  if (window.__PCNAV) return; window.__PCNAV = 1;
  var css = '*{-webkit-tap-highlight-color:transparent}' +
    '.pz{transition:transform .22s cubic-bezier(.2,.8,.2,1),filter .22s}.pz.press{transition-duration:.1s}' +
    '.pz.press{transform:scale(.98);filter:brightness(.97)}' +
    'button.pz.btn.press{transform:scale(.95)}' +
    '.pz[aria-disabled="true"].press{transform:none;filter:none}' +
    /* page slide: forward = new page in from the right, back = old page out to the right */
    '::view-transition-group(root){animation-duration:.32s;animation-timing-function:cubic-bezier(.2,.8,.2,1)}' +
    '::view-transition-old(root),::view-transition-new(root){animation-duration:.32s;animation-timing-function:cubic-bezier(.2,.8,.2,1);mix-blend-mode:normal}' +
    'html.vt-fwd::view-transition-old(root){animation-name:pcOutL}html.vt-fwd::view-transition-new(root){animation-name:pcInR}' +
    'html.vt-back::view-transition-old(root){animation-name:pcOutR;z-index:2}html.vt-back::view-transition-new(root){animation-name:pcInL}' +
    '@keyframes pcInR{from{transform:translateX(100%)}to{transform:none}}@keyframes pcOutL{from{transform:none;filter:none}to{transform:translateX(-30%);filter:brightness(.85)}}' +
    '@keyframes pcInL{from{transform:translateX(-30%);filter:brightness(.85)}to{transform:none;filter:none}}@keyframes pcOutR{from{transform:none}to{transform:translateX(100%)}}' +
    'html.vt-fwd::view-transition-new(root),html.vt-back::view-transition-old(root){box-shadow:-8px 0 24px rgba(0,0,0,.18)}' +
    '@media (prefers-reduced-motion:reduce){::view-transition-old(root),::view-transition-new(root){animation:none}}';
  var st = document.createElement('style'); st.textContent = css; st.setAttribute('data-keep', ''); document.head.appendChild(st);

  /* ---------- press ---------- */
  var SEL = 'a[href],button,[data-o],[data-a],.cpi,.ch';
  function mark() { document.querySelectorAll(SEL).forEach(function (el) { if (!el.classList.contains('pz')) { el.classList.add('pz'); if (el.tagName === 'BUTTON' && el.offsetWidth < 120) el.classList.add('btn'); } }); }
  var pe = null, px = 0, py = 0, pt;
  function clr() { clearTimeout(pt); if (pe) { pe.classList.remove('press'); pe = null; } }
  function clearAll() { clr(); document.querySelectorAll('.press').forEach(function (e) { e.classList.remove('press'); }); }
  document.addEventListener('pointerdown', function (e) { clr(); var el = e.target.closest('.pz'); if (!el) return; px = e.clientX; py = e.clientY; pt = setTimeout(function () { pe = el; el.classList.add('press'); }, 70); }, { passive: true });
  document.addEventListener('pointermove', function (e) { if (Math.abs(e.clientX - px) > 6 || Math.abs(e.clientY - py) > 6) clr(); }, { passive: true });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { document.addEventListener(n, function () { var el = pe; clearTimeout(pt); if (el) { setTimeout(function () { el.classList.remove('press'); }, 90); pe = null; } }, { passive: true }); });
  document.addEventListener('scroll', clr, true);
  // coming back from the browser's page cache must never show a card still pressed
  window.addEventListener('pageshow', clearAll); window.addEventListener('pagehide', clearAll);

  /* ---------- slide transition (View Transitions API; plain swap where unsupported) ---------- */
  window.PCVT = function (dir, fn) {
    if (!dir || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { fn(); return Promise.resolve(); }
    var h = document.documentElement; h.classList.remove('vt-fwd', 'vt-back'); h.classList.add(dir > 0 ? 'vt-fwd' : 'vt-back');
    var t = document.startViewTransition(fn);
    t.finished.finally(function () { h.classList.remove('vt-fwd', 'vt-back'); });
    return t.updateCallbackDone;
  };
  /* ---------- in-place navigation between pointcash pages ---------- */
  var cache = {}, scrolls = {}, pageListeners = [];
  var origAdd = EventTarget.prototype.addEventListener;
  function key(u) { var a = new URL(u, location.href); return a.pathname.replace(/\.html$/, '') + a.search; }
  function inScope(u) { try { var a = new URL(u, location.href); return a.origin === location.origin && /\/pointcash\/(rewards|plp|pdp|ev)(\.html)?$/.test(a.pathname); } catch (e) { return false; } }
  function fetchPage(u) {
    var k = key(u);
    if (!cache[k]) cache[k] = fetch(u, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw r.status; return r.text(); });
    return cache[k];
  }
  function runScripts(scripts) {
    // load page scripts in order: an inline script must wait for the external ones before it (e.g. shop.js)
    var chain = Promise.resolve();
    scripts.forEach(function (s) {
      chain = chain.then(function () {
        return new Promise(function (done) {
          var src = s.getAttribute('src');
          if (src && document.querySelector('script[data-loaded="' + src + '"]')) return done();
          var n = document.createElement('script');
          EventTarget.prototype.addEventListener = function (t, f, o) { if (this === document || this === window) pageListeners.push([this, t, f, o]); return origAdd.call(this, t, f, o); };
          if (src) { n.src = src; n.setAttribute('data-loaded', src); n.onload = n.onerror = function () { EventTarget.prototype.addEventListener = origAdd; done(); }; document.head.appendChild(n); }
          else { n.textContent = s.textContent; try { document.body.appendChild(n); } finally { EventTarget.prototype.addEventListener = origAdd; } done(); }
        });
      });
    });
    return chain;
  }
  function swap(html, url, push, y) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    clearAll();
    pageListeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); }); pageListeners = [];
    // page styles: replace everything except our own kept style
    document.head.querySelectorAll('style:not([data-keep]),link[rel=stylesheet]').forEach(function (e) { e.remove(); });
    doc.head.querySelectorAll('style,link[rel=stylesheet]').forEach(function (e) { document.head.appendChild(document.importNode(e, true)); });
    document.title = doc.title;
    var scripts = Array.prototype.slice.call(doc.body.querySelectorAll('script'));
    scripts.forEach(function (s) { s.remove(); });
    document.body.innerHTML = doc.body.innerHTML;
    if (push) history.pushState({ pc: 1 }, '', url);
    window.scrollTo(0, y || 0);
    return runScripts(scripts).then(function () {
      // redeem.js fills balances on DOMContentLoaded, which won't fire again
      if (window.PC) document.querySelectorAll('[data-bal]').forEach(function (e) { e.textContent = PC.f(PC.S.bal()); });
      mark(); window.scrollTo(0, y || 0);
    });
    // prefetch the next likely pages
    document.querySelectorAll('a[href]').forEach(function (a) { if (inScope(a.href)) fetchPage(a.href).catch(function () {}); });
  }
  function go(url, push) {
    scrolls[key(location.href)] = window.scrollY;
    return fetchPage(url).then(function (html) { window.PCVT(push ? 1 : -1, function () { return swap(html, url, push, push ? 0 : scrolls[key(url)]); }); })
      .catch(function () { location.href = url; });
  }
  // used by the homepage layer: show a page in place, no animation, replacing the current entry
  window.PCGO = function (url) {
    var a = new URL(url, location.href);
    if (a.pathname + a.search === location.pathname + location.search) { if (window.PC) document.querySelectorAll('[data-bal]').forEach(function (e) { e.textContent = PC.f(PC.S.bal()); }); return Promise.resolve(); }
    return fetchPage(url).then(function (html) { history.replaceState({ pc: 1 }, '', url); return swap(html, url, false, 0); }).catch(function () { location.replace(url); });
  };
  window.PCNAV = function (url) { if (inScope(url)) go(url, true); else location.href = url; };
  history.replaceState({ pc: 1 }, '', location.href);
  window.addEventListener('popstate', function () { if (inScope(location.href)) go(location.href, false); else location.reload(); });

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
    var h = a.getAttribute('href'); if (!h || h === '#' || a.target) return;
    e.preventDefault(); a.classList.add('press');
    setTimeout(function () { a.classList.remove('press'); window.PCNAV(a.href); }, 110);
  });
  document.addEventListener('DOMContentLoaded', function () {
    mark(); new MutationObserver(mark).observe(document.body, { childList: true, subtree: true });
    document.querySelectorAll('script[src]').forEach(function (s) { s.setAttribute('data-loaded', s.getAttribute('src')); });
    setTimeout(function () { document.querySelectorAll('a[href]').forEach(function (a) { if (inScope(a.href)) fetchPage(a.href).catch(function () {}); }); }, 400);
  });
})();
