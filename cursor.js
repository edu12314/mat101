/* Eto.Edu · Mathematics — the pointer carries the site letter E on a short chain.
   One requestAnimationFrame loop, transforms and opacity only, no layout reads inside
   the loop. The E eases toward a point just under the pointer with a damped spring and
   swings from the horizontal velocity of that target, so it leads on the way out and
   settles to rest when the pointer stops.

   The native pointer is switched off everywhere while this is running, so the cursor
   has to carry the states the OS used to: idle, hover over anything interactive, and a
   press while the button is down. Text fields keep the native I-beam because typing
   needs it; nothing else does.

   Off on touch and coarse pointers; with prefers-reduced-motion the E stays but the
   swing and the lag go. */
(function () {
  if (!document.createElement || !window.matchMedia) return;
  var fine = window.matchMedia('(pointer: fine)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!fine.matches) return;

  /* anything that used to show a hand: links, buttons, labels, chips, cards, the player
     controls, the rail, the drawer, the pills, the back control and the footer link */
  var HOT = 'a,button,label,summary,select,[role="button"],[role="link"],[role="tab"],' +
            '[onclick],.btn,.ic,.menu,.tt,.rmini,.fnum,.rc,.rnav a,.rnav button,.tsw button,' +
            'input[type="checkbox"],input[type="radio"],input[type="range"],input[type="submit"],' +
            'input[type="button"]';

  var CSS = [
    '#m101dot,#m101chain,#m101E{position:fixed;top:0;left:0;pointer-events:none;z-index:2147483000;will-change:transform,opacity}',
    '#m101dot{width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:var(--ink,#1C2430);opacity:0;',
    'transition:width .12s ease,height .12s ease,margin .12s ease}',
    '#m101chain{width:40px;height:1.5px;border-radius:1px;transform-origin:0 50%;opacity:0;',
    'background:linear-gradient(90deg,rgba(28,36,48,.95),rgba(28,36,48,.45));transition:height .12s ease,background .12s ease}',
    '#m101E{width:24px;height:26px;margin:-13px 0 0 -12px;transform-origin:50% 0;text-align:center;',
    'font:800 16px/26px Cairo,sans-serif;color:var(--ink,#1C2430);opacity:0}',
    'html[data-theme="dark"] #m101dot{background:#ECE8DF}',
    'html[data-theme="dark"] #m101chain{background:linear-gradient(90deg,rgba(236,232,223,.95),rgba(236,232,223,.42))}',
    'html[data-theme="dark"] #m101E{color:#ECE8DF}',
    /* the native pointer is ours to replace, everywhere, including the rail and the
       controls the pages set cursor:pointer on themselves */
    'html.m101cur,html.m101cur *{cursor:none!important}',
    /* text entry keeps the I-beam: the E cannot show a caret */
    'html.m101cur input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="file"]):not([type="color"]),',
    'html.m101cur textarea,html.m101cur [contenteditable]{cursor:auto!important}',
    'html.m101cur:not(.m101quiet) #m101dot,html.m101cur:not(.m101quiet) #m101chain,html.m101cur:not(.m101quiet) #m101E{opacity:1}',
    /* hover: the dot tightens and the chain brightens under the E */
    'html.m101-hot #m101dot{width:10px;height:10px;margin:-5px 0 0 -5px}',
    'html.m101-hot #m101chain{height:2.5px;background:linear-gradient(90deg,rgba(36,70,214,.95),rgba(36,70,214,.35))}',
    'html[data-theme="dark"].m101-hot #m101chain{background:linear-gradient(90deg,rgba(138,166,255,.95),rgba(138,166,255,.35))}',
    /* press: the chain pulls in tight and the dot almost disappears */
    'html.m101-down #m101dot{width:4px;height:4px;margin:-2px 0 0 -2px}',
    'html.m101-down #m101chain{height:3px}'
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
  var on = false, placed = false, raf = 0, hot = false, down = false;

  function scale() { return down ? 0.84 : (hot ? 1.16 : 1); }

  function place() {
    dot.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)';
    var hx = ex, hy = ey - PIVOT;
    var dx = hx - px, dy = hy - py;
    var len = Math.sqrt(dx * dx + dy * dy) || 0.001;
    var ang = Math.atan2(dy, dx) * 180 / Math.PI;
    chain.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0) rotate(' + ang + 'deg) scaleX(' + (len / 40) + ')';
    E.style.transform = 'translate3d(' + ex + 'px,' + ey + 'px,0) rotate(' + tilt + 'deg) scale(' + scale() + ')';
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
    hot = false; down = false;
    var h = document.documentElement.classList;
    h.remove('m101cur'); h.remove('m101-hot'); h.remove('m101-down');
  }

  function setHot(v) {
    if (v === hot) return;
    hot = v;
    document.documentElement.classList.toggle('m101-hot', v);
    kick();
  }
  function setDown(v) {
    if (v === down) return;
    down = v;
    document.documentElement.classList.toggle('m101-down', v);
    kick();
  }

  function isHot(t) {
    return !!(t && t.closest && t.closest(HOT));
  }
  function isText(t) {
    return !!(t && t.closest && t.closest('input,textarea,[contenteditable]')) &&
      !isHot(t);
  }

  document.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    px = e.clientX; py = e.clientY;
    if (!placed) { placed = true; ex = px; ey = py + DROP; }
    var t = e.target;
    document.documentElement.classList.toggle('m101quiet', isText(t));
    setHot(isHot(t));
    show();
    kick();
  }, { passive: true });

  document.addEventListener('pointerover', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (!on) return;
    setHot(isHot(e.target));
  }, { passive: true });

  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    px = e.clientX; py = e.clientY;
    show(); setDown(true); kick();
  }, { passive: true });

  document.addEventListener('pointerup', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    setDown(false);
  }, { passive: true });

  document.addEventListener('pointercancel', function () { setDown(false); }, { passive: true });
  document.addEventListener('pointerleave', hide);
  document.addEventListener('mouseleave', hide);
  window.addEventListener('blur', hide);
  /* scrolling used to hide the pointer too, which handed the OS cursor back for as long
     as it took to move the mouse again. The cursor is fixed to the viewport, so it is
     still in the right place after a scroll: it stays. */
  if (calm.addEventListener) {
    calm.addEventListener('change', function (e) { CALM = !!e.matches; });
  }
})();
