/* Eto.Edu · Mathematics — the Tools page, tool one: the function analyzer.
   Type f(x) on the left, see it drawn on the right, and read f′, f″, f‴ … underneath
   until the derivatives die out at zero.

   The maths is done by two libraries vendored into assets/tools/ so the page works
   offline: math.js parses, evaluates and typesets (its toTex is what KaTeX shows), and
   nerdamer with its calculus add-on differentiates and simplifies. math.js alone leaves
   decimal coefficients behind (2^x came out as 0.6931471805599453·2^x); nerdamer returns
   ln(2)·2^x, so nerdamer's form is the one printed and math.js is the fallback when
   nerdamer cannot read the expression. The curve and the zero test use math.js. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ words */
  var T = {
    ar: {
      'title': 'أدوات · Mathematics — Eto.Edu',
      'kicker': 'أدوات',
      'h1': 'محلل الدوال',
      'h1em': 'Type it, see it, differentiate it',
      'lede': 'اكتب الدالة على الشمال بالكيبورد اللي تحت، وشوفها بتترسم على اليمين وانت بتكتب. وتحت الرسم طالعة المشتقة الأولى والتانية والتالتة ورا بعض، لحد ما المشتقة تبقى صفر.',
      'fxAria': 'اكتب الدالة هنا',
      'ph': 'مثال: x^3 - 3x',
      'kbtn': 'افتح الكيبورد',
      'kNum': 'أرقام', 'kOp': 'عمليات', 'kPow': 'أسس وجذور', 'kFn': 'دوال',
      'kTrig': 'مثلثية', 'kInv': 'مثلثية عكسية', 'kEdit': 'مسح',
      'tip': 'كل زرار بيكتب مكان المؤشر. تقدر كمان تكتب بالكيبورد العادي، وعلامة الضرب والقسمة والأس شغالين زي ما هما.',
      'graph': 'الرسم البياني',
      'graphNote': 'الرسم بيتحدّث وانت بتكتب. الخطوط اللي مش معرّفة زي 1/x مش بتتوصل عبر القفزة.',
      'derivH': 'المشتقات',
      'd1': 'المشتقة الأولى', 'd2': 'المشتقة التانية', 'd3': 'المشتقة التالتة',
      'd4': 'المشتقة الرابعة', 'd5': 'المشتقة الخامسة', 'd6': 'المشتقة السادسة',
      'zero': 'صفر', 'zeroNote': 'المشتقة وصلت لصفر، وبعدها كل المشتقات صفر برضه.',
      'more': 'مفيش مشتقة وصلت لصفر لحد المشتقة السادسة: المشتقة هنا بتلف على نفسها (زي $\\sin$ و $\\cos$) أو بتفضل تكبر. الباقي كله مش هيفيدك.',
      'empty': 'اكتب دالة عشان تشوف رسمها ومشتقاتها.',
      'bad': 'الدالة دي مش مفهومة. شوف الأقواس والعمليات.',
      'needArg': 'فيه دالة اتفتح قوسها ولسه فاضية، أو حرف مش موجود في الدالة. كمّلها.',
      'nodraw': 'الدالة دي مش معرّفة في المدى اللي بنرسمه، فمفيش منحنى يترسم. جرّب تغيّرها.',
      'absZero': 'خد بالك: $|x|$ مش قابلة للاشتقاق عند $x = 0$، فالمشتقة اللي فوق دي صح لكل $x \\neq 0$ بس، وعند الصفر مفيش مشتقة.',
      'absOnly': 'بعد كده كل المشتقات صفر لأي $x \\neq 0$، وعند $x = 0$ نفسها الدالة مش قابلة للاشتقاق، فمفيش فايدة من كتابة الباقي.',
      'unsupported': 'الرسم شغال، بس المشتقة مش قادرة تتحسب للدالة دي.',
      'back': 'رجوع',
      'clear': 'امسح'
    },
    en: {
      'title': 'Tools · Mathematics — Eto.Edu',
      'kicker': 'Tools',
      'h1': 'Function analyzer',
      'h1em': 'Type it, see it, differentiate it',
      'lede': 'Write the function on the left with the keyboard under it, and watch it drawn on the right as you type. Below the graph come the first derivative, the second, the third and on, until a derivative comes out zero.',
      'fxAria': 'Type the function here',
      'ph': 'e.g. x^3 - 3x',
      'kbtn': 'Open the keypad',
      'kNum': 'Numbers', 'kOp': 'Operations', 'kPow': 'Powers and roots', 'kFn': 'Functions',
      'kTrig': 'Trig', 'kInv': 'Inverse trig', 'kEdit': 'Clear',
      'tip': 'Every key writes at the cursor. The ordinary keyboard works too, and the multiply, divide and power signs all work as they are.',
      'graph': 'The graph',
      'graphNote': 'The curve redraws as you type. Where the function is undefined, as at 1/x, the line is not drawn across the jump.',
      'derivH': 'Derivatives',
      'd1': 'First derivative', 'd2': 'Second derivative', 'd3': 'Third derivative',
      'd4': 'Fourth derivative', 'd5': 'Fifth derivative', 'd6': 'Sixth derivative',
      'zero': 'zero', 'zeroNote': 'The derivative is zero here, so every derivative after it is zero too.',
      'more': 'No derivative reached zero by the sixth: here they cycle (as with $\\sin$ and $\\cos$) or keep growing. Nothing further helps.',
      'empty': 'Type a function to see its graph and its derivatives.',
      'bad': "That function could not be read. Check the brackets and the operations.",
      'needArg': 'A function is open with nothing inside it, or there is a letter that is not part of the function. Finish it.',
      'nodraw': 'This function is undefined across the range drawn here, so there is no curve to show. Try another one.',
      'absZero': 'Careful: $|x|$ has no derivative at $x = 0$, so the derivative above holds only for $x \\neq 0$. At zero there is no derivative.',
      'absOnly': 'Past this, every derivative is zero for $x \\neq 0$, and at $x = 0$ the function has no derivative at all, so there is nothing more to write.',
      'unsupported': 'The graph works, but this one cannot be differentiated.',
      'back': 'Back',
      'clear': 'Clear'
    }
  };
  function lang() { return (window.M101I18N && window.M101I18N.lang && window.M101I18N.lang() === 'en') ? 'en' : 'ar'; }
  function t(k) { var L = lang(); return (T[L] && T[L][k] != null) ? T[L][k] : (T.ar[k] != null ? T.ar[k] : k); }

  /* ------------------------------------------------------- what he types → maths */
  /* The keys and the input speak calculator: ln for natural log, log for base ten,
     arcsin for the inverse. math.js spells those log, log10 and asin; nerdamer spells
     them log, log10 and asin too. Both also read an implicit product (2x, 3sin(x)). */
  function clean(s) {
    return (s || '')
      .replace(/[×·∙]/g, '*').replace(/[÷∕]/g, '/').replace(/[−–—]/g, '-')
      .replace(/[√]/g, 'sqrt').replace(/[πΠ]/g, 'pi')
      .replace(/arcsin/gi, 'asin').replace(/arccos/gi, 'acos').replace(/arctan/gi, 'atan')
      .replace(/\bln\b/gi, 'log')
      .replace(/\blog10\b/gi, 'log10')
      .replace(/\blog\b/gi, 'log10')
      .replace(/\s+/g, ' ');
  }
  /* the same text, with the natural log written the way nerdamer wants it */
  function cleanN(s) {
    return (s || '')
      .replace(/[×·∙]/g, '*').replace(/[÷∕]/g, '/').replace(/[−–—]/g, '-')
      .replace(/[√]/g, 'sqrt').replace(/[πΠ]/g, 'pi')
      .replace(/arcsin/gi, 'asin').replace(/arccos/gi, 'acos').replace(/arctan/gi, 'atan')
      .replace(/\bln\b/gi, 'log')
      .replace(/\s+/g, ' ');
  }

  /* ------------------------------------------------------------------ the keys */
  /* ins: what lands in the box. back: how many places to step back afterwards, so
     sin() leaves the caret inside its own brackets. */
  var ROWS = [
    { lab: 'kNum', cols: 4, colsm: 4, num: true, keys: [
      { t: '7', ins: '7' }, { t: '8', ins: '8' }, { t: '9', ins: '9' }, { t: '\u00f7', ins: '/' },
      { t: '4', ins: '4' }, { t: '5', ins: '5' }, { t: '6', ins: '6' }, { t: '\u00d7', ins: '*' },
      { t: '1', ins: '1' }, { t: '2', ins: '2' }, { t: '3', ins: '3' }, { t: '\u2212', ins: '-' },
      { t: '0', ins: '0' }, { t: '.', ins: '.' }, { t: 'x', ins: 'x', cls: 'fn' }, { t: '+', ins: '+' }
    ] },
    { lab: 'kPow', cols: 5, colsm: 5, keys: [
      { t: 'x<sup>2</sup>', ins: '^2' }, { t: 'x<sup>3</sup>', ins: '^3' }, { t: 'x<sup>n</sup>', ins: '^', cls: 'fn' },
      { t: '\u221a', ins: 'sqrt()', back: 1, cls: 'fn' }, { t: '\u221b', ins: 'cbrt()', back: 1, cls: 'fn' },
      { t: '( )', ins: '()', back: 1, cls: 'fn' }, { t: '|x|', ins: 'abs()', back: 1, cls: 'fn' },
      { t: '\u03c0', ins: 'pi', cls: 'fn' }, { t: 'e', ins: 'e', cls: 'fn' }, { t: 'e<sup>x</sup>', ins: 'e^', cls: 'fn' }
    ] },
    { lab: 'kFn', cols: 5, colsm: 5, keys: [
      { t: 'ln', ins: 'ln()', back: 1, cls: 'fn' }, { t: 'log', ins: 'log()', back: 1, cls: 'fn' },
      { t: 'log<sub>b</sub>', ins: 'log(,)', back: 2, cls: 'fn' }, { t: 'x<sup>\u22121</sup>', ins: '^(-1)', cls: 'fn' },
      { t: ',', ins: ',', cls: 'fn' }
    ] },
    { lab: 'kTrig', cols: 6, colsm: 3, keys: [
      { t: 'sin', ins: 'sin()', back: 1, cls: 'fn' }, { t: 'cos', ins: 'cos()', back: 1, cls: 'fn' },
      { t: 'tan', ins: 'tan()', back: 1, cls: 'fn' }, { t: 'sec', ins: 'sec()', back: 1, cls: 'fn' },
      { t: 'csc', ins: 'csc()', back: 1, cls: 'fn' }, { t: 'cot', ins: 'cot()', back: 1, cls: 'fn' }
    ] },
    { lab: 'kInv', cols: 3, colsm: 3, keys: [
      { t: 'sin<sup>\u22121</sup>', ins: 'arcsin()', back: 1, cls: 'fn' },
      { t: 'cos<sup>\u22121</sup>', ins: 'arccos()', back: 1, cls: 'fn' },
      { t: 'tan<sup>\u22121</sup>', ins: 'arctan()', back: 1, cls: 'fn' }
    ] },
    { lab: 'kEdit', cols: 2, colsm: 2, keys: [
      { t: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 6.5H9.4L3.2 12l6.2 5.5h11.1a.9.9 0 0 0 .9-.9V7.4a.9.9 0 0 0-.9-.9z"/><path d="M12.4 9.9l4.2 4.2M16.6 9.9l-4.2 4.2"/></svg>', ins: null, act: 'back', cls: 'wide ic' },
      { t: 'clear', ins: null, act: 'clear', cls: 'wide clr warn', tkey: 'clear' }
    ] }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var inp, kbd, canvas, ctx, fxtex, errEl, derivsEl, moreEl, kpal, kbtn, fxprev;

  function insert(text, back) {
    var a = inp.selectionStart, b = inp.selectionEnd;
    if (a == null) { a = b = inp.value.length; }
    inp.value = inp.value.slice(0, a) + text + inp.value.slice(b);
    var at = a + text.length - (back || 0);
    inp.setSelectionRange(at, at);
    inp.focus();
    run();
  }
  function backspace() {
    var a = inp.selectionStart, b = inp.selectionEnd;
    if (a == null) { a = b = inp.value.length; }
    if (a === b) {
      if (a === 0) return;
      inp.value = inp.value.slice(0, a - 1) + inp.value.slice(b);
      a = b = a - 1;
    } else {
      inp.value = inp.value.slice(0, a) + inp.value.slice(b);
    }
    inp.setSelectionRange(a, b === a ? a : a);
    inp.focus();
    run();
  }

  /* The keypad floats. It is position:fixed and out of the flow, so opening it moves
     nothing on the page: no card grows, no text reflows. It is placed from the button's
     own box each time it opens, opens upward when there is more room above than below,
     and caps its height at the room it has so a small screen scrolls inside it. */
  function placePal() {
    if (!kpal || kpal.hidden) return;
    var r = kbtn.getBoundingClientRect();
    kpal.style.maxHeight = 'none';
    var pw = kpal.offsetWidth || 320;
    var ph = kpal.offsetHeight || 240;
    var gap = 8, edge = 10;
    var below = window.innerHeight - r.bottom - gap - edge;
    var above = r.top - gap - edge;
    var up = ph > below && above > below;
    var room = Math.max(150, up ? above : below);
    var h = Math.min(ph, room);
    kpal.style.maxHeight = h + 'px';
    var top = up ? Math.max(edge, r.top - gap - h) : r.bottom + gap;
    var left = r.left;
    if (left + pw > window.innerWidth - edge) left = window.innerWidth - edge - pw;
    if (left < edge) left = edge;
    kpal.style.left = Math.round(left) + 'px';
    kpal.style.top = Math.round(top) + 'px';
  }
  function outside(e) {
    if (kpal.contains(e.target) || kbtn.contains(e.target)) return;
    closePal(false);
  }
  function closePal(focus) {
    if (!kpal || kpal.hidden) return;
    kpal.hidden = true;
    kbtn.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', outside, true);
    window.removeEventListener('scroll', placePal, true);
    window.removeEventListener('resize', placePal);
    if (focus) kbtn.focus();
  }
  function openPal() {
    if (!kpal) return;
    kpal.hidden = false;
    placePal();
    kbtn.setAttribute('aria-expanded', 'true');
    document.addEventListener('pointerdown', outside, true);
    window.addEventListener('scroll', placePal, true);
    window.addEventListener('resize', placePal);
  }

  function buildKeyboard() {
    kbd.innerHTML = '';
    ROWS.forEach(function (row) {
      var lab = document.createElement('div');
      lab.className = 'klab';
      lab.textContent = t(row.lab);
      lab.setAttribute('data-lab', row.lab);
      kbd.appendChild(lab);
      var line = document.createElement('div');
      line.className = 'krow' + (row.num ? ' num' : '');
      line.style.setProperty('--cols', row.cols);
      line.style.setProperty('--colsm', row.colsm || row.cols);
      row.keys.forEach(function (k) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'k ' + (k.cls || '');
        b.innerHTML = k.t;
        b.setAttribute('data-ins', k.ins == null ? '' : k.ins);
        if (k.act) b.setAttribute('data-act', k.act);
        if (k.tkey) b.setAttribute('data-tkey', k.tkey);
        var name = k.t.replace(/<[^>]+>/g, '');
        b.setAttribute('aria-label', name || (k.act === 'back' ? t('clear') : ''));
        b.addEventListener('click', function () {
          if (k.act === 'back') backspace();
          else if (k.act === 'clear') { inp.value = ''; inp.focus(); run(); }
          else insert(k.ins, k.back);
          closePal(false);
        });
        line.appendChild(b);
      });
      kbd.appendChild(line);
    });
  }

  /* ------------------------------------------------------------------ the graph */
  var view = { x0: -8, x1: 8, y: 6 };
  function colours() {
    var cs = getComputedStyle(document.documentElement);
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    function v(n, fb) { var s = cs.getPropertyValue(n); return (s && s.trim()) || fb; }
    return {
      grid: v('--grid', dark ? '#20262F' : '#EDE6D8'),
      axis: v('--axis', dark ? '#3A414D' : '#C9BFAB'),
      ink: v('--ink', dark ? '#ECE8DF' : '#12151A'),
      hi: v('--hi', dark ? '#8AA6FF' : '#2446D6'),
      mute: v('--mute', dark ? '#9A9384' : '#6B6558'),
      paper: v('--paper', dark ? '#12161C' : '#F6F3EC')
    };
  }
  function niceStep(raw) {
    if (!isFinite(raw) || raw <= 0) return 1;
    var p = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10));
    var m = raw / p;
    return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
  }
  function fmt(v) {
    if (!isFinite(v)) return '';
    var a = Math.abs(v);
    if (a !== 0 && (a < 0.001 || a >= 10000)) return v.toExponential(1);
    return (Math.round(v * 1000) / 1000).toString();
  }

  function fitY(fn) {
    var top = 0, vals = [];
    for (var i = 0; i <= 240; i++) {
      var x = view.x0 + (view.x1 - view.x0) * i / 240;
      var y = fn(x);
      if (isFinite(y) && Math.abs(y) < 1e6) vals.push(Math.abs(y));
    }
    if (!vals.length) return 6;
    vals.sort(function (a, b) { return a - b; });
    var q = vals[Math.min(vals.length - 1, Math.floor(vals.length * 0.94))];
    if (!isFinite(q) || q < 1) q = 1;
    return Math.min(q * 1.3, 40);
  }

  function draw(fn) {
    if (!canvas) return;
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    var C = colours();
    var pad = 26;
    var X = function (x) { return pad + (x - view.x0) / (view.x1 - view.x0) * (w - pad * 2); };
    var Y = function (y) { return h / 2 - y / view.y * (h / 2 - 10); };

    var step = niceStep((view.x1 - view.x0) / Math.max(4, Math.round(w / 78)));
    ctx.lineWidth = 1;
    ctx.strokeStyle = C.grid;
    ctx.beginPath();
    for (var gx = Math.ceil(view.x0 / step) * step; gx <= view.x1 + 1e-9; gx += step) {
      var sx = Math.round(X(gx)) + 0.5;
      ctx.moveTo(sx, 0); ctx.lineTo(sx, h);
    }
    var ystep = niceStep((view.y * 2) / Math.max(3, Math.round(h / 52)));
    for (var gy = -Math.floor(view.y / ystep) * ystep; gy <= view.y + 1e-9; gy += ystep) {
      var sy = Math.round(Y(gy)) + 0.5;
      ctx.moveTo(0, sy); ctx.lineTo(w, sy);
    }
    ctx.stroke();

    ctx.strokeStyle = C.axis; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, Math.round(Y(0)) + 0.5); ctx.lineTo(w, Math.round(Y(0)) + 0.5);
    ctx.moveTo(Math.round(X(0)) + 0.5, 0); ctx.lineTo(Math.round(X(0)) + 0.5, h);
    ctx.stroke();

    ctx.fillStyle = C.mute;
    ctx.font = '600 10.5px Cairo, system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (var lx = Math.ceil(view.x0 / step) * step; lx <= view.x1 + 1e-9; lx += step) {
      if (Math.abs(lx) < step / 2) continue;
      var ty = Math.min(Math.max(Y(0) + 5, 3), h - 14);
      ctx.fillText('\u200e' + fmt(lx), X(lx), ty);
    }
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (var ly = -Math.floor(view.y / ystep) * ystep; ly <= view.y + 1e-9; ly += ystep) {
      if (Math.abs(ly) < ystep / 2) continue;
      var tx = Math.min(Math.max(X(0) - 6, 24), w - 4);
      ctx.fillText('\u200e' + fmt(ly), tx, Y(ly));
    }

    if (!fn) return;
    ctx.strokeStyle = C.hi;
    ctx.lineWidth = 2.4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    var started = false, prevPy = null;
    for (var i = 0; i <= w; i++) {
      var xv = view.x0 + (view.x1 - view.x0) * i / w;
      var yv;
      try { yv = fn(xv); } catch (e) { yv = NaN; }
      var py = Y(yv);
      var bad = !isFinite(yv) || Math.abs(yv) > 1e7 || Math.abs(py) > h * 6;
      if (!bad && prevPy !== null && Math.abs(py - prevPy) > h * 3) bad = true;
      if (bad) { started = false; prevPy = null; continue; }
      if (!started) { ctx.moveTo(i, py); started = true; } else ctx.lineTo(i, py);
      prevPy = py;
    }
    ctx.stroke();
  }

  /* the expression shrinks to fit its card rather than running off the edge:
     KaTeX is sized in em, so the font size is the handle */
  function fitTex(box, base) {
    if (!box) return;
    box.style.fontSize = base + 'px';
    var inner = box.firstElementChild || box;
    var room = box.clientWidth;
    if (!room) return;
    box.classList.remove('scrollx');
    var wide = Math.max(inner.scrollWidth, inner.getBoundingClientRect().width);
    if (wide > room + 1) {
      var s = Math.max(12, Math.floor(base * room / wide * 0.98));
      box.style.fontSize = s + 'px';
      /* past the smallest size worth reading, the box scrolls inside itself rather
         than cutting the end of the expression off. Nothing leaves the card. */
      if (wide * (s / base) > room + 1) box.classList.add('scrollx');
    }
  }
  /* a note is prose with bits of maths in it: anything between two dollars is typeset,
     so a message never shows |x| or x = 0 as raw text */
  function rich(box, str) {
    if (!box) return;
    box.innerHTML = '';
    var parts = String(str).split('$');
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      if (i % 2 === 1) {
        var sp = document.createElement('span');
        try { katex.render(parts[i], sp, { throwOnError: false, strict: false }); }
        catch (e) { sp.textContent = parts[i]; }
        box.appendChild(sp);
      } else {
        box.appendChild(document.createTextNode(parts[i]));
      }
    }
  }
  function tex(box, s, base) {
    if (!box) return;
    try {
      katex.render(s, box, { throwOnError: false, displayMode: false, strict: false, trust: false });
    } catch (e) {
      box.textContent = s;
    }
    fitTex(box, base || 18);
  }

  /* -------------------------------------------------------------- the derivatives */
  var MARKS = ['f\u2032', 'f\u2033', 'f\u2034', 'f\u207D\u2074\u207E', 'f\u207D\u2075\u207E', 'f\u207D\u2076\u207E'];
  var MAXN = 6;

  function isZero(s) {
    if (s == null) return false;
    return String(s).replace(/\s+/g, '') === '0';
  }
  /* nerdamer's diff, when it can read the expression at all. It brings its own LaTeX,
     which keeps every fraction proper (no fraction inside a fraction) and every
     coefficient exact, so its TeX is what the cards print. */
  function nerd(s, n) {
    if (!window.nerdamer) return null;
    try {
      var r = nerdamer('diff(' + s + ',x,' + n + ')');
      var str = r.toString();
      if (!str || /^diff\(/.test(str)) return null;
      var tex = null;
      try { tex = r.toTeX(); } catch (e) { tex = null; }
      return { s: str, tex: tex };
    } catch (e) { return null; }
  }
  /* nerdamer writes the natural log as \mathrm{log} and the trig functions upright
     inside \mathrm, and leaves x^{1/2} where a student writes a root */
  function cleanTex(t) {
    if (!t) return t;
    return t
      .replace(/\\mathrm\{log\}/g, '\\ln')
      .replace(/\\mathrm\{(sin|cos|tan|sec|csc|cot)\}/g, '\\$1')
      .replace(/\\mathrm\{(arcsin|arccos|arctan)\}/g, '\\$1')
      .replace(/x\^\{\\frac\{1\}\{2\}\}/g, '\\sqrt{x}');
  }

  function card(i, order, texStr, zero, zeroNote) {
    var el = document.createElement('div');
    el.className = 'dcard' + (zero ? ' zero' : '');
    var top = document.createElement('div');
    top.className = 'dtop';
    var tag = document.createElement('span');
    tag.className = 'dtag';
    tag.textContent = zero ? t('zero') : t(order);
    var nm = document.createElement('span');
    nm.className = 'dname';
    nm.textContent = MARKS[i] + ' =';
    top.appendChild(tag); top.appendChild(nm);
    var ex = document.createElement('div');
    ex.className = 'dexpr';
    el.appendChild(top);
    el.appendChild(ex);
    if (zero) {
      var n = document.createElement('p');
      n.className = 'dnote';
      rich(n, zeroNote || t('zeroNote'));
      el.appendChild(n);
    }
    return { el: el, ex: ex };
  }

  function renderDerivatives(node, raw) {
    derivsEl.innerHTML = '';
    if (moreEl) { moreEl.innerHTML = ''; moreEl.hidden = true; }
    var nx = cleanN(raw), cur = node, stopped = false;
    /* |x| is differentiable everywhere except at 0, and the algebra simplifies
       d/dx(x/|x|) to 0, which would be read as "all further derivatives are zero".
       The cards stay, but the last one says where the answer stops being true. */
    var absIn = /abs\(/i.test(nx);
    var t0 = Date.now();
    var cap = absIn ? 1 : MAXN;
    for (var n = 1; n <= cap; n++) {
      /* nerdamer takes the nth derivative of the original expression directly and it
         stays fast however tangled the quotient gets (math.js's own chain needed 25
         seconds by the sixth order of (2x+1)/(x²+1)). It is asked first; math.js is the
         fallback for an expression nerdamer cannot read. */
      var sN = nerd(nx, n);
      var zero = false, texStr = null;
      if (sN) {
        zero = isZero(sN.s);
        /* with |x| in the expression nerdamer answers an expression that is zero for
           every x it is defined at without collapsing it, so the algebra gets the last
           word there; everywhere else its own answer is taken as it comes */
        if (!zero && absIn) {
          try { if (isZero(math.simplify(math.parse(sN.s)).toString())) zero = true; } catch (e) {}
        }
        texStr = zero ? '0' : cleanTex(sN.tex);
      } else {
        var d = null;
        try { d = math.derivative(cur, 'x'); } catch (e) {
          if (moreEl) { rich(moreEl, t('unsupported')); moreEl.hidden = false; }
          return;
        }
        cur = d;
        try { if (isZero(math.simplify(d).toString())) zero = true; } catch (e) {}
        if (zero) texStr = '0';
        else {
          try { texStr = math.simplify(d).toTex({ parenthesis: 'auto' }); }
          catch (e) { texStr = d.toTex({ parenthesis: 'auto' }); }
        }
      }
      if (!texStr) {
        if (moreEl) { rich(moreEl, t('unsupported')); moreEl.hidden = false; }
        return;
      }
      var c = card(n - 1, 'd' + n, texStr, zero, absIn ? t('absZero') : null);
      derivsEl.appendChild(c.el);
      tex(c.ex, texStr, 18);
      if (zero) { stopped = true; break; }
      /* a function whose orders grow without bound must not hold the page: past this
         budget the cards stop and say so */
      if (Date.now() - t0 > 1600) break;
    }
    if (absIn && moreEl) { rich(moreEl, t('absOnly')); moreEl.hidden = false; return; }
    if (!stopped && moreEl) { rich(moreEl, t('more')); moreEl.hidden = false; }
  }

  /* ------------------------------------------------------------------ the run */
  var timer = null;
  function preview(node) {
    if (!fxprev) return;
    if (!node) { fxprev.innerHTML = ''; fxprev.classList.add('off'); return; }
    fxprev.classList.remove('off');
    var t = null;
    try { t = node.toTex({ parenthesis: 'keep' }); } catch (e) { t = null; }
    if (!t) { fxprev.innerHTML = ''; fxprev.classList.add('off'); return; }
    tex(fxprev, 'f(x) = ' + t, 22);
  }
  function run() {
    var raw = inp.value.trim();
    if (!raw) {
      preview(null);
      if (fxtex) fxtex.innerHTML = '';
      if (errEl) errEl.textContent = '';
      derivsEl.innerHTML = '';
      if (moreEl) { rich(moreEl, t('empty')); moreEl.hidden = false; }
      lastFn = null;
      draw(null);
      return;
    }
    var node;
    try {
      node = math.parse(clean(raw));
    } catch (e) {
      if (errEl) errEl.textContent = t('bad');
      preview(null);
      derivsEl.innerHTML = '';
      if (moreEl) moreEl.hidden = true;
      lastFn = null;
      draw(null);
      return;
    }
    /* math.js reads sin() as a function with no arguments and then differentiates it as
       if it were a constant, which prints nonsense; and a stray letter (y^2) becomes an
       unknown symbol that evaluates to nothing. Both are caught here, before the cards. */
    var gap = null;
    try {
      node.traverse(function (n, path, parent) {
        if (gap) return;
        if (n.isFunctionNode && (!n.args || !n.args.length)) gap = n.fn.name + '()';
        else if (n.isSymbolNode && !(parent && parent.isFunctionNode && parent.fn === n)) {
          var nm = n.name;
          if (nm !== 'x' && nm !== 'e' && nm !== 'pi' && nm !== 'i' && nm !== 'tau' && nm !== 'phi' && nm !== 'Infinity') gap = nm;
        }
      });
    } catch (e) {}
    if (gap) {
      if (errEl) errEl.textContent = t('needArg');
      preview(null);
      derivsEl.innerHTML = '';
      if (moreEl) moreEl.hidden = true;
      lastFn = null;
      draw(null);
      return;
    }
    if (errEl) errEl.textContent = '';
    var compiled;
    try { compiled = node.compile(); } catch (e) { compiled = null; }
    var fn = function (x) {
      if (!compiled) return NaN;
      try { var v = compiled.evaluate({ x: x }); return typeof v === 'number' ? v : NaN; }
      catch (e) { return NaN; }
    };
    var drawn = 0;
    for (var q = 0; q <= 60; q++) {
      var yy = fn(view.x0 + (view.x1 - view.x0) * q / 60);
      if (isFinite(yy) && Math.abs(yy) < 1e6) drawn++;
    }
    if (!drawn) {
      if (errEl) errEl.textContent = t('nodraw');
      preview(node);
      derivsEl.innerHTML = '';
      if (moreEl) moreEl.hidden = true;
      lastFn = null;
      draw(null);
      return;
    }
    preview(node);
    view.y = fitY(fn);
    lastFn = fn;
    draw(fn);
    tex(fxtex, node.toTex({ parenthesis: 'keep' }), 17);
    renderDerivatives(node, raw);
  }
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(run, 90);
  }

  /* ------------------------------------------------------------------ language */
  function paint() {
    document.title = t('title');
    /* the attribute is namespaced on purpose: track.js puts data-t on the track gate's
       buttons, and a bare [data-t] sweep here would write "lg" over its label */
    var nodes = document.querySelectorAll('[data-m101tx]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute('data-m101tx'));
    if (inp) {
      inp.setAttribute('aria-label', t('fxAria'));
      inp.setAttribute('placeholder', t('ph'));
    }
    if (kbtn) {
      kbtn.setAttribute('aria-label', t('kbtn'));
      kbtn.title = t('kbtn');
    }
    if (kbd) {
      var labs = kbd.querySelectorAll('.klab');
      for (var j = 0; j < labs.length; j++) labs[j].textContent = t(labs[j].getAttribute('data-lab'));
      var wd = kbd.querySelectorAll('[data-tkey]');
      for (var w = 0; w < wd.length; w++) wd[w].textContent = t(wd[w].getAttribute('data-tkey'));
    }
    run();
  }

  /* ---------------------------------------------------------------------- boot */
  var lastFn = null;
  function boot() {
    inp = $('fx');
    kpal = $('kpal');
    kbtn = $('kbtn');
    fxprev = $('fxprev');
    kbd = kpal;
    canvas = $('cv');
    fxtex = $('fxtex');
    errEl = $('err');
    derivsEl = $('derivs');
    moreEl = $('more');
    if (!inp || !kbd || !canvas || !fxtex || !derivsEl) return;
    ctx = canvas.getContext('2d');

    buildKeyboard();
    kbtn.addEventListener('click', function () {
      if (kpal.hidden) openPal(); else closePal(true);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && kpal && !kpal.hidden) closePal(true);
    });
    inp.addEventListener('input', schedule);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); run(); } });

    /* a function can be handed over in the address, so a link can open on the one
       the class is working on: tools.html?f=x^3-3x */
    var fromUrl = '';
    try {
      var m = /(?:^|[?&#])f=([^&]*)/.exec(location.search + location.hash);
      if (m) fromUrl = decodeURIComponent(m[1].replace(/\+/g, ' '));
    } catch (e) {}
    inp.value = fromUrl || 'x^3 - 3x';

    paint();

    /* the theme pill and the rail both change the page under the canvas */
    if (window.MutationObserver) {
      new MutationObserver(function () { if (lastFn) draw(lastFn); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }
    if (window.ResizeObserver) {
      new ResizeObserver(function () { if (lastFn) draw(lastFn); }).observe(canvas);
    }
    window.addEventListener('resize', function () { if (lastFn) draw(lastFn); });
    document.addEventListener('m101:lang', paint);

    /* the two libraries are deferred: if one is still landing, wait for it */
    if (!window.math || !window.katex) {
      var tries = 0;
      var wait = setInterval(function () {
        tries++;
        if ((window.math && window.katex) || tries > 60) { clearInterval(wait); paint(); }
      }, 50);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
