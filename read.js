/* Eto.Edu · Mathematics — the reading line, the card that opens into its page, and
   the art that pauses when it leaves the viewport.

   One file, loaded on the pages that want these. Nothing here is required to read a
   page: the bar is decoration on top of a scroll position the reader already has, the
   page transition is an enhancement on top of a normal link, and a paused figure is a
   still figure. */
(function () {
  'use strict';
  var h = document.documentElement;
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function calm() { return !!(reduce && reduce.matches); }

  /* --------------------------------------------------------- the reading line */
  var bar = null, fill = null, ticking = false, player = null;

  function build() {
    if (bar || !h.hasAttribute('data-read')) return;
    bar = document.createElement('div');
    bar.id = 'm101pb';
    bar.setAttribute('aria-hidden', 'true');
    fill = document.createElement('i');
    bar.appendChild(fill);
    document.body.appendChild(bar);
  }

  function paint(v) {
    if (!fill) return;
    v = v < 0 ? 0 : v > 1 ? 1 : v;
    fill.style.transform = 'scaleX(' + v.toFixed(4) + ')';
  }

  function docProgress() {
    var max = h.scrollHeight - window.innerHeight;
    if (max <= 0) return -1;
    return window.pageYOffset / max;
  }

  function update() {
    ticking = false;
    var p = docProgress();
    if (p < 0) p = playerProgress();
    paint(p);
  }

  function request() {
    if (ticking) return;
    ticking = true;
    if (window.requestAnimationFrame) requestAnimationFrame(update);
    else setTimeout(update, 16);
  }

  /* a page that does not scroll is a lesson player: the line follows the lesson, which
     is the same thing the reader is moving through */
  function playerProgress() {
    if (!player) return 0;
    var v = parseFloat(player.value);
    if (isNaN(v)) v = 0;
    var max = parseFloat(player.max) || 1000;
    var within = v / max;
    /* a lesson is a run of scenes, so the line counts scenes first and the scene's own
       playback second: changing scene moves the line even before anything plays */
    var chip = document.getElementById('chip');
    var n = (window.__L && window.__L.scenes) ? window.__L.scenes.length : 0;
    if (chip && n) {
      var i = parseInt(chip.getAttribute('data-si'), 10);
      if (!isNaN(i)) return (i + within) / n;
    }
    return within;
  }

  var wired = false, timer = null;

  function wire() {
    build();
    if (!bar) return;
    /* the player pages build their chrome in their own DOMContentLoaded handler, which
       may land after this one: the lesson input is picked up whenever it appears */
    if (!player) player = document.getElementById('bar');
    if (player && !timer) timer = setInterval(update, 400);
    if (!wired) {
      wired = true;
      window.addEventListener('scroll', request, { passive: true });
      window.addEventListener('resize', request);
    }
    update();
  }

  /* ------------------------------------------------- card into page, in place
     The card that was clicked is given the name the destination page gives its own
     figure, so the browser can carry the one into the other. Only the clicked card is
     named: two elements with the same name would cancel the transition. */
  var CARD = '[data-vt]';
  function armCard(a) {
    var src = a.querySelector('[data-vt-src]') || a;
    if (src) src.style.viewTransitionName = 'm101card';
    h.classList.add('m101cardvt');
  }
  function disarm() {
    var named = document.querySelectorAll('[data-vt-src],[data-vt]');
    for (var i = 0; i < named.length; i++) named[i].style.viewTransitionName = '';
    h.classList.remove('m101cardvt');
  }
  function wireTransitions() {
    if (calm() || !document.startViewTransition) {
      /* no cross-document transition available or wanted: the link is just a link */
      if (!('startViewTransition' in document)) return;
    }
    document.addEventListener('pointerdown', function (e) {
      var a = e.target && e.target.closest ? e.target.closest(CARD) : null;
      if (!a || calm()) return;
      disarm();
      armCard(a);
    }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || calm()) return;
      var a = e.target && e.target.closest ? e.target.closest(CARD) : null;
      if (a) { disarm(); armCard(a); }
    }, true);
    /* a click that is not a navigation (a modified click, a drag) must not leave a
       name behind: the next capture would then carry the wrong card */
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest(CARD) : null;
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) disarm();
    }, true);
    window.addEventListener('pageshow', disarm);
    if (reduce && reduce.addEventListener) {
      reduce.addEventListener('change', function () { if (calm()) disarm(); });
    }
  }

  /* ------------------------------------------------------- art that is offscreen
     Twenty figures on the hub, one on each tool page: the ones out of view are paused
     so a page full of art costs nothing until it is looked at. */
  function wireArt() {
    var art = document.querySelectorAll('[data-art]');
    if (!art.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (rows) {
      for (var i = 0; i < rows.length; i++) {
        rows[i].target.classList.toggle('away', !rows[i].isIntersecting);
      }
    }, { rootMargin: '120px' });
    for (var i = 0; i < art.length; i++) io.observe(art[i]);
  }

  /* A deferred script runs before DOMContentLoaded, and the player pages build their
     chrome inside their own DOMContentLoaded handler. Booting on that event, rather
     than as soon as this file runs, is what puts the line on the lesson the page has
     already assembled. */
  var booted = false;
  function boot() {
    wire();
    if (booted) return;
    booted = true;
    wireTransitions(); wireArt();
  }
  document.addEventListener('DOMContentLoaded', boot);
  window.addEventListener('load', boot);
  if (document.readyState === 'complete') boot();
})();
