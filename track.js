/* Mathematics · Eto.Edu — track config, entry question, and audio routing.
   One file, loaded by every page. To publish a لغات audio repo, fill its base in CFG.lg and set ready:true.
   Nothing else in this file needs editing. */
(function () {
  'use strict';

  var KEY = 'mat101.track';        /* 'ar' | 'lg' */
  var DOWN = 'mat101.lg.down';     /* set when a لغات base is selected but not answering */
  var DEF = 'ar';
  /* the question and the switch label come from the site dictionary when it is loaded,
     so a first visit in an English browser asks in English and لغات mode answers in English */
  function G(k, fb) { return (window.M101I18N && window.M101I18N.tIn) ? window.M101I18N.tIn(window.M101I18N.gateLang(), k) : fb; }
  function L(k, fb) { return (window.M101I18N && window.M101I18N.t) ? window.M101I18N.t(k) : fb; }

  /* ------------------------------------------------------------------ config */
  var CFG = {
    /* Arabic track: the bases already live, unchanged. */
    ar: {
      ch1: 'https://edu12314.github.io/mat101-ch1-audio/',
      ch2: 'https://edu12314.github.io/mat101-ch2-audio/',
      ch3: 'https://edu12314.github.io/mat101-ch3-audio/',
      ch4: 'https://edu12314.github.io/mat101-ch4-audio/',
      ch5: 'https://edu12314.github.io/mat101-ch5-audio/'
    },
    /* لغات track: same internal layout as the Arabic repos, so only the repo name changes.
       ready:false means the repo is not published yet and the Arabic base is served instead. */
    lg: {
      ch1: { base: 'https://edu12314.github.io/mat101-ch1-audio-lg/', ready: true },
      ch2: { base: 'https://edu12314.github.io/mat101-ch2-audio-lg/', ready: true },
      ch3: { base: 'https://edu12314.github.io/mat101-ch3-audio-lg/', ready: true },
      ch4: { base: 'https://edu12314.github.io/mat101-ch4-audio-lg/', ready: true },
      ch5: { base: 'https://edu12314.github.io/mat101-ch5-audio-lg/', ready: true }
    }
  };

  /* ----------------------------------------------------------------- storage */
  var mem = null, downFlag = false, INIT = null;

  function get() {
    if (mem) return mem;
    var v = null;
    try { v = localStorage.getItem(KEY); } catch (e) {}
    if (v !== 'ar' && v !== 'lg') v = null;
    mem = v;
    return v;
  }
  function set(v) {
    mem = v;
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }
  function down() {
    if (downFlag) return true;
    try { if (sessionStorage.getItem(DOWN) === '1') { downFlag = true; return true; } } catch (e) {}
    return false;
  }
  function active() { return get() === 'lg' && !down(); }

  /* -------------------------------------------------------------- url routing */
  function toLg(u) {
    for (var ch in CFG.ar) {
      var a = CFG.ar[ch];
      if (u.indexOf(a) === 0) {
        var e = CFG.lg[ch];
        if (e && e.ready) return e.base + u.slice(a.length);
      }
    }
    return u;
  }
  function toAr(u) {
    for (var ch in CFG.lg) {
      var e = CFG.lg[ch];
      if (e && u.indexOf(e.base) === 0) return CFG.ar[ch] + u.slice(e.base.length);
    }
    return u;
  }
  function resolve(u) {
    if (typeof u !== 'string' || u.indexOf('github.io/') < 0) return u;
    return active() ? toLg(u) : toAr(u);
  }

  /* Every audio assignment on the site goes through HTMLMediaElement.src, so patching it once
     covers the player's own element, any new Audio(), and anything added later. */
  function patch(proto) {
    try {
      var d = Object.getOwnPropertyDescriptor(proto, 'src');
      if (!d || !d.set) return;
      Object.defineProperty(proto, 'src', {
        configurable: true,
        enumerable: d.enumerable,
        get: d.get,
        set: function (v) { d.set.call(this, resolve(v)); }
      });
    } catch (e) {}
  }
  try { patch(HTMLMediaElement.prototype); } catch (e) {}
  try { patch(HTMLSourceElement.prototype); } catch (e) {}

  /* The lesson pages keep their urls in COURSE.scenes[].audio. Rewrite them too, so the
     player's own data matches whatever the audio element was told. */
  function rewriteCourse() {
    try {
      if (window.COURSE && COURSE.scenes) {
        for (var i = 0; i < COURSE.scenes.length; i++) {
          var s = COURSE.scenes[i];
          if (!s) continue;
          if (s.audio) s.audio = resolve(s.audio);
          if (s.online) s.online = resolve(s.online);
        }
      }
    } catch (e) {}
  }

  /* If a لغات base is marked ready but is not actually answering, fall back for this visit
     rather than leaving the player silent. */
  function markDown() {
    if (downFlag) return;
    downFlag = true;
    try { sessionStorage.setItem(DOWN, '1'); } catch (e) {}
    /* reload once with the Arabic bases; after this the flag keeps us on Arabic for the visit */
    try { location.reload(); } catch (e) {}
  }
  function probe() {
    if (get() !== 'lg' || down()) return;
    var url = null;
    try {
      if (window.COURSE && COURSE.scenes && COURSE.scenes[0]) url = COURSE.scenes[0].audio;
    } catch (e) {}
    if (!url || url.indexOf('-lg/') < 0) return;
    var done = false;
    var t = setTimeout(fail, 8000);
    function fail() { if (done) return; done = true; clearTimeout(t); markDown(); }
    try {
      fetch(url, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
        if (done) return;
        done = true; clearTimeout(t);
        if (!r.ok && r.status !== 405) markDown();
      }).catch(fail);
    } catch (e) { fail(); }
  }

  /* ------------------------------------------------------------------- styles */
  var CSS = [
    '#m101gate{position:fixed;inset:0;z-index:2147483000;background:#F6F3EC;color:#1C2430;',
    'font-family:Cairo,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;',
    'display:flex;align-items:center;justify-content:center;padding:clamp(20px,5vw,48px);overflow:auto}',
    '#m101gate .g{max-width:560px;width:100%;text-align:center}',
    '#m101gate .g:focus,#m101gate .g:focus-visible{outline:none}',
    '#m101gate .k{font:700 11.5px/1 Cairo,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#6B6558}',
    '#m101gate .k b{color:#1C2430;font-weight:800;letter-spacing:.02em}',
    '#m101gate h2{margin:18px 0 0;font:800 clamp(24px,4.6vw,34px)/1.16 Cairo,sans-serif;letter-spacing:-.01em}',
    '#m101gate p{margin:12px 0 0;font:400 clamp(13.5px,1.7vw,15px)/1.75 Cairo,sans-serif;color:#4C4740}',
    '#m101gate .c{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:28px}',
    '#m101gate button{font-family:inherit;cursor:pointer;text-align:start;background:#FFFDF8;border:1px solid #E2DCCD;',
    'border-radius:18px;padding:20px;color:#1C2430;box-shadow:0 1px 0 rgba(28,36,48,.04),0 12px 30px -24px rgba(28,36,48,.6);',
    'transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}',
    '#m101gate button:hover{border-color:#C9BFAB;transform:translateY(-2px);box-shadow:0 20px 44px -26px rgba(28,36,48,.6)}',
    '#m101gate button:focus-visible{outline:2px solid #2446D6;outline-offset:3px}',
    '#m101gate button[aria-pressed="true"]{border-color:#1C2430}',
    '#m101gate button b{display:block;font:800 clamp(18px,2.6vw,21px)/1.2 Cairo,sans-serif}',
    '#m101gate button span{display:block;margin-top:6px;font:600 12.5px/1.45 Cairo,sans-serif;color:#6B6558}',
    '#m101gate button span.ltr{direction:ltr;text-align:start;font-family:Fraunces,Georgia,serif;font-weight:600}',
    '#m101gate[lang="en"] button span{font-family:Fraunces,Georgia,serif;font-weight:600;direction:ltr;text-align:start}',
    '#m101gate .f{margin-top:22px;font:600 11.5px/1.7 Cairo,sans-serif;color:#6B6558}',
    '@media (max-width:520px){#m101gate .c{grid-template-columns:1fr}}',
    '@media (prefers-reduced-motion:reduce){#m101gate button{transition:none}#m101gate button:hover{transform:none}}',
    '.m101sw{font:600 12.5px/1 Cairo,sans-serif;color:#6B6558;background:none;border:0;padding:4px 2px;cursor:pointer}',
    '.m101sw:hover{color:#1C2430;text-decoration:underline;text-underline-offset:3px}',
    '.m101sw:focus-visible{outline:2px solid #2446D6;outline-offset:3px}',
    '.m101sep{color:#C9BFAB;margin:0 4px}',
    '#top .m101sw-top{font-family:Cairo,sans-serif;font-size:11px;line-height:1;color:rgba(255,255,255,.62);',
    'background:none;border:0;padding:4px 0 4px 2px;cursor:pointer;white-space:nowrap;order:3}',
    '#top .m101sw-top:hover{color:#fff;text-decoration:underline;text-underline-offset:3px}',
    '#top .m101sw-top:focus-visible{outline:2px solid #7C9BFF;outline-offset:2px;border-radius:4px}',
    '@media (max-width:520px){#top .m101sw-top{font-size:10.5px}}',
    '#ctl .m101sw-ctl{font-family:Cairo,sans-serif;font-size:11.5px;opacity:.8}',
    '#ctl .m101sw-ctl:hover{opacity:1}',
    '@media print{#m101gate{display:none!important}.m101sw,.m101sep,#top .m101sw-top,#ctl .m101sw-ctl{display:none!important}}'
  ].join('');

  function style() {
    var s = document.createElement('style');
    s.id = 'm101css';
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  /* --------------------------------------------------------------------- gate */
  function gate() {
    if (document.getElementById('m101gate')) return;
    var cur = get();
    var el = document.createElement('div');
    el.id = 'm101gate';
    /* the question can be English while the page behind it is still Arabic, and English
       punctuation reorders inside an RTL paragraph, so the gate declares its own direction */
    var gl = (window.M101I18N && window.M101I18N.gateLang) ? window.M101I18N.gateLang() : 'ar';
    el.setAttribute('dir', gl === 'en' ? 'ltr' : 'rtl');
    el.setAttribute('lang', gl);
    el.innerHTML =
      '<div class="g" role="dialog" aria-modal="true" aria-labelledby="m101q" tabindex="-1">' +
        '<div class="k"><b>Eto.Edu</b> · Mathematics</div>' +
        '<h2 id="m101q">' + G('gate.q', 'ثانوية عامة: لغات ولا عربي؟') + '</h2>' +
        '<p>' + G('gate.p', 'في مسار «لغات» كل مصطلح بيتقال بالإنجليزي، وفي مسار «عربي» بيتقال عربي. اختار مسارك وهنشغّلك النسخة بتاعتك.') + '</p>' +
        '<div class="c">' +
          '<button type="button" data-t="lg" aria-pressed="false"><b>' + G('gate.lg', 'لغات') + '</b><span class="ltr">' + G('gate.lgSub', 'power, derivative, limit') + '</span></button>' +
          '<button type="button" data-t="ar" aria-pressed="false"><b>' + G('gate.ar', 'عربي') + '</b><span>' + G('gate.arSub', 'الأس، المشتقة، النهاية') + '</span></button>' +
        '</div>' +
        '<div class="f">' + G('gate.f', 'هتتسأل مرة واحدة بس، وتقدر تغيّر المسار من تحت الصفحة في أي وقت.') + '</div>' +
      '</div>';

    var btns = el.querySelectorAll('button[data-t]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-t') === cur ? 'true' : 'false');
      btns[i].addEventListener('click', pick);
    }

    el.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = [].slice.call(el.querySelectorAll('button'));
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    var prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.appendChild(el);

    var dlg = el.querySelector('.g');
    try { dlg.focus({ preventScroll: true }); } catch (e) { try { dlg.focus(); } catch (e2) {} }

    function pick(e) {
      var v = e.currentTarget.getAttribute('data-t');
      var was = get();
      downFlag = false;
      try { sessionStorage.removeItem(DOWN); } catch (e2) {}
      set(v);
      if (el.parentNode) el.parentNode.removeChild(el);
      document.documentElement.style.overflow = prev || '';
      if (v !== INIT) { location.reload(); return; }
      labelSwitch();
      rewriteCourse();
    }
  }

  /* ------------------------------------------------------- change-track control */
  function labelSwitch() {
    var b = document.getElementById('m101sw');
    if (b) b.textContent = L('sw.change', 'تغيير المسار');
  }

  function mountSwitch() {
    if (document.getElementById('m101sw')) return;
    /* the rail carries the track switch on every page that has one; the footer copy is
       a duplicate there and only belongs on pages without a rail */
    if (document.querySelector('.rail .tsw')) return;
    var foot = document.querySelector('footer');
    if (foot) {
      var sep = document.createElement('span');
      sep.className = 'm101sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '·';
      var b = document.createElement('button');
      b.id = 'm101sw';
      b.type = 'button';
      b.className = 'm101sw';
      b.textContent = L('sw.change', 'تغيير المسار');
      b.addEventListener('click', gate);
      foot.appendChild(sep);
      foot.appendChild(b);
      return;
    }
    var top = document.querySelector('#top');
    if (top) {
      var t1 = document.createElement('button');
      t1.id = 'm101sw';
      t1.type = 'button';
      t1.className = 'm101sw m101sw-top';
      t1.textContent = L('sw.change', 'تغيير المسار');
      t1.title = 'Track: ' + (get() === 'lg' ? 'English terms' : 'Arabic terms');
      t1.addEventListener('click', gate);
      top.appendChild(t1);
      return;
    }
    var ctl = document.querySelector('#ctl');
    if (ctl) {
      var b2 = document.createElement('button');
      b2.id = 'm101sw';
      b2.type = 'button';
      b2.className = 'btn m101sw-ctl';
      b2.textContent = L('sw.change', 'تغيير المسار');
      b2.title = 'Track: ' + (get() === 'lg' ? 'English terms' : 'Arabic terms');
      b2.addEventListener('click', gate);
      ctl.appendChild(b2);
    }
  }

  /* --------------------------------------------------------------------- boot */
  style();
  INIT = get();
  if (!INIT) gate();

  function ready() {
    rewriteCourse();
    labelSwitch();
    mountSwitch();
    document.addEventListener('m101:lang', function () { labelSwitch(); rewriteCourse(); });
    probe();
    if (!document.getElementById('m101sw')) {
      var n = 0;
      var t = setInterval(function () {
        mountSwitch();
        if (document.getElementById('m101sw') || ++n > 24) clearInterval(t);
      }, 250);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();

  window.MAT101Track = {
    get: get,
    set: function (v) { set(v); location.reload(); },
    config: CFG,
    resolve: resolve
  };
})();

/* offline: register the worker once, from the one script every page loads */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  });
}
