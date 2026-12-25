/* Eto.Edu · MAT 101 — the ring cursor: a thin ink ring with the site letter E in the middle.
   Fine pointers only, and only when the visitor has not asked for reduced motion. Everything
   here is decoration: if any of it fails, the page keeps the ordinary arrow. No SVG, no images. */
(function () {
  'use strict';
  var mq = window.matchMedia;
  if (!mq || !document.createElement) return;
  if (!mq('(pointer:fine)').matches) return;
  if (mq('(prefers-reduced-motion: reduce)').matches) return;

  var CSS = [
    'html.m101cur,html.m101cur body,html.m101cur a,html.m101cur button,html.m101cur label,html.m101cur [role="button"]{cursor:none}',
    'html.m101cur input,html.m101cur textarea,html.m101cur select,html.m101cur [contenteditable]{cursor:text}',
    '#m101ring{position:fixed;left:0;top:0;width:21px;height:21px;margin:-10.5px 0 0 -10.5px;border-radius:50%;',
    'border:1.4px solid var(--ink,#1C2430);color:var(--ink,#1C2430);display:flex;align-items:center;justify-content:center;',
    'font:800 9px/1 Cairo,system-ui,sans-serif;pointer-events:none;z-index:2147483001;opacity:0;',
    'transition:opacity .16s ease,background-color .14s ease,color .14s ease,border-color .14s ease;',
    'will-change:left,top}',
    '#m101ring.on{opacity:1}',
    '#m101ring.hot{background:var(--ink,#1C2430);color:var(--paper,#F6F3EC)}',
    '#m101ring.quiet{opacity:0}',
    'html[data-theme="dark"] #m101ring{border-color:#ECE8DF;color:#ECE8DF}',
    'html[data-theme="dark"] #m101ring.hot{background:#ECE8DF;color:#12151A;border-color:#ECE8DF}',
    '@media print{#m101ring{display:none}}'
  ].join('');
  var st = document.createElement('style');
  st.id = 'm101ringcss';
  st.appendChild(document.createTextNode(CSS));
  (document.head || document.documentElement).appendChild(st);

  var ring = document.createElement('div');
  ring.id = 'm101ring';
  ring.setAttribute('aria-hidden', 'true');
  ring.textContent = 'E';
  document.documentElement.appendChild(ring);

  var HOT = 'a,button,label,[role="button"],.cc,.card,.big,.entry,.tt,.menu,.rc,.qgo,.go,.back,.chip,.tsw button,.rnav a,.rnav button,.cta a,.presume,.mx,.misses a';
  var TEXT = 'input,textarea,select,[contenteditable]';

  function near(el, sel) { return !!(el && el.closest && el.closest(sel)); }

  function move(e) {
    ring.style.left = e.clientX + 'px';
    ring.style.top = e.clientY + 'px';
  }
  function over(e) {
    var t = e.target;
    ring.classList.toggle('quiet', near(t, TEXT));
    ring.classList.toggle('hot', !near(t, TEXT) && near(t, HOT));
  }
  document.addEventListener('mousemove', function (e) {
    if (!document.documentElement.classList.contains('m101cur')) document.documentElement.classList.add('m101cur');
    move(e);
    ring.classList.add('on');
    over(e);
  }, { passive: true });
  document.addEventListener('mouseover', over, { passive: true });
  document.addEventListener('mouseleave', function () { ring.classList.remove('on'); });
  window.addEventListener('blur', function () { ring.classList.remove('on'); });
  window.addEventListener('scroll', function () { ring.classList.remove('on'); }, { passive: true });
  document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) ring.classList.remove('on'); });
})();
