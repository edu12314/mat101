/* Eto.Edu · Mathematics — progress + resume. Local only, no backend. */
(function () {
  var KEY = 'mat101.prog.v1';
  /* every string this file writes goes through the site dictionary when it is loaded */
  function L(k, fb) { return (window.M101I18N && window.M101I18N.t) ? window.M101I18N.t(k) : fb; }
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

  /* the rail's progress line is static markup on every page but the home one, so it kept
     the Arabic fallback when the track was already English at load. Paint it from the
     store and the dictionary, on boot and again whenever the language changes. */
  function paintRail() {
    var pd = document.getElementById('rpd');
    if (!pd) return;
    var o = read(), t = total(o), p = pct(t, TOTAL);
    var pc = document.getElementById('rp1'), bar = document.getElementById('rb1');
    if (pc) pc.textContent = p + '%';
    if (bar) bar.style.width = p + '%';
    pd.textContent = L('rail.steps', '{done}/{total} خطوة').replace('{done}', t).replace('{total}', TOTAL);
  }
  window.MAT101Progress.paintRail = paintRail;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paintRail);
  else paintRail();
  document.addEventListener('m101:lang', paintRail);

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
      '.misses{margin-top:var(--s4);border:1px solid var(--line);background:var(--card);border-radius:20px;padding:clamp(18px,2.6vw,26px)}',
      '.misses .ph{display:flex;align-items:baseline;gap:var(--s3);margin:0 0 var(--s3)}',
      '.misses .ph b{font:800 15px/1 Cairo}',
      '.misses .ph .pn{margin-inline-start:auto;font:600 12px/1 Cairo;color:var(--mute)}',
      '.misses ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}',
      '.misses li{display:flex;align-items:center;gap:var(--s3);flex-wrap:wrap;font:600 13px/1.4 Cairo;border-top:1px solid var(--line);padding-top:6px}',
      '.misses li:first-child{border-top:0;padding-top:0}',
      '.misses .mn{font:800 11.5px/1 Cairo;color:var(--mute);flex:none;font-variant-numeric:tabular-nums}',
      '.misses .mt{flex:1;min-width:0}',
      '.misses a{font:800 12px/1 Cairo;color:var(--hi);flex:none}',
      '.misses .mx{font:700 11.5px/1 Cairo;color:var(--mute);background:none;border:1px solid var(--line);border-radius:999px;padding:5px 9px;cursor:pointer;flex:none}',
      '.misses .mx:hover{color:var(--ink);border-color:#C9BFAB}',
      '.misses .emp{display:flex;align-items:center;gap:var(--s4);flex-wrap:wrap;padding:2px 0}',
      '.misses .emp svg{flex:none;width:104px;height:auto;color:#C9BFAB}',
      '.misses .emp b{display:block;font:800 14px/1.3 Cairo;color:var(--ink);margin-bottom:4px}',
      '.misses .emp span{display:block;font:600 13px/1.7 Cairo;color:var(--mute);max-width:46ch}',
      'html[data-theme="dark"] .misses .emp svg{color:#3A414D}',
      'html[data-theme="dark"] .misses{background:#191E26;border-color:#2B313B}',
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
      el.innerHTML = '<div class="ph"><b>' + L('prog.title', 'تقدّمك') + '</b><span class="pc">' + p + '%</span></div>' +
        '<div class="pbar"><i style="width:' + p + '%"></i></div>' +
        (t ? resumeLink(o, 'mini') : '');
      return;
    }

    var rows = CH.map(function (c) {
      var a = cnt(o, 'ch', c.n), b = cnt(o, 'pr', c.n), tot = c.s + PRN, done = a + b;
      return '<div class="pch">' +
        '<div class="ph"><b>' + ('0' + c.n) + '</b><span>' + L('c.math1.ch' + c.n, c.ar) + '</span><em dir="ltr">' + done + '/' + tot + '</em></div>' +
        '<div class="pbar"><i style="width:' + pct(done, tot) + '%"></i></div>' +
        '<div class="pc2"><span>' + L('prog.ch', 'شرح') + ' <bdi dir="ltr">' + a + '/' + c.s + '</bdi></span>' +
        '<span>' + L('prog.pr', 'حل') + ' <bdi dir="ltr">' + b + '/' + PRN + '</bdi></span></div>' +
        '</div>';
    }).join('');

    el.innerHTML = '<div class="ph"><b>' + L('prog.title', 'تقدّمك') + '</b><span class="pn">' + L('prog.done', 'خلصت {done}/{total} خطوة').replace('{done}', '<bdi dir="ltr">' + t + '</bdi>').replace('{total}', TOTAL) + '</span>' +
      '<span class="pc">' + p + '%</span></div>' +
      '<div class="pbar"><i style="width:' + p + '%"></i></div>' +
      rows + (t ? resumeLink(o, 'full') : '');
  }

  function resumeLink(o, mode) {
    var l = o.last;
    if (!l) return '';
    var c = CH[l.n - 1];
    if (!c) return '';
    var label = (l.kind === 'ch' ? L('prog.chapter', 'الفصل {n}') : L('prog.problems', 'مسائل الفصل {n}')).replace('{n}', l.n) +
      ' · ' + L('prog.scene', 'المشهد {n}').replace('{n}', l.i + 1);
    return '<a class="presume" href="' + target(l.kind, l.n) + '#go">' + L('prog.resume', 'كمّل من هنا') + ' <span>' + label + '</span></a>';
  }

  /* ---------------------------------------------------------------- tracking */
  function track() {
    /* LS, not L: L is the dictionary helper this file uses two lines further down, and a
       local L here shadowed it, so drawing the resume button threw */
    var LS = window.__L;
    if (!LS || !LS.scenes) return;
    var kind = null, n = 0, m;
    if ((m = /chapter-(\d)\.html$/.exec(location.pathname))) { kind = 'ch'; n = +m[1]; }
    else if ((m = /problems-(\d)\.html$/.exec(location.pathname))) { kind = 'pr'; n = +m[1]; }
    if (!kind) return;

    var byTitle = {}, titles = [];
    for (var i = 0; i < LS.scenes.length; i++) {
      var t = LS.scenes[i].title || {};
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
        /* the player marks the chip with the scene index, so an English-only chip still tracks */
        var d = chip.getAttribute('data-si');
        if (d !== null && d !== '') {
          var di = +d;
          if (di !== cur) { cur = di; save(); }
          return;
        }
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
      b.textContent = L('prog.resume', 'كمّل من هنا') + ' · ' + (last.i + 1);
      b.title = 'Resume at scene ' + (last.i + 1);
      b.onclick = function () { if (jump(last.i)) b.remove(); };
      ctl.appendChild(b);
    }

  }

  /* ------------------------------------------------ mistakes (phase 8) */
  var MKEY = 'mat101.mistakes.v1';
  function readM() { try { return JSON.parse(localStorage.getItem(MKEY) || '{}') || {}; } catch (e) { return {}; } }
  function clearMiss(c, p) {
    var m = readM();
    if (m[c]) { delete m[c][p]; if (!Object.keys(m[c]).length) delete m[c]; }
    try { localStorage.setItem(MKEY, JSON.stringify(m)); } catch (e) {}
    renderMisses();
  }
  /* the store is keyed by the QUESTION number (quiz.html / exam.html write m[ch][q+1]);
     the panel has to show the solved PROBLEM that practises the same technique, so it
     translates through PMAP. An entry that carries its own problem number wins. */
  function problemOf(c, key, entry) {
    if (entry && entry.p) return entry.p;
    var arr = (window.MAT101_PMAP || {})[c] || [];
    return arr[key - 1] || 0;
  }
  function renderMisses() {
    var el = document.getElementById('m101misses');
    if (!el) return;
    var m = readM(), rows = [], seen = {};
    for (var c = 1; c <= 5; c++) {
      var o = m[c] || {};
      Object.keys(o).map(Number).sort(function (a, b) { return a - b; }).forEach(function (q) {
        var entry = o[q] || {};
        var p = problemOf(c, q, entry);
        var k = c + '/' + (p || 'q' + q);
        if (seen[k]) return;
        seen[k] = 1;
        rows.push({ c: c, q: q, p: p, topic: entry.topic || '' });
      });
    }
    if (!rows.length) {
      el.hidden = false;
      el.innerHTML = '<div class="emp">' +
        '<svg viewBox="0 0 220 140" role="img" aria-hidden="true" fill="none">' +
          '<rect x="34" y="18" width="152" height="104" rx="10" stroke="currentColor" stroke-width="2"/>' +
          '<path d="M56 48h60M56 70h84M56 92h44" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' +
          '<circle cx="160" cy="94" r="24" stroke="#2446D6" stroke-width="2.4"/>' +
          '<path d="M150 94l7 7 14-16" stroke="#2446D6" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>' +
        '<div><b>' + L('misses.emptyB', 'لسه مفيش حاجة غلطت فيها') + '</b><span>' + L('misses.emptyD', 'أول ما تغلط في سؤال في الكويز أو في الامتحان، المسألة اللي بتشرح نفس الفكرة هتظهر هنا، وتقدر تعلّمها «عرفتها» لما تظبطها.') + '</span></div>' +
      '</div>';
      return;
    }
    el.hidden = false;
    el.innerHTML = '<div class="ph"><b>' + L('misses.title', 'اللي غلطت فيه') + '</b><span class="pn">' + rows.length +
      ' ' + (rows.length === 1 ? L('misses.count1', 'مسألة') : L('misses.countN', 'مسائل')) + '</span></div><ul>' +
      rows.map(function (r) {
        var head = r.p ? L('misses.problem', 'مسألة {n}').replace('{n}', r.p) : L('misses.chapterProblems', 'مسائل الفصل');
        var href = 'problems-' + r.c + '.html' + (r.p ? '#p' + r.p : '');
        return '<li><span class="mn">' + ('0' + r.c) + ' · ' + head + '</span>' +
          '<span class="mt">' + r.topic + '</span>' +
          '<a href="' + href + '">' + L('misses.open', 'افتح المسألة ←') + '</a>' +
          '<button type="button" class="mx" data-c="' + r.c + '" data-p="' + r.q + '">' + L('misses.known', 'عرفتها ✓') + '</button></li>';
      }).join('') + '</ul>';
    [].forEach.call(el.querySelectorAll('.mx'), function (b) {
      b.onclick = function () { clearMiss(b.getAttribute('data-c'), b.getAttribute('data-p')); };
    });
  }

  function boot() {
    css();
    render();
    renderMisses();
    track();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 0); });
  } else {
    setTimeout(boot, 0);
  }
  window.addEventListener('storage', function (e) { if (e.key === KEY) render(); });
  document.addEventListener('m101:lang', function () { try { render(); renderMisses(); } catch (e) {} });
})();
