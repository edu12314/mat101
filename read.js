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


  /* ------------------------------------------------- rows that cannot fit
     A formula row is one nowrap line: on a tablet the widest of them are wider than
     the column and the last term is simply cut off. A row that does not fit shrinks
     until it does, down to a floor, instead of hiding its own end. Print keeps the
     sheet's own sizes, so the sizes are cleared before the sheet is printed. */
  function fitRows() {
    var rows = document.querySelectorAll('.f');
    for (var i = 0; i < rows.length; i++) {
      var el = rows[i];
      el.style.fontSize = '';
      var guard = 0;
      while (el.scrollWidth > el.clientWidth + 1 && guard++ < 4) {
        var base = parseFloat(getComputedStyle(el).fontSize);
        if (!base) break;
        var k = el.clientWidth / el.scrollWidth;
        if (k >= 0.995) break;
        var next = Math.max(base * 0.9, base * k);
        if (next < 8) break;
        el.style.fontSize = next.toFixed(2) + 'px';
      }
    }
  }
  function clearRows() {
    var rows = document.querySelectorAll('.f');
    for (var i = 0; i < rows.length; i++) rows[i].style.fontSize = '';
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

  /* ------------------------------------------------------------- contents
     One strip, built from the page it sits on: the sections of a long reading page,
     or the scenes of a lesson. The current one is marked as you go. */
  var tocNav = null, tocChips = [], tocItems = [], tocCount = null, markTimer = null;

  function buildToc() {
    if (tocNav) return;
    var isPlayer = document.body.classList.contains('player');
    /* the player builds its own chrome on the same event: wait for the board */
    if (isPlayer && !document.getElementById('stage')) return;
    var numeric = false;
    var items = [];
    if (isPlayer) {
      var L = window.__L;
      if (!L || !L.scenes) return;
      var en = !!(window.M101I18N && window.M101I18N.lang && window.M101I18N.lang() === 'en');
      /* A problem set is one scene per problem, fifty of them. Named chips at
         that count smear at 390, so the strip goes numeric there and each chip
         carries its problem's topic as the tooltip. */
      numeric = /problems-\d+\.html/.test(location.pathname);
      for (var i = 0; i < L.scenes.length; i++) {
        var t = L.scenes[i].title;
        var topic = (t && (en ? (t.en || t.ar) : (t.ar || t.en))) || L.scenes[i].label || '';
        items.push({ label: numeric ? String(i + 1) : (topic || String(i + 1)), tip: topic, i: i });
      }
    } else {
      var secs = document.querySelectorAll('section[id]');
      for (var j = 0; j < secs.length; j++) {
        var h = secs[j].querySelector('h2');
        if (!h) continue;
        var copy = h.cloneNode(true);
        var em = copy.querySelector('em');
        if (em) em.remove();
        items.push({ label: copy.textContent.replace(/\s+/g, ' ').trim(), el: secs[j] });
      }
      if (items.length < 2) return;
    }
    if (!items.length) return;

    tocNav = document.createElement('nav');
    tocNav.className = 'm101toc' + (isPlayer ? ' m101toc-player' : '');
    tocNav.setAttribute('aria-label', isPlayer ? (numeric ? 'مسائل الفصل' : 'محتوى الفصل') : 'محتويات الصفحة');
    var head = document.createElement('b');
    head.className = 'm101toc-lab';
    head.textContent = isPlayer ? (numeric ? 'المسائل' : 'المحتوى') : 'المحتويات';
    tocNav.appendChild(head);
    var list = document.createElement('div');
    list.className = 'm101toc-list';
    for (var k = 0; k < items.length; k++) {
      var a = document.createElement(isPlayer ? 'button' : 'a');
      a.className = 'm101toc-chip';
      a.textContent = items[k].label;
      if (isPlayer && numeric) {
        a.className += ' m101toc-num';
        if (items[k].tip) a.title = items[k].label + ' · ' + items[k].tip;
      }
      if (isPlayer) {
        a.type = 'button';
        a.setAttribute('data-scene', items[k].i);
        a.addEventListener('click', jumpToScene(items[k].i));
      } else {
        a.href = '#' + items[k].el.id;
        (function (el) {
          a.addEventListener('click', function (e) {
            e.preventDefault();
            var y = el.getBoundingClientRect().top + window.pageYOffset - 62;
            window.scrollTo({ top: y, behavior: calm() ? 'auto' : 'smooth' });
          });
        })(items[k].el);
      }
      list.appendChild(a);
      tocChips.push(a);
    }
    tocNav.appendChild(list);
    if (isPlayer && numeric) {
      tocCount = document.createElement('i');
      tocCount.className = 'm101toc-count';
      tocNav.appendChild(tocCount);
    }
    tocItems = items;

    if (isPlayer) {
      (document.getElementById('stage') || document.body).appendChild(tocNav);
      if (!markTimer) markTimer = setInterval(markScene, 500);
      markScene();
    } else {
      var top = document.querySelector('.topbar') || document.querySelector('.wrap');
      if (top && top.parentNode) top.parentNode.insertBefore(tocNav, top.nextSibling);
      else document.body.insertBefore(tocNav, document.body.firstChild);
      spy();
      if (tocChips[0]) { tocChips[0].classList.add('on'); tocChips[0].setAttribute('aria-current', 'true'); }
    }
  }

  /* a lesson that changes narration track in place keeps its strip, but the labels were
     built in the language the page loaded in: rebuild it so they follow the track */
  function rebuildToc() {
    if (!tocNav) return;
    if (tocNav.parentNode) tocNav.parentNode.removeChild(tocNav);
    tocNav = null; tocChips = []; tocItems = []; tocCount = null;
    buildToc();
  }

  function jumpToScene(i) {
    return function () {
      /* the problem player already exposes __seek for its #p<n> deep links:
         use it rather than clicking next fifty times */
      if (typeof window.__seek === 'function' && /problems-\d+\.html/.test(location.pathname)) {
        try { window.__seek(i, 0); } catch (e) {}
        setTimeout(markScene, 160);
        return;
      }
      var chip = document.getElementById('chip');
      var guard = 0;
      var step = function () {
        var cur = parseInt((document.getElementById('chip') || {}).getAttribute ? document.getElementById('chip').getAttribute('data-si') : '0', 10) || 0;
        if (cur === i || guard++ > 40) return;
        var btn = document.getElementById(cur < i ? 'bNext' : 'bPrev');
        if (!btn) return;
        btn.click();
        setTimeout(step, 60);
      };
      step();
    };
  }

  function markScene() {
    var chip = document.getElementById('chip');
    if (!chip || !tocChips.length) return;
    var i = parseInt(chip.getAttribute('data-si'), 10);
    for (var k = 0; k < tocChips.length; k++) {
      var on = k === i;
      tocChips[k].classList.toggle('on', on);
      if (on) tocChips[k].setAttribute('aria-current', 'true');
      else tocChips[k].removeAttribute('aria-current');
    }
    if (tocCount) tocCount.textContent = (i + 1) + '/' + tocChips.length;
    var cur = tocChips[i];
    if (cur && tocNav) {
      var box = tocNav.querySelector('.m101toc-list');
      var r = cur.getBoundingClientRect(), br = box.getBoundingClientRect();
      if (r.left < br.left || r.right > br.right) {
        box.scrollLeft += (r.left - br.left) - (br.width - r.width) / 2;
      }
    }
  }

  function spy() {
    if (!tocItems.length || !('IntersectionObserver' in window)) return;
    var seen = new Map();
    var io = new IntersectionObserver(function (rows) {
      for (var i = 0; i < rows.length; i++) seen.set(rows[i].target, rows[i].intersectionRatio);
      var best = -1, bestR = 0;
      tocItems.forEach(function (it, k) {
        var r = seen.get(it.el) || 0;
        if (r > bestR) { bestR = r; best = k; }
      });
      if (best < 0) return;
      tocChips.forEach(function (c, k) {
        c.classList.toggle('on', k === best);
        if (k === best) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current');
      });
    }, { rootMargin: '-15% 0px -65% 0px', threshold: [0, .1, .5, 1] });
    tocItems.forEach(function (it) { io.observe(it.el); });
  }

  /* the chapter's own number, ghosted into the board behind the scene */
  function chapterNumeral() {
    var m = /chapter-(\d)\.html/.exec(location.pathname);
    if (!m || document.getElementById('m101chnum')) return;
    var stage = document.getElementById('stage');
    if (!stage) return;
    var d = document.createElement('div');
    d.id = 'm101chnum';
    d.setAttribute('aria-hidden', 'true');
    d.textContent = '0' + m[1];
    stage.insertBefore(d, stage.firstChild);
  }

  function boot() {
    wire();
    buildToc(); chapterNumeral(); fitRows();
    if (booted) return;
    booted = true;
    document.addEventListener('m101:track', rebuildToc);
    wireTransitions(); wireArt();
    window.addEventListener('beforeprint', clearRows);
    window.addEventListener('afterprint', fitRows);
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fitRows, 220); });
  }
  document.addEventListener('DOMContentLoaded', boot);
  window.addEventListener('load', boot);
  if (document.readyState === 'complete') boot();
})();
