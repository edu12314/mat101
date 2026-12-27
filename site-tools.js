/* Eto.Edu · Mathematics — course search + dark mode. No backend. */
(function () {
  var TKEY = 'mat101.theme';
  /* every string this file writes goes through the site dictionary when it is loaded */
  function L(k, fb) { return (window.M101I18N && window.M101I18N.t) ? window.M101I18N.t(k) : fb; }
  /* in the English track the result reads English first; the English subtitle would then
     just repeat the title, so it is dropped */
  function isEn() { return !!(window.M101I18N && window.M101I18N.lang && window.M101I18N.lang() === 'en'); }
  /* the crescent and the sun are drawn in CSS: those two glyphs are missing from some font
     stacks and came out as a bracket and an asterisk in the English pass */
  function icon(k) { return '<span class="gi gi-' + k + '" aria-hidden="true"></span>'; }

  /* ------------------------------------------------------------------ theme */
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function stored() { try { return localStorage.getItem(TKEY); } catch (e) { return null; } }
  function apply(t) {
    if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    var b = document.getElementById('m101theme');
    if (b) {
      b.innerHTML = icon(t === 'dark' ? 'sun' : 'moon') + '<span class="tlb">' + L(t === 'dark' ? 'theme.light' : 'theme.dark', t === 'dark' ? 'نهاري' : 'ليلي') + '</span>';
      b.setAttribute('aria-label', L('theme.aria', 'تبديل الوضع الليلي'));
      b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
      b.title = t === 'dark' ? 'Switch to light' : 'Switch to dark';
    }
  }
  /* --------------------------------------------------------------- the veil
     Switching theme is covered rather than flipped. One opaque sheet in the
     OUTGOING paper colour sweeps across the page; the theme changes while the
     sheet fully covers it, and the sheet carries on out the other side, so what
     is behind it when it lifts is already the new theme. Its colour is read
     once, before the flip, so nothing changes colour mid-wipe and there is no
     flash of the old theme afterwards.

     It is a plain fixed element, not part of any view transition: the
     cross-document transition from the hub paints its own snapshot above the
     document, so when one is running the veil stands down and the switch is
     immediate instead of the two fighting. */
  var veilBusy = false, veilNext = null;
  function calm() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function paperNow() {
    var v = '';
    try { v = getComputedStyle(document.documentElement).getPropertyValue('--paper'); } catch (e) {}
    return (v && v.trim()) || '#F6F3EC';
  }
  function veil(flip) {
    if (calm() || (document.activeViewTransition)) { flip(); return; }
    if (veilBusy) { veilNext = flip; return; }
    veilBusy = true;
    var v = document.getElementById('m101veil');
    if (!v) {
      v = document.createElement('div');
      v.id = 'm101veil';
      v.setAttribute('aria-hidden', 'true');
      document.body.appendChild(v);
    }
    var rtl = false;
    try { rtl = getComputedStyle(document.documentElement).direction === 'rtl'; } catch (e) {}
    var off = rtl ? '101%' : '-101%', out = rtl ? '-101%' : '101%';
    var IN = 210, OUT = 250;
    v.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none;' +
      'background:' + paperNow() + ';will-change:transform;transition:none;' +
      'box-shadow:0 0 70px 6px rgba(20,25,35,.26);' +
      'transform:translate3d(' + off + ',0,0)';
    void v.offsetWidth;
    v.style.transition = 'transform ' + IN + 'ms cubic-bezier(.4,0,.2,1)';
    v.style.transform = 'translate3d(0,0,0)';
    setTimeout(function () {
      flip();
      void v.offsetWidth;
      v.style.transition = 'transform ' + OUT + 'ms cubic-bezier(.4,0,.2,1)';
      v.style.transform = 'translate3d(' + out + ',0,0)';
      setTimeout(function () {
        if (v.parentNode) v.parentNode.removeChild(v);
        veilBusy = false;
        if (veilNext) { var f = veilNext; veilNext = null; veil(f); }
      }, OUT + 40);
    }, IN);
  }

  function current() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  apply(stored() || (mq && mq.matches ? 'dark' : 'light'));
  if (mq && mq.addEventListener) {
    mq.addEventListener('change', function (e) { if (!stored()) apply(e.matches ? 'dark' : 'light'); });
  }

  function css() {
    if (document.getElementById('m101toolcss')) return;
    var s = document.createElement('style');
    s.id = 'm101toolcss';
    s.appendChild(document.createTextNode([
      'html{scrollbar-width:thin;scrollbar-color:#C9BFAB #F6F3EC}',
      '::-webkit-scrollbar{width:11px;height:11px}',
      '::-webkit-scrollbar-track{background:#F6F3EC}',
      '::-webkit-scrollbar-thumb{background:#D6CCB8;border-radius:99px;border:3px solid #F6F3EC}',
      '::-webkit-scrollbar-thumb:hover{background:#A89C84}',
      '::-webkit-scrollbar-corner{background:#F6F3EC}',
      'html[data-theme="dark"]{scrollbar-color:#3A414D #12151A}',
      'html[data-theme="dark"] ::-webkit-scrollbar-track{background:#12151A}',
      'html[data-theme="dark"] ::-webkit-scrollbar-thumb{background:#333B47;border-color:#12151A}',
      'html[data-theme="dark"] ::-webkit-scrollbar-thumb:hover{background:#4C5563}',
      'html[data-theme="dark"] ::-webkit-scrollbar-corner{background:#12151A}',
      'html[data-theme="dark"]{--paper:#12151A;--ink:#ECE8DF;--mute:#9A948A;--line:#2B313B;--card:#191E26;--hi:#8AA6FF}',
      'html[data-theme="dark"] body{background:#12151A;color:#ECE8DF}',
      'html[data-theme="dark"] .lede,html[data-theme="dark"] .course p,html[data-theme="dark"] .entry p{color:#B9B3A7}',
      'html[data-theme="dark"] .sheet,html[data-theme="dark"] .card,html[data-theme="dark"] .prog,html[data-theme="dark"] .course,html[data-theme="dark"] .entry,html[data-theme="dark"] .quizban{background:#191E26;border-color:#2B313B}',
      'html[data-theme="dark"] .opt,html[data-theme="dark"] .review li{background:#1E242D;border-color:#2B313B}',
      'html[data-theme="dark"] .pbar,html[data-theme="dark"] .qtop .bar{background:#2B313B}',
      'html[data-theme="dark"] .chip{background:#191E26;border-color:#2B313B;color:#B9B3A7}',
      'html[data-theme="dark"] .chip[aria-pressed="true"]{background:#ECE8DF;border-color:#ECE8DF;color:#12151A}',
      'html[data-theme="dark"] .btn{background:#ECE8DF;color:#12151A;border-color:#ECE8DF}',
      'html[data-theme="dark"] .btn.ghost{background:none;color:#ECE8DF}',
      'html[data-theme="dark"] .presume{background:#ECE8DF;color:#12151A}',
      'html[data-theme="dark"] .printbtn,html[data-theme="dark"] .quizban .qgo:not(.ghost),html[data-theme="dark"] .next{color:#12151A}',
      'html[data-theme="dark"] .quizban .qgo.ghost{color:#ECE8DF}',
      'html[data-theme="dark"] .entry .shot img,html[data-theme="dark"] .course .shot img{filter:brightness(.85) saturate(.92)}',
      'html[data-theme="dark"] .back{background:#191E26;border-color:#2B313B;color:#ECE8DF}',
      'html[data-theme="dark"] .fb.ok{background:#12301F;color:#8FE0B4}',
      'html[data-theme="dark"] .fb.no{background:#331B19;color:#F3A9A2}',
      'html[data-theme="dark"] .opt.ok{background:#12301F;border-color:#2C6B4A}',
      'html[data-theme="dark"] .opt.no{background:#331B19;border-color:#7A3B36}',
      'html[data-theme="dark"] .stat b,html[data-theme="dark"] h1,html[data-theme="dark"] h2,html[data-theme="dark"] h3{color:#ECE8DF}',
      '#m101theme{font:700 12px/1 Cairo,sans-serif;color:inherit;background:none;border:1px solid currentColor;border-radius:999px;padding:6px 11px;cursor:pointer;opacity:.8;display:inline-flex;align-items:center;gap:5px}',
      '.gi{display:inline-block;flex:0 0 auto;width:10px;height:10px;vertical-align:-1px}',
      '.gi-moon{border-radius:50%;box-shadow:inset -2.3px 1.5px 0 0 currentColor}',
      '.gi-sun{--sun:url("data:image/svg+xml;charset=utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%3E%3Ccircle%20cx%3D%2210%22%20cy%3D%2210%22%20r%3D%224.5%22%20fill%3D%22%23000%22%2F%3E%3Cg%20stroke%3D%22%23000%22%20stroke-width%3D%221.9%22%20stroke-linecap%3D%22round%22%3E%3Cpath%20d%3D%22M10%201.5v2.3M10%2016.2v2.3M1.5%2010h2.3M16.2%2010h2.3M4%204l1.6%201.6M14.4%2014.4l1.6%201.6M16%204l-1.6%201.6M5.6%2014.4L4%2016%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");width:11px;height:11px;background:currentColor;-webkit-mask:var(--sun) center/contain no-repeat;mask:var(--sun) center/contain no-repeat}',
      '.gi-bars{width:11px;height:9px;border-radius:1px;background:repeating-linear-gradient(currentColor 0 1.6px,transparent 1.6px 4px)}',
      '#m101theme:hover{opacity:1}',
      '.find{position:relative;margin-top:var(--s6)}',
      '.find input{width:100%;font:600 14.5px/1 Cairo,sans-serif;color:inherit;background:var(--card,#FFFDF8);border:1px solid var(--line,#E2DCDD);border-radius:14px;padding:14px 16px}',
      'html[data-theme="dark"] .find input{background:#191E26;border-color:#2B313B}',
      '.find input::placeholder{color:#9A948A}',
      '.findres{margin-top:8px;background:var(--card,#FFFDF8);border:1px solid var(--line,#E2DCDD);border-radius:14px;overflow:hidden}',
      'html[data-theme="dark"] .findres{background:#191E26;border-color:#2B313B}',
      '.findres a{display:flex;align-items:center;gap:10px;padding:11px 14px;font:600 13.5px/1.4 Cairo,sans-serif;border-top:1px solid var(--line,#E2DCDD)}',
      '.findres a:first-child{border-top:0}',
      '.findres a:hover{background:rgba(36,70,214,.07)}',
      '.findres .k{font:800 10.5px/1 Cairo,sans-serif;color:#6B6558;border:1px solid var(--line,#E2DCDD);border-radius:999px;padding:3px 7px;flex:none}',
      '.findres .t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.findres .e{font:600 11.5px/1 Fraunces,Georgia,serif;color:#8A8375;direction:ltr;flex:none}',
      '.findres .none{padding:12px 14px;font:600 13px/1.4 Cairo,sans-serif;color:#6B6558}'
    ].join('')));
    (document.head || document.documentElement).appendChild(s);
  }

  /* ----------------------------------------------------------------- search */
  function norm(s) {
    return (s || '').toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[ًٌٍَُِّْ]/g, '').trim();
  }
  function search(q) {
    var idx = window.MAT101_INDEX || [], nq = norm(q), out = [];
    if (!nq) return out;
    for (var i = 0; i < idx.length; i++) {
      var it = idx[i], a = norm(it.ar), b = norm(it.en);
      var hit = a.indexOf(nq) >= 0 ? 1 : (b.indexOf(nq) >= 0 ? 2 : 0);
      if (!hit && nq.length > 2 && a.indexOf(nq.slice(0, 3)) === 0) hit = 3;
      if (hit) out.push({ it: it, s: hit * 10 + (it.k === 'ch' ? 0 : 1) });
    }
    out.sort(function (x, y) { return x.s - y.s; });
    return out.slice(0, 8).map(function (x) { return x.it; });
  }
  function wire() {
    var inp = document.getElementById('m101search'), box = document.getElementById('m101find');
    if (!inp || !box) return;
    var run = function () {
      var q = inp.value.trim();
      if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
      var res = search(q);
      box.hidden = false;
      if (!res.length) { box.innerHTML = '<div class="none">' + L('find.none', 'مفيش حاجة بالاسم ده. جرّب كلمة تانية زي «مشتقة» أو «limit».') + '</div>'; return; }
      box.innerHTML = res.map(function (r) {
        var kind = r.k === 'ch' ? L('find.ch', 'شرح') : L('find.pr', 'مسألة');
        return '<a href="' + r.p + '#p' + (r.i + 1) + '"><span class="k">' + kind + '</span>' +
          '<span class="t">' + (isEn() ? (r.en || r.ar) : (r.ar || r.en)) + '</span><span class="e">' + (isEn() ? '' : (r.en || '')) + '</span></a>';
      }).join('');
    };
    inp.addEventListener('input', run);
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { inp.value = ''; box.hidden = true; }
      if (e.key === 'Enter') { var a = box.querySelector('a'); if (a) location.href = a.getAttribute('href'); }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.find')) box.hidden = true;
    });
  }

  function btn() {
    /* the rail carries the pill on every page that has one, as static markup; pages
       without a rail get one built here. Either way the click has to be wired here:
       the static pill ships with no handler, which is why the toggle did nothing. */
    var b = document.getElementById('m101theme');
    if (!b) {
      var f = document.querySelector('footer');
      if (!f) return;
      b = document.createElement('button');
      b.id = 'm101theme';
      b.type = 'button';
      b.style.marginInlineStart = 'auto';
      f.appendChild(b);
    }
    if (!b.getAttribute('data-bound')) {
      b.setAttribute('data-bound', '1');
      b.onclick = function () {
        var t = current() === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem(TKEY, t); } catch (e) {}
        /* the pill answers the tap in the same frame; the veil only covers the repaint */
        b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
        veil(function () { apply(t); });
      };
    }
    apply(current());
  }

  /* ------------------------------------------------------- the rail drawer */
  function railDrawer() {
    var rail = document.getElementById('rail'), scrim = document.getElementById('rscrim'), btn = document.getElementById('railbtn');
    if (!rail || !btn) return;
    function open(v) {
      if (v) document.body.setAttribute('data-rail', 'open'); else document.body.removeAttribute('data-rail');
      btn.setAttribute('aria-expanded', v ? 'true' : 'false');
      btn.setAttribute('aria-label', L(v ? 'menu.ariaOpen' : 'menu.aria', v ? 'اقفل القائمة' : 'افتح القائمة'));
      if (scrim) scrim.classList.toggle('on', !!v);
    }
    btn.addEventListener('click', function () { open(document.body.getAttribute('data-rail') !== 'open'); });
    if (scrim) scrim.addEventListener('click', function () { open(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.getAttribute('data-rail') === 'open') { open(false); btn.focus(); }
    });
    rail.addEventListener('click', function (e) { if (e.target.closest('a')) open(false); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 900) open(false); });
  }

  /* ------------------------------------------------------- collapsible rail */
  function railMini() {
    var b = document.getElementById('rmini');
    if (!b) return;
    var root = document.documentElement;
    var moveT = null, pad = null;
    function set(mini, keep) {
      var was = root.getAttribute('data-rail-mini') === '1';
      if (mini !== was) {
        /* freeze the inner layout at the width the rail settles at, so nothing
           inside reflows while the column travels. --s4 is read once: touching
           layout here would delay the frame the motion starts on. */
        if (pad === null) pad = parseFloat(getComputedStyle(root).getPropertyValue('--s4')) || 16;
        var full = window.innerWidth >= 900 ? 236 : Math.min(window.innerWidth * 0.84, 306);
        root.style.setProperty('--railfreeze', Math.round(full - pad * 2) + 'px');
        root.classList.add('rail-moving');
        clearTimeout(moveT);
        moveT = setTimeout(function () { root.classList.remove('rail-moving'); }, 290);
      }
      if (mini) root.setAttribute('data-rail-mini', '1');
      else root.removeAttribute('data-rail-mini');
      b.setAttribute('aria-expanded', mini ? 'false' : 'true');
      b.setAttribute('aria-label', L(mini ? 'rail.expand' : 'rail.collapse', mini ? 'وسّع القائمة' : 'صغّر القائمة'));
      if (keep) { try { localStorage.setItem('mat101.rail', mini ? 'mini' : 'full'); } catch (e) {} }
    }
    set(root.getAttribute('data-rail-mini') === '1', false);
    b.addEventListener('click', function () { set(root.getAttribute('data-rail-mini') !== '1', true); });
    var s = document.getElementById('rsearchbtn');
    if (s) s.addEventListener('click', function () {
      if (root.getAttribute('data-rail-mini') === '1') set(false, true);
    }, true);
  }

  /* ------------------------------------------------------------- the tools page */
  /* Every page carries the same rail as static markup, so the Tools link is added here
     once, from this file, instead of in two dozen pages. It sits in the nav straight
     under the graph link, which puts it beside the courses block, and it marks itself
     as the current page on tools.html. The label is painted here rather than through
     data-i18n because the dictionary in i18n.js has no key for it yet; the m101:lang
     event repaints it when the track changes. */
  function toolsLabel(a) {
    var s = a.querySelector('span');
    if (s) s.textContent = isEn() ? 'Tools' : 'أدوات';
    a.title = isEn() ? 'Tools' : 'أدوات';
  }
  function railTools() {
    var nav = document.querySelector('.rail .rnav');
    if (!nav) return;
    var a = document.getElementById('m101tools');
    if (!a) {
      a = document.createElement('a');
      a.id = 'm101tools';
      a.href = 'tools.html';
      a.innerHTML = '<svg class="ni" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>' +
        '</svg><span></span>';
      var graph = nav.querySelector('a[href="graph.html"]');
      var search = nav.querySelector('#rsearchbtn');
      if (graph && graph.nextSibling) nav.insertBefore(a, graph.nextSibling);
      else if (search) nav.insertBefore(a, search);
      else nav.appendChild(a);
    }
    toolsLabel(a);
    if (/(^|\/)tools\.html$/.test(location.pathname)) {
      a.className = 'on';
      a.setAttribute('aria-current', 'page');
    }
  }

  /* the rail's track chips carry a pressed state that has to match the stored track,
     and every page needs that, not just the one that used to do it inline */
  function syncTrack() {
    var cur = 'ar';
    try { cur = localStorage.getItem('mat101.track') || 'ar'; } catch (e) {}
    var chips = document.querySelectorAll('[data-track]');
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute('aria-pressed', chips[i].getAttribute('data-track') === cur ? 'true' : 'false');
      if (chips[i].getAttribute('data-m101wired')) continue;
      chips[i].setAttribute('data-m101wired', '1');
      chips[i].addEventListener('click', function () {
        var v = this.getAttribute('data-track');
        if (window.MAT101Track && window.MAT101Track.set) { window.MAT101Track.set(v); return; }
        try { localStorage.setItem('mat101.track', v); } catch (e) {}
        location.reload();
      });
    }
  }

  function boot() {
    css(); btn(); railDrawer(); railMini(); wire(); railTools();
    /* nothing here may depend on who ran first: the dictionary is loaded by the time
       DOMContentLoaded fires, so paint the current state again from scratch */
    apply(current());
    syncTrack();
    /* A page with no dictionary cannot switch language: i18n.js is what carries the
       English track. Leaving the switch there makes a dead control, so it is hidden
       until that page has a dictionary. Remove this block to show it everywhere. */
    if (!(window.M101I18N && window.M101I18N.t)) document.documentElement.setAttribute('data-no-i18n', '');
    /* the pill is painted the moment this file runs, which is before the dictionary has
       decided anything: repaint it when the language lands so it never keeps a stale label */
    document.addEventListener('m101:lang', function () { apply(current()); syncTrack(); railTools(); });
    window.addEventListener('load', function () { apply(current()); syncTrack(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
