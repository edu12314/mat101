/* Eto.Edu · Mathematics — the first frame, and the way one page arrives at the next.
   Loaded in <head> on every page, so it runs before the first paint: the theme and the
   rail width come out of storage here, which is why an arriving page never flashes the
   wrong one. It also puts the shared selection colours and the cross-document view
   transition into the stylesheet, and warms the nav targets on idle and on hover so a
   click has nothing left to wait for. */
(function () {
  var h = document.documentElement;

  /* ---------------------------------------------------- first frame: theme + rail */
  try {
    var t = localStorage.getItem('mat101.theme');
    if (!t) {
      var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
      t = mq && mq.matches ? 'dark' : 'light';
    }
    if (t === 'dark') h.setAttribute('data-theme', 'dark');
    if (localStorage.getItem('mat101.rail') === 'mini') h.setAttribute('data-rail-mini', '1');
  } catch (e) {}

  /* ---------------------------------------- shared rules: selection + transitions */
  var CSS = [
    '::selection{background:#D7DEF8;color:#12151A}',
    'html[data-theme="dark"] ::selection{background:#3B4A78;color:#F4F1E9}',
    '@view-transition{navigation:auto}',
    '::view-transition-old(root),::view-transition-new(root){animation-duration:.24s;',
    'animation-timing-function:cubic-bezier(.4,0,.2,1)}',
    '::view-transition-old(root){animation-name:m101vt-out}',
    '::view-transition-new(root){animation-name:m101vt-in}',
    '@keyframes m101vt-out{to{opacity:.62}}',
    '@keyframes m101vt-in{from{opacity:0}}',
    '@media (prefers-reduced-motion:reduce){',
    '::view-transition-old(root),::view-transition-new(root){animation-duration:.01s}}',
    '#m101back{position:fixed;left:max(14px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom));',
    'z-index:420;width:40px;height:40px;padding:0;border-radius:50%;display:grid;place-items:center;',
    'border:1px solid var(--line,#E2DCCD);background:var(--paper,#F6F3EC);color:var(--ink,#1C2430);cursor:pointer;',
    'box-shadow:0 12px 28px -20px rgba(20,26,34,.6);opacity:0;transform:translateY(6px);pointer-events:none;',
    'transition:opacity .18s ease,transform .18s ease,border-color .18s ease}',
    '#m101back.on{opacity:1;transform:none;pointer-events:auto}',
    '#m101back.away{opacity:0;transform:translateY(6px);pointer-events:none}',
    '#m101back:hover{border-color:#C9BFAB}',
    /* the lesson player carries its own home control in the control bar, and a floating
       back button lands on top of it at phone widths: there it stays out of the way */
    'body.player #m101back{display:none}',
    '#m101back:focus-visible{outline:2px solid #2446D6;outline-offset:3px}',
    'html[data-theme="dark"] #m101back{background:#191E26;border-color:#2B313B;color:#ECE8DF}',
    'html[data-theme="dark"] #m101back:hover{border-color:#3A414D}',
    '#m101back svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
    '@media print{#m101back{display:none}}'
  ].join('');
  var st = document.createElement('style');
  st.id = 'm101uicss';
  st.appendChild(document.createTextNode(CSS));
  (document.head || h).appendChild(st);

  /* ------------------------------------------------- prefetch: idle and on hover */
  var seen = {};
  function warm(u) {
    if (!u || seen[u]) return;
    if (u.indexOf(location.origin) !== 0) return;
    if (!/\.html([?#]|$)/.test(u)) return;
    seen[u] = 1;
    /* a plain fetch, not <link rel=prefetch>: the service worker only sees requests the
       page makes, and it is the worker's cache that makes the next click instant */
    try {
      fetch(u, { credentials: 'same-origin', priority: 'low', cache: 'default',
        headers: { Accept: 'text/html,application/xhtml+xml' } }).catch(function () {});
    } catch (e) {}
  }
  function warmAll() {
    var list = document.querySelectorAll('.rnav a[href], .rc[href], a.mark[href], .mlink[href]');
    for (var i = 0; i < list.length; i++) warm(list[i].href);
  }
  document.addEventListener('pointerover', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (a) warm(a.href);
  }, { passive: true });
  document.addEventListener('focusin', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (a) warm(a.href);
  });
  function idle() {
    if (window.requestIdleCallback) requestIdleCallback(warmAll, { timeout: 2500 });
    else setTimeout(warmAll, 1400);
  }
  if (document.readyState === 'complete') idle();
  else window.addEventListener('load', idle);

  /* -------------------------------------------------- floating back control */
  function back() {
    /* the button only makes sense once the visitor has arrived from somewhere: the
       first page of a session stores the flag, every page after it finds one */
    var KEY = 'mat101.seen';
    var came = false;
    try { came = !!sessionStorage.getItem(KEY); sessionStorage.setItem(KEY, '1'); } catch (e) {}
    var can = false;
    try { can = window.history.length > 1; } catch (e) {}
    if (!came || !can || !document.body) return;
    var b = document.createElement('button');
    b.id = 'm101back';
    b.type = 'button';
    b.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M15.4 10H5"/>' +
      '<path d="M9.7 5.3 5 10l4.7 4.7"/></svg>';
    var label = (window.M101I18N && window.M101I18N.t) ? window.M101I18N.t('back.label') : 'رجوع';
    b.setAttribute('aria-label', label);
    b.title = label;
    b.addEventListener('click', function () { window.history.back(); });
    document.body.appendChild(b);
    requestAnimationFrame(function () { b.classList.add('on'); });
    var f = document.querySelector('footer');
    if (f && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (list) {
        for (var i = 0; i < list.length; i++) b.classList.toggle('away', list[i].isIntersecting);
      }, { rootMargin: '0px 0px -6px 0px' }).observe(f);
    }
  }
  /* the support number lives here and nowhere else: change these two strings and
     every footer follows. The markup keeps a plain copy as a no-JS fallback. */
  var PHONE = { show: '01096925903', tel: '+201096925903' };
  function fillPhone() {
    var list = document.querySelectorAll('[data-phone]');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.tagName === 'A') el.setAttribute('href', 'tel:' + PHONE.tel);
      el.textContent = PHONE.show;
    }
  }
  function boot() { fillPhone(); back(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
