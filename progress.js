/* Eto.Edu · MAT 101 — progress + resume. Local only, no backend. */
(function () {
  var KEY = 'mat101.prog.v1';
  var CH = [
    { n: 1, ar: 'الأساسيات الجبرية', en: 'Algebraic fundamentals', s: 12 },
    { n: 2, ar: 'الدوال', en: 'Functions', s: 15 },
    { n: 3, ar: 'النهايات والاتصال', en: 'Limits and continuity', s: 15 },
    { n: 4, ar: 'المشتقات', en: 'Derivatives', s: 17 },
    { n: 5, ar: 'تطبيقات المشتقة', en: 'Applications of derivatives', s: 21 }
  ];
  var PRN = 50;
  var TOTAL = 0;
  for (var ci = 0; ci < CH.length; ci++) TOTAL += CH[ci].s + PRN;

  function read() {
    var o = {};
    try { o = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { o = {}; }
    o.v = 1; o.ch = o.ch || {}; o.pr = o.pr || {};
    return o;
  }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function cnt(o, k, n) { var b = (o[k][n] || {}).s || {}; return Object.keys(b).length; }
  function mark(o, k, n, i) {
    o[k][n] = o[k][n] || { s: {} };
    if (o[k][n].s[i]) return false;
    o[k][n].s[i] = 1;
    return true;
  }
  function total(o) {
    var t = 0;
    for (var i = 0; i < CH.length; i++) t += cnt(o, 'ch', CH[i].n) + cnt(o, 'pr', CH[i].n);
    return t;
  }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function ord(n) { return ['', 'الأول', 'التاني', 'التالت', 'الرابع', 'الخامس'][n] || n; }

  window.MAT101Progress = { read: read, total: total, TOTAL: TOTAL, CH: CH };

  /* ---- capture every Audio the player builds (it never touches the DOM) ---- */
  var OA = window.Audio, made = [];
  if (OA) {
    var Shim = function (src) { var el = src ? new OA(src) : new OA(); made.push(el); return el; };
    Shim.prototype = OA.prototype;
    window.Audio = Shim;
  }
  window.MAT101Progress.audios = made;

  /* ------------------------------------------------------------------ styles */
  function css() {
    if (document.getElementById('m101progcss')) return;
    var s = document.createElement('style');
    s.id = 'm101progcss';
    s.appendChild(document.createTextNode([
      '.prog{margin-top:var(--s6);border:1px solid var(--line);background:var(--card);border-radius:20px;padding:clamp(18px,2.6vw,26px)}',
      '.prog .ph{display:flex;align-items:baseline;gap:var(--s3);margin:0 0 var(--s3)}',
      '.prog .ph b{font:800 15px/1 Cairo;letter-spacing:-.01em}',
      '.prog .ph .pc{margin-inline-start:auto;font:800 15px/1 Cairo;font-variant-numeric:tabular-nums}',
      '.prog .ph .pn{font:600 12.5px/1 Cairo;color:var(--mute)}',
      '.pbar{height:8px;border-radius:999px;background:#EDE7DA;overflow:hidden}',
      '.pbar i{display:block;height:100%;border-radius:999px;background:var(--hi);transition:width .4s ease}',
      '.pch{margin-top:var(--s4);padding-top:var(--s3);border-top:1px solid var(--line)}',
      '.pch .ph{margin-bottom:6px}',
      '.pch .ph b{font:800 12px/1 Cairo;color:var(--mute);font-variant-numeric:tabular-nums}',
      '.pch .ph span{font:700 13px/1.3 Cairo}',
      '.pch .ph em{font:700 12.5px/1 Cairo;font-style:normal;font-variant-numeric:tabular-nums;margin-inline-start:auto;color:var(--ink)}',
      '.pch .pbar{height:6px}',
      '.pch .pc2{display:flex;gap:var(--s3);margin-top:6px;font:600 11.5px/1 Cairo;color:var(--mute);font-variant-numeric:tabular-nums}',
      '.presume{display:inline-flex;align-items:center;gap:var(--s2);margin-top:var(--s5);font:800 13.5px/1 Cairo;color:#fff;background:var(--ink);border-radius:999px;padding:12px 18px}',
      '.presume:hover{background:var(--hi)}',
      '.presume span{font:600 12px/1 Cairo;opacity:.75}',
      '.prog[data-mode="mini"]{margin:var(--s4) 0 0;padding:0;border:0;background:none;border-radius:0}',
      '.prog[data-mode="mini"] .ph{margin-bottom:6px}',
      '.prog[data-mode="mini"] .ph b{font:700 11.5px/1 Cairo;color:var(--mute);letter-spacing:.04em}',
      '.prog[data-mode="mini"] .ph .pc{font:800 13px/1 Cairo;color:var(--ink)}',
      '.prog[data-mode="mini"] .pbar{height:5px}',
      '.prog[data-mode="mini"] .presume{margin-top:var(--s3);padding:8px 13px;font-size:12px;background:none;color:var(--hi);border:1px solid var(--line)}',
      '.prog[data-mode="mini"] .presume:hover{background:none;border-color:var(--hi)}',
      '.prog[data-mode="mini"] .presume span{display:none}',
      '#m101resume{background:#2446D6;border-color:#2446D6}',
      '@media (max-width:700px){.prog{padding:var(--s4)}.presume{width:100%;justify-content:center}}',
      '@media (prefers-reduced-motion:reduce){.pbar i{transition:none}}'
    ].join('')));
    (document.head || document.documentElement).appendChild(s);
  }

  /* --------------------------------------------------------------- rendering */
  function target(kind, n) { return (kind === 'ch' ? 'chapter-' : 'problems-') + n + '.html'; }

  function render() {
    var el = document.getElementById('m101prog');
    if (!el) return;
    css();
    var o = read(), t = total(o), p = pct(t, TOTAL);
    var mode = el.getAttribute('data-mode') || 'full';
    if (!t) { el.hidden = true; el.innerHTML = ''; return; }
    el.hidden = false;

    if (mode === 'mini') {
      el.innerHTML = '<div class="ph"><b>تقدّمك</b><span class="pc">' + p + '%</span></div>' +
        '<div class="pbar"><i style="width:' + p + '%"></i></div>' +
        (t ? resumeLink(o, 'mini') : '');
      return;
    }

    var rows = CH.map(function (c) {
      var a = cnt(o, 'ch', c.n), b = cnt(o, 'pr', c.n), tot = c.s + PRN, done = a + b;
      return '<div class="pch">' +
        '<div class="ph"><b>' + ('0' + c.n) + '</b><span>' + c.ar + '</span><em dir="ltr">' + done + '/' + tot + '</em></div>' +
        '<div class="pbar"><i style="width:' + pct(done, tot) + '%"></i></div>' +
        '<div class="pc2"><span>شرح <bdi dir="ltr">' + a + '/' + c.s + '</bdi></span>' +
        '<span>حل <bdi dir="ltr">' + b + '/' + PRN + '</bdi></span></div>' +
        '</div>';
    }).join('');

    el.innerHTML = '<div class="ph"><b>تقدّمك</b><span class="pn">خلصت <bdi dir="ltr">' + t + '/' + TOTAL + '</bdi> خطوة</span>' +
      '<span class="pc">' + p + '%</span></div>' +
      '<div class="pbar"><i style="width:' + p + '%"></i></div>' +
      rows + (t ? resumeLink(o, 'full') : '');
  }

  function resumeLink(o, mode) {
    var l = o.last;
    if (!l) return '';
    var c = CH[l.n - 1];
    if (!c) return '';
    var label = (l.kind === 'ch' ? 'الفصل ' + ord(l.n) : 'مسائل الفصل ' + ord(l.n)) + ' · المشهد ' + (l.i + 1);
    return '<a class="presume" href="' + target(l.kind, l.n) + '#go">كمّل من هنا <span>' + label + '</span></a>';
  }

  /* ---------------------------------------------------------------- tracking */
  function track() {
    var L = window.__L;
    if (!L || !L.scenes) return;
    var kind = null, n = 0, m;
    if ((m = /chapter-(\d)\.html$/.exec(location.pathname))) { kind = 'ch'; n = +m[1]; }
    else if ((m = /problems-(\d)\.html$/.exec(location.pathname))) { kind = 'pr'; n = +m[1]; }
    if (!kind) return;

    var byTitle = {}, titles = [];
    for (var i = 0; i < L.scenes.length; i++) {
      var t = L.scenes[i].title || {};
      titles[i] = (t.ar || '') + ' | ' + (t.en || '');
      byTitle[titles[i]] = i;
    }

    var cur = 0;
    var o = read();
    var last = o.last;

    function save(force) {
      var now = Date.now();
      var l = o.last;
      if (!force && l && l.kind === kind && l.n === n && l.i === cur) return;
      o.last = { kind: kind, n: n, i: cur, t: now };
      write(o);
    }
    function watched(i) {
      var o2 = read();
      if (mark(o2, kind, n, i)) {
        o2.last = { kind: kind, n: n, i: cur, t: Date.now() };
        write(o2);
        o = o2;
      }
    }

    /* follow the scene the player is on */
    var chip = document.getElementById('chip');
    if (chip) {
      var sync = function () {
        var idx = byTitle[(chip.textContent || '').trim()];
        if (idx === undefined || idx === cur) return;
        cur = idx;
        save();
      };
      new MutationObserver(sync).observe(chip, { childList: true, characterData: true, subtree: true });
      sync();
    }

    /* a scene counts as watched once its audio passes 60% */
    for (var k = 0; k < made.length; k++) {
      (function (el) {
        var hit = function () {
          if (!el.duration || !isFinite(el.duration) || el.duration < 3) return;
          if (el.currentTime / el.duration >= 0.6) watched(cur);
        };
        el.addEventListener('timeupdate', hit);
        el.addEventListener('ended', function () { watched(cur); });
        el.addEventListener('play', function () { save(); });
      })(made[k]);
    }

    /* resume: #go jumps to the stored scene, and the nav gets a control for it */
    var jump = function (i) {
      if (typeof window.__seek === 'function') { window.__seek(i, 0); return true; }
      return false;
    };
    if (location.hash === '#go' && last && last.kind === kind && last.n === n && last.i > 0) {
      setTimeout(function () { jump(last.i); history.replaceState(null, '', location.pathname + location.search); }, 420);
    }

    var ctl = document.getElementById('ctl');
    if (ctl && last && last.kind === kind && last.n === n && last.i > 0 && last.i !== cur) {
      var b = document.createElement('button');
      b.className = 'btn';
      b.id = 'm101resume';
      b.type = 'button';
      b.textContent = 'كمّل من هنا · ' + (last.i + 1);
      b.title = 'Resume at scene ' + (last.i + 1);
      b.onclick = function () { if (jump(last.i)) b.remove(); };
      ctl.appendChild(b);
    }

  }

  function boot() {
    css();
    render();
    track();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 0); });
  } else {
    setTimeout(boot, 0);
  }
  window.addEventListener('storage', function (e) { if (e.key === KEY) render(); });
})();
