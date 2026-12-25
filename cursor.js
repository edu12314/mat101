/* Eto.Edu · MAT 101 — the pointer carries the site letter E on a short chain.
   One requestAnimationFrame loop, transforms and opacity only, no layout reads inside
   the loop. The E eases toward a point just under the pointer with a damped spring and
   swings from the horizontal velocity of that target, so it leads on the way out and
   settles to rest when the pointer stops. Off on touch and coarse pointers; with
   prefers-reduced-motion the E stays but the swing and the lag go. */
(function () {
  if (!document.createElement || !window.matchMedia) return;
  var fine = window.matchMedia('(pointer: fine)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!fine.matches) return;

  var CSS = [
    '#m101dot,#m101chain,#m101E{position:fixed;top:0;left:0;pointer-events:none;z-index:2147483000;will-change:transform,opacity}',
    '#m101dot{width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:var(--ink,#1C2430);opacity:0}',
    '#m101chain{width:40px;height:1.5px;border-radius:1px;transform-origin:0 50%;opacity:0;',
    'background:linear-gradient(90deg,rgba(28,36,48,.95),rgba(28,36,48,.45))}',
    '#m101E{width:24px;height:26px;margin:-13px 0 0 -12px;transform-origin:50% 0;text-align:center;',
    'font:800 16px/26px Cairo,sans-serif;color:var(--ink,#1C2430);opacity:0}',
    'html[data-theme="dark"] #m101dot{background:#ECE8DF}',
    'html[data-theme="dark"] #m101chain{background:linear-gradient(90deg,rgba(236,232,223,.95),rgba(236,232,223,.42))}',
    'html[data-theme="dark"] #m101E{color:#ECE8DF}',
    'html.m101cur,html.m101cur *{cursor:none!important}',
    'html.m101cur input,html.m101cur textarea,html.m101cur select,html.m101cur [contenteditable]{cursor:auto!important}',
    'html.m101cur:not(.m101quiet) #m101dot,html.m101cur:not(.m101quiet) #m101chain,html.m101cur:not(.m101quiet) #m101E{opacity:1}'
  ].join('');

  var st = document.createElement('style');
  st.id = 'm101curcss';
  st.appendChild(document.createTextNode(CSS));
  (document.head || document.documentElement).appendChild(st);

  function el(id) { var d = document.createElement('div'); d.id = id; return d; }
  var dot = el('m101dot'), chain = el('m101chain'), E = el('m101E');
  E.textContent = 'E';
  E.setAttribute('aria-hidden', 'true');
  dot.setAttribute('aria-hidden', 'true');
  chain.setAttribute('aria-hidden', 'true');
  document.documentElement.appendChild(dot);
  document.documentElement.appendChild(chain);
  document.documentElement.appendChild(E);

  var DROP = 26, PIVOT = 13, CALM = !!calm.matches;
  var px = 0, py = 0, ex = 0, ey = 0, vx = 0, vy = 0, tilt = 0;
  var on = false, placed = false, raf = 0;

  function place() {
    dot.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)';
    var hx = ex, hy = ey - PIVOT;
    var dx = hx - px, dy = hy - py;
    var len = Math.sqrt(dx * dx + dy * dy) || 0.001;
    var ang = Math.atan2(dy, dx) * 180 / Math.PI;
    chain.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0) rotate(' + ang + 'deg) scaleX(' + (len / 40) + ')';
    E.style.transform = 'translate3d(' + ex + 'px,' + ey + 'px,0) rotate(' + tilt + 'deg)';
  }

  function frame() {
    raf = 0;
    if (!on) return;
    var tx = px, ty = py + DROP;
    if (CALM) {
      ex = tx; ey = ty; tilt = 0;
      place();
      return;
    }
    vx += (tx - ex) * 0.22;
    vy += (ty - ey) * 0.22;
    vx *= 0.76;
    vy *= 0.76;
    ex += vx;
    ey += vy;
    var want = -vx * 2.6;
    if (want > 26) want = 26; else if (want < -26) want = -26;
    tilt += (want - tilt) * 0.22;
    place();
    if (Math.abs(vx) > 0.06 || Math.abs(vy) > 0.06 || Math.abs(tilt) > 0.06 ||
        Math.abs(tx - ex) > 0.4 || Math.abs(ty - ey) > 0.4) {
      raf = requestAnimationFrame(frame);
    } else {
      tilt = 0; ex = tx; ey = ty;
      place();
    }
  }

  function kick() { if (!raf && on) raf = requestAnimationFrame(frame); }

  function show() {
    if (on) return;
    on = true;
    document.documentElement.classList.add('m101cur');
  }
  function hide() {
    on = false;
    document.documentElement.classList.remove('m101cur');
  }

  var TEXT = 'input,textarea,select,[contenteditable]';

  document.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    px = e.clientX; py = e.clientY;
    if (!placed) { placed = true; ex = px; ey = py + DROP; }
    var t = e.target;
    var quiet = !!(t && t.closest && t.closest(TEXT));
    document.documentElement.classList.toggle('m101quiet', quiet);
    show();
    kick();
  }, { passive: true });

  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    px = e.clientX; py = e.clientY; kick();
  }, { passive: true });

  document.addEventListener('pointerleave', hide);
  document.addEventListener('mouseleave', hide);
  window.addEventListener('blur', hide);
  window.addEventListener('scroll', hide, { passive: true });
  if (calm.addEventListener) {
    calm.addEventListener('change', function (e) { CALM = !!e.matches; });
  }
})();
