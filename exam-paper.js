/* Eto.Edu . Mathematics - the final paper. One copy of the paper and one copy of
   its logic, mounted into whichever page asks for it: exam.html and expected.html
   are both thin shells around this file, so the two URLs can never disagree. */
(function () {
  var MARKUP = `<header class="paper">
    <div>
      <div class="kicker"><b>Eto.Edu</b> · Mathematics</div>
      <h1>Math 1 — Final examination<em>Seventeen multiple choice and three written questions. Answer all of them. Show every step.</em></h1>
    </div>
    <div class="timer idle" id="timer"><span aria-hidden="true">⏱</span><span id="tleft">not started</span></div>
  </header>

  <section class="card">
    <ul class="rules">
      <li><b>01</b><span>Twenty questions in two parts: seventeen multiple choice, then three written. The paper is one page: scroll, answer, submit at the end.</span></li>
      <li><b>02</b><span>90 minutes. The clock starts now and submits the paper for you when it reaches zero.</span></li>
      <li><b>03</b><span>The multiple choice is marked the moment you press Check. A table cell, a sign, or a plotted point is a full answer where it is asked for.</span></li>
      <li><b>04</b><span>No marks are deducted for a wrong attempt that is crossed out, so write the working.</span></li>
    </ul>
  </section>

  <!-- ======================================================== PART ONE -->
  <section class="card" id="part1">
    <div class="phead">
      <span class="pnum">Part one</span>
      <h2 class="ptitle">Multiple choice</h2>
      <span class="pmeta">17 questions · 1 mark each</span>
    </div>
    <p class="pnote">One answer for each question. The paper marks all seventeen when you press Check at the end of this part; nothing is revealed before that.</p>
    <ol class="mcqs" id="mcqs"></ol>
    <div class="checkbar">
      <button class="btn" id="checkmcq" type="button">Check answers</button>
      <button class="btn ghost" id="retrymcq" type="button" hidden>Clear and try again</button>
      <span class="mscore" id="mscore" role="status"></span>
    </div>
  </section>

  <!-- ======================================================== PART TWO -->
  <section class="card" id="part2">
    <div class="phead">
      <span class="pnum">Part two</span>
      <h2 class="ptitle">Written answers</h2>
      <span class="pmeta">3 questions · 40 marks</span>
    </div>
    <p class="pnote">Write the working for every part. This page cannot read handwriting: photograph it and send it to the bot, or type the final answers where a box is given.</p>
  </section>

  <!-- ========================================================= Q18 -->
  <section class="card essay" id="q18">
    <div class="qhead">
      <span class="qnum">Question 18</span>
      <span class="qtitle">Curve analysis and sketch</span>
      <span class="marks">20 marks</span>
    </div>
    <p class="stem">Consider the function $f(x)=3x^{5}-20x^{3}$.</p>

    <div class="part">
      <h3>8. Summarize all results in the following table. <span>(7 marks)</span></h3>
      <table class="res">
        <tbody>
          <tr><td class="k">Increasing in the intervals</td><td class="vc"><button class="pick" type="button" id="r-inc" aria-label="Increasing intervals"></button></td></tr>
          <tr><td class="k">Decreasing in the intervals</td><td class="vc"><button class="pick" type="button" id="r-dec" aria-label="Decreasing intervals"></button></td></tr>
          <tr><td class="k">Local Max. points and Max. values</td><td class="vc"><button class="pick" type="button" id="r-max" aria-label="Local maximum"></button></td></tr>
          <tr><td class="k">Local Min. points and Min. values</td><td class="vc"><button class="pick" type="button" id="r-min" aria-label="Local minimum"></button></td></tr>
          <tr><td class="k">Inflection points at</td><td class="vc"><button class="pick" type="button" id="r-inf" aria-label="Inflection points"></button></td></tr>
          <tr><td class="k">Concave up in the intervals</td><td class="vc"><button class="pick" type="button" id="r-up" aria-label="Concave up intervals"></button></td></tr>
          <tr><td class="k">Concave down in the intervals</td><td class="vc"><button class="pick" type="button" id="r-down" aria-label="Concave down intervals"></button></td></tr>
        </tbody>
      </table>
    </div>

    <div class="part">
      <h3>Sign charts. <span>Mark each interval once: + , − , or 0 on the boundary.</span> (4 marks)</h3>
      <div class="charts">
        <div class="chart">
          <h4>f ′(x)</h4>
          <div class="intervals"><span>$x&lt;-2$</span><span>$-2&lt;x&lt;2$</span><span>$x>2$</span><span>$x=0$</span></div>
          <div class="cells" id="sp">
            <button class="cell" type="button" data-v="" aria-label="Sign of f prime for x less than minus 2"></button>
            <button class="cell" type="button" data-v="" aria-label="Sign of f prime between minus 2 and 2"></button>
            <button class="cell" type="button" data-v="" aria-label="Sign of f prime for x greater than 2"></button>
            <button class="cell" type="button" data-v="" aria-label="Sign of f prime at x equals 0"></button>
          </div>
        </div>
        <div class="chart">
          <h4>f ″(x)</h4>
          <div class="intervals"><span>$x&lt;-1.414$</span><span>$-1.414&lt;x&lt;0$</span><span>$0&lt;x&lt;1.414$</span><span>$x>1.414$</span></div>
          <div class="cells" id="sd">
            <button class="cell" type="button" data-v="" aria-label="Sign of f double prime, first interval"></button>
            <button class="cell" type="button" data-v="" aria-label="Sign of f double prime, second interval"></button>
            <button class="cell" type="button" data-v="" aria-label="Sign of f double prime, third interval"></button>
            <button class="cell" type="button" data-v="" aria-label="Sign of f double prime, fourth interval"></button>
          </div>
        </div>
      </div>
    </div>

    <div class="part">
      <h3>9. Sketch the graph. <span>Drag the five marked points onto the grid; the curve follows them.</span> (9 marks)</h3>
      <div class="sketch" id="sketch">
        <svg id="grid" viewBox="0 0 560 360" role="application" aria-label="Sketch grid with five draggable points"></svg>
      </div>
      <div class="readout" id="readout"></div>
      <p class="hint" id="skhint">Points snap to a half unit on x and four units on y. The coordinates shown are what the marker reads.</p>
    </div>
  </section>

  <!-- ============================================================ Q2 / Q3 -->
  <!-- ============================================================ Q2 -->
  <section class="card essay" id="q19">
    <div class="qhead">
      <span class="qnum">Question 19</span>
      <span class="qtitle">Limits</span>
      <span class="marks">10 marks</span>
    </div>
    <p class="stem">Evaluate the following limits, showing all steps.</p>

    <div class="part">
      <h3>(a) <span>(5 marks)</span></h3>
      <p class="expr">$\\displaystyle\\lim_{x\\to 0}\\frac{\\sqrt{3+x}-\\sqrt{3}}{x}$</p>
      <textarea class="work" id="w2a" rows="4" aria-label="Working for part a"></textarea>
      <div class="ansrow"><label for="a2a">Answer</label><input id="a2a" type="text" placeholder="the value of the limit" aria-label="Answer for part a"></div>
      <details class="marking"><summary>Marking panel</summary>
        <p class="key"><b>Key</b>0/0, so multiply by the conjugate √(3 + <i>x</i>) + √3. The numerator becomes <i>x</i>, the denominator <i>x</i>(√(3 + <i>x</i>) + √3), so the limit is 1 / (2√3) = √3 / 6.</p>
        <div class="mk"><label>Marks <input id="m2a" type="number" min="0" max="5" step="1"></label><span>/ 5</span></div>
      </details>
    </div>

    <div class="part">
      <h3>(b) <span>(5 marks)</span></h3>
      <p class="expr">$\\displaystyle\\lim_{x\\to 2}\\frac{\\sqrt{x+2}-2}{x-2}$</p>
      <textarea class="work" id="w2b" rows="4" aria-label="Working for part b"></textarea>
      <div class="ansrow"><label for="a2b">Answer</label><input id="a2b" type="text" placeholder="the value of the limit" aria-label="Answer for part b"></div>
      <details class="marking"><summary>Marking panel</summary>
        <p class="key"><b>Key</b>0/0, so multiply by √(<i>x</i> + 2) + 2. The numerator becomes <i>x</i> − 2, which cancels, leaving 1 / (√(<i>x</i> + 2) + 2) → 1/4.</p>
        <div class="mk"><label>Marks <input id="m2b" type="number" min="0" max="5" step="1"></label><span>/ 5</span></div>
      </details>
    </div>
  </section>

  <!-- ============================================================ Q3 -->
  <section class="card essay" id="q20">
    <div class="qhead">
      <span class="qnum">Question 20</span>
      <span class="qtitle">Inverse trigonometric and hyperbolic derivatives</span>
      <span class="marks">10 marks</span>
    </div>

    <div class="part">
      <h3>(a) Prove that $\\dfrac{d}{dx}\\left(\\sin^{-1}x\\right)=\\dfrac{1}{\\sqrt{1-x^{2}}}$, and hence find $\\dfrac{d}{dx}\\left(\\tan^{-1}x\\right)$. <span>(6 marks)</span></h3>
      <textarea class="work" id="w3a" rows="7" aria-label="Proof and the derivative of tan inverse"></textarea>
      <div class="ansrow"><label class="math" for="a3a">$\\dfrac{d}{dx}\\left(\\sin^{-1}x\\right)$</label><input id="a3a" type="text" placeholder="the derivative" aria-label="Derivative of sin inverse"></div>
      <div class="ansrow"><label class="math" for="a3b">$\\dfrac{d}{dx}\\left(\\tan^{-1}x\\right)$</label><input id="a3b" type="text" placeholder="the derivative" aria-label="Derivative of tan inverse"></div>
      <details class="marking"><summary>Marking panel</summary>
        <p class="key"><b>Key</b>Let <i>y</i> = sin⁻¹<i>x</i>, so sin <i>y</i> = <i>x</i> with −π/2 ≤ <i>y</i> ≤ π/2. Differentiating implicitly gives cos <i>y</i> · <i>y</i>′ = 1. On that interval cos <i>y</i> ≥ 0, so cos <i>y</i> = √(1 − <i>x</i>²) and <i>y</i>′ = 1/√(1 − <i>x</i>²) for −1 &lt; <i>x</i> &lt; 1. For tan⁻¹, tan <i>y</i> = <i>x</i> gives sec²<i>y</i> · <i>y</i>′ = 1, so <i>y</i>′ = 1/(1 + <i>x</i>²).</p>
        <div class="mk"><label>Marks <input id="m3a" type="number" min="0" max="6" step="1"></label><span>/ 6</span></div>
      </details>
    </div>

    <div class="part">
      <h3>(b) Find the derivative of: $y=\\ln(\\cosh x)$, $y=x\\tanh x$, $y=\\sinh 5x$. <span>(4 marks)</span></h3>
      <div class="ansrow"><label class="math" for="a3c">$y=\\ln(\\cosh x)$</label><input id="a3c" type="text" placeholder="y′ =" aria-label="Derivative of ln cosh x"></div>
      <div class="ansrow"><label class="math" for="a3d">$y=x\\tanh x$</label><input id="a3d" type="text" placeholder="y′ =" aria-label="Derivative of x tanh x"></div>
      <div class="ansrow"><label class="math" for="a3e">$y=\\sinh 5x$</label><input id="a3e" type="text" placeholder="y′ =" aria-label="Derivative of sinh 5x"></div>
      <textarea class="work" id="w3b" rows="3" aria-label="Working for part b"></textarea>
      <details class="marking"><summary>Marking panel</summary>
        <p class="key"><b>Key</b><i>y</i>′ = tanh <i>x</i>; <i>y</i>′ = tanh <i>x</i> + <i>x</i> sech²<i>x</i>; <i>y</i>′ = 5 cosh 5<i>x</i>.</p>
        <div class="mk"><label>Marks <input id="m3b" type="number" min="0" max="4" step="1"></label><span>/ 4</span></div>
      </details>
    </div>
  </section>


  <section class="card sendcard" id="sendwork">
    <div class="qhead">
      <span class="qnum" id="sqnum">Send your solution</span>
      <span class="qtitle" id="sqtitle">Photograph your working</span>
    </div>
    <p class="snote" id="snote">This page cannot read handwriting. Write your working on paper, clearly, in dark ink,
      photograph each question, and send the photos to the bot on Telegram. It reads them and tells you what is right
      and what is wrong.</p>
    <a class="tbtn" id="tbtn" href="https://t.me/instinct_telegram_bot?start=mat101_final" target="_blank" rel="noopener">
      <span aria-hidden="true">➤</span><span id="tbtnl">Send your solution on Telegram</span></a>
    <p class="slinks"><span id="swhich">Or one question at a time:</span>
      <a id="lq1" href="https://t.me/instinct_telegram_bot?start=mat101_final_q1">Q18</a><a
         id="lq2" href="https://t.me/instinct_telegram_bot?start=mat101_final_q2">Q19</a><a
         id="lq3" href="https://t.me/instinct_telegram_bot?start=mat101_final_q3">Q20</a></p>
  </section>

  <div class="submit">
    <button class="btn" id="submit" type="button">Submit the paper</button>
    <span class="note" id="status">Nothing submitted yet.</span>
  </div>

  <section class="card done" id="done">
    <div class="qhead"><span class="qnum">Submitted</span><span class="qtitle">Your paper is in</span></div>
    <p class="stem" id="doneMsg"></p>
    <div id="doneList"></div>
  </section>`;

  /* the paper's own copy: the rules, the instructions, the buttons. The question
     stems and the answer keys stay English in both tracks, the way the professor
     sets them. */
  var AR = [
    ['.rules li:nth-child(1) span', 'عشرين سؤال في جزئين: سبعتاشر اختياري، وبعدهم تلاتة مقالي. الورقة صفحة واحدة: انزل، جاوب، وسلّم في الآخر.'],
    ['.rules li:nth-child(2) span', '٩٠ دقيقة. الساعة تبدأ مع أول تفاعل مع الورقة، ولو خلص الوقت الورقة تتسلّم لوحدها.'],
    ['.rules li:nth-child(3) span', 'الاختياري بيتصحح أول ما تدوس "صحح". وخانة في الجدول، أو إشارة، أو نقطة مرسومة هي إجابة كاملة في مكانها.'],
    ['.rules li:nth-child(4) span', 'مفيش خصم على محاولة غلط مشطوبة، فاكتب الخطوات.'],
    ['h1 em', 'سبعتاشر سؤال اختياري وتلاتة مقالي. جاوب على كلهم. اكتب كل خطوة.'],
    ['#part1 .pnum', 'الجزء الأول'],
    ['#part1 .ptitle', 'الاختياري'],
    ['#part1 .pmeta', '١٧ سؤال · درجة لكل سؤال'],
    ['#part1 .pnote', 'اختيار واحد لكل سؤال. الورقة بتصحح السبعتاشر كلهم لما تدوس "صحح" في آخر الجزء ده، ومفيش أي إجابة بتظهر قبل كده.'],
    ['#checkmcq', 'صحح الإجابات'],
    ['#retrymcq', 'امسح وحاول تاني'],
    ['#part2 .pnum', 'الجزء التاني'],
    ['#part2 .ptitle', 'الإجابات المكتوبة'],
    ['#part2 .pmeta', '٣ أسئلة · ٤٠ درجة'],
    ['#part2 .pnote', 'اكتب الخطوات في كل جزء. الصفحة مش بتقرا الخط: صوّرها وابعتها للبوت، أو اكتب الإجابة النهائية في الخانة.'],
    ['#q18 .qtitle', 'تحليل المنحنى ورسمه'],
    ['#q19 .qtitle', 'النهايات'],
    ['#q20 .qtitle', 'مشتقات الدوال المثلثية العكسية والزائدية'],
    ['#q18 .qnum', 'السؤال ١٨'],
    ['#q19 .qnum', 'السؤال ١٩'],
    ['#q20 .qnum', 'السؤال ٢٠'],
    ['#q19 .stem', 'احسب النهايات الآتية، واكتب كل الخطوات.'],
    ['#sqnum', 'ابعت حلك'],
    ['#sqtitle', 'صوّر خطواتك'],
    ['#snote', 'الصفحة دي مش بتقرا الخط. اكتب خطواتك على ورق بخط واضح وبقلم غامق، صوّر كل سؤال، وابعت الصور للبوت على تليجرام، وهو بيقراها ويقولك إيه الصح وإيه الغلط.'],
    ['#tbtnl', 'ابعت حلك على تليجرام'],
    ['#swhich', 'أو سؤال واحد في المرة:'],
    ['#lq1', 'الأول'], ['#lq2', 'التاني'], ['#lq3', 'التالت'],
    ['#skhint', 'النقط بتتثبّت على نص وحدة في x وأربع وحدات في y. الإحداثيات اللي ظاهرة هي اللي المصحح بيقراها.'],
    ['#submit', 'سلّم الورقة'],
    ['#status', 'لسه ما تسلّمش حاجة.'],
    ['#done .qnum', 'تم التسليم'],
    ['#done .qtitle', 'ورقتك وصلت']
  ];
  var AR_PLACEHOLDER = [
    ['#a2a', 'قيمة النهاية'], ['#a2b', 'قيمة النهاية'],
    ['#a3a', 'المشتقة'], ['#a3b', 'المشتقة'], ['#a3c', 'y′ ='], ['#a3d', 'y′ ='], ['#a3e', 'y′ =']
  ];

  var AR_ALL = [
    ['.marks', ['\u0662\u0660 \u062f\u0631\u062c\u0629', '\u0661\u0660 \u062f\u0631\u062c\u0629', '\u0661\u0660 \u062f\u0631\u062c\u0629']],
    ['.ansrow label:not(.math)', '\u0627\u0644\u0625\u062c\u0627\u0628\u0629'],
    ['details.marking summary', '\u0644\u0648\u062d\u0629 \u0627\u0644\u062a\u0635\u062d\u064a\u062d'],
    ['.marking .key b', '\u0627\u0644\u0625\u062c\u0627\u0628\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062c\u064a\u0629'],
    ['.marking .mk label', function (i, el) {
      var t = el.firstChild;
      if (t && t.nodeType === 3) t.nodeValue = '\u0627\u0644\u062f\u0631\u062c\u0629 ';
      return null;
    }]
  ];
  function lang() {
    try { var t = localStorage.getItem('m101:lang'); if (t) return t === 'ar' ? 'ar' : 'lg'; } catch (e) {}
    try { return localStorage.getItem('mat101.track') === 'ar' ? 'ar' : 'lg'; } catch (e) {}
    return 'lg';
  }
  function T(en, ar) { return document.documentElement.lang === 'ar' ? ar : en; }
  function translate() {
    var L = lang();
    document.documentElement.lang = L === 'ar' ? 'ar' : 'en';
    document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
    if (L !== 'ar') return;
    AR.forEach(function (pair) {
      var el = document.querySelector(pair[0]);
      if (el) el.textContent = pair[1];
    });
    AR_PLACEHOLDER.forEach(function (pair) {
      var el = document.querySelector(pair[0]);
      if (el) el.setAttribute('placeholder', pair[1]);
    });
    var tl = document.getElementById('tleft');
    if (tl && !/^[0-9]/.test(tl.textContent)) tl.textContent = '\u0644\u0633\u0647 \u0645\u0627 \u0628\u062f\u0623\u062a\u0634';
    AR_ALL.forEach(function (pair) {
      var els = document.querySelectorAll(pair[0]);
      for (var i = 0; i < els.length; i++) {
        var v = typeof pair[1] === 'function' ? pair[1](i, els[i])
              : (Object.prototype.toString.call(pair[1]) === '[object Array]' ? pair[1][i] : pair[1]);
        if (v != null) els[i].textContent = v;
      }
    });
  }

  function mount() {
    var host = document.getElementById('exam-paper');
    if (!host) return;
    host.innerHTML = MARKUP;
    translate();
    document.addEventListener('m101:lang', translate);
    boot();
    typeset(host);
  }

  /* ---------------------------------------------------------------- logic */
  function boot() {

  var MINUTES = 90;
  var root = document.documentElement;

  /* ---------------------------------------------------------------- timer */
  var left = MINUTES * 60, tEl = document.getElementById('tleft'), box = document.getElementById('timer');
  function mmss(s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; }
  /* the clock starts on the first interaction with the paper, not on load, so
     opening it to look, or reloading after a glitch, costs no time */
  var tick = null, started = false;
  function startClock() {
    if (started || submitted) return;
    started = true;
    box.classList.remove('idle');
    tEl.textContent = mmss(left);
    tick = setInterval(function () {
      left--;
      if (left <= 0) { left = 0; tEl.textContent = mmss(0); clearInterval(tick); submit(true); return; }
      tEl.textContent = mmss(left);
      if (left <= 300) box.classList.add('warn');
    }, 1000);
  }
  ['pointerdown', 'keydown', 'input'].forEach(function (ev) {
    document.querySelector('.wrap').addEventListener(ev, function (e) {
      if (e.target.closest && e.target.closest('details.marking')) return;  /* marking panels are not the student */
      startClock();
    }, true);
  });

  /* ------------------------------------------------------------ sign cells */
  var SEQ = ['+', '\u2212', '0'];
  [].forEach.call(document.querySelectorAll('.cells'), function (grp) {
    [].forEach.call(grp.querySelectorAll('.cell'), function (c) {
      c.addEventListener('click', function () {
        var i = SEQ.indexOf(c.getAttribute('data-v'));
        var v = SEQ[(i + 1) % SEQ.length];
        c.setAttribute('data-v', v);
        c.textContent = v;
        c.classList.toggle('on', v === '+' || v === '\u2212');
        c.classList.toggle('zero', v === '0');
      });
    });
  });

  /* --------------------------------------------------------------- sketch */
  var SVG = 'http://www.w3.org/2000/svg';
  var g = document.getElementById('grid');
  var W = 560, H = 360, PADL = 40, PADR = 16, PADT = 16, PADB = 34;
  var X0 = -4, X1 = 4, Y0 = -80, Y1 = 80;
  function px(x) { return PADL + (x - X0) / (X1 - X0) * (W - PADL - PADR); }
  function py(y) { return PADT + (Y1 - y) / (Y1 - Y0) * (H - PADT - PADB); }
  function ux(p) { return X0 + (p - PADL) / (W - PADL - PADR) * (X1 - X0); }
  function uy(p) { return Y1 - (p - PADT) / (H - PADT - PADB) * (Y1 - Y0); }
  function mk(n, a) { var e = document.createElementNS(SVG, n); for (var k in a) e.setAttribute(k, a[k]); return e; }

  /* axes and grid */
  var gGrid = mk('g', {});
  for (var gx = X0; gx <= X1; gx += 0.5) {
    gGrid.appendChild(mk('line', { x1: px(gx), y1: PADT, x2: px(gx), y2: H - PADB, stroke: 'var(--line)', 'stroke-width': (Math.abs(gx) < 0.01 ? 1.6 : (gx % 1 === 0 ? 0.9 : 0.45)), opacity: (Math.abs(gx) < 0.01 ? 1 : (gx % 1 === 0 ? .85 : .4)) }));
  }
  for (var gy = Y0; gy <= Y1; gy += 4) {
    gGrid.appendChild(mk('line', { x1: PADL, y1: py(gy), x2: W - PADR, y2: py(gy), stroke: 'var(--line)', 'stroke-width': (Math.abs(gy) < 0.01 ? 1.6 : (gy % 20 === 0 ? 0.9 : 0.45)), opacity: (Math.abs(gy) < 0.01 ? 1 : (gy % 20 === 0 ? .85 : .4)) }));
  }
  [['−4', px(-4), py(0) + 15], ['−2', px(-2), py(0) + 15], ['2', px(2), py(0) + 15], ['4', px(4), py(0) + 15]].forEach(function (t) {
    var e = mk('text', { x: t[1], y: t[2], 'text-anchor': 'middle', 'font-size': 10, fill: 'var(--mute)' }); e.textContent = t[0]; gGrid.appendChild(e);
  });
  [['80', px(0) - 8, py(80) + 4], ['−80', px(0) - 8, py(-80) + 4]].forEach(function (t) {
    var e = mk('text', { x: t[1], y: t[2], 'text-anchor': 'end', 'font-size': 10, fill: 'var(--mute)' }); e.textContent = t[0]; gGrid.appendChild(e);
  });
  var ax = mk('text', { x: W - PADR, y: py(0) - 6, 'text-anchor': 'end', 'font-size': 11, fill: 'var(--mute)' }); ax.textContent = 'x'; gGrid.appendChild(ax);
  var ay = mk('text', { x: px(0) + 8, y: PADT + 10, 'font-size': 11, fill: 'var(--mute)' }); ay.textContent = 'y'; gGrid.appendChild(ay);
  g.appendChild(gGrid);

  var curve = mk('path', { fill: 'none', stroke: 'var(--hi)', 'stroke-width': 2.4, 'stroke-linecap': 'round' });
  g.appendChild(curve);

  var PTS = [
    { id: 'max', label: 'Max', color: '#2446D6', x: -2, y: 64 },
    { id: 'min', label: 'Min', color: '#C2410C', x: 2, y: -64 },
    { id: 'ip1', label: 'IP', color: '#0F766E', x: -1.414, y: 39.6 },
    { id: 'ip2', label: 'IP', color: '#0F766E', x: 0, y: 0 },
    { id: 'ip3', label: 'IP', color: '#0F766E', x: 1.414, y: -39.6 }
  ];
  var start = { max: [-2, 64], min: [2, -64], ip1: [-1.414, 39.6], ip2: [0, 0], ip3: [1.414, -39.6] };
  /* they start where they belong so the page is usable; the marker compares the moved answer */
  PTS.forEach(function (p) { var s = start[p.id]; p.x = s[0]; p.y = s[1]; });

  var layer = mk('g', {});
  g.appendChild(layer);
  var handles = {};
  PTS.forEach(function (p) {
    var grp = mk('g', { style: 'cursor:grab' });
    var hit = mk('circle', { r: 20, fill: 'transparent' });   /* the grab target: an SVG group has no area of its own */
    var halo = mk('circle', { r: 11, fill: p.color, opacity: .12 });
    var dot = mk('circle', { r: 5.5, fill: p.color, stroke: '#fff', 'stroke-width': 1.5 });
    var tx = mk('text', { 'font-size': 10, 'font-weight': 700, fill: p.color, dx: 9, dy: -9 });
    tx.textContent = p.label;
    grp.appendChild(hit); grp.appendChild(halo); grp.appendChild(dot); grp.appendChild(tx);
    grp.setAttribute('tabindex', '0');
    grp.setAttribute('role', 'slider');
    grp.setAttribute('aria-label', p.label + ' point');
    layer.appendChild(grp);
    handles[p.id] = { g: grp, dot: dot, halo: halo, tx: tx };
  });

  function draw() {
    PTS.forEach(function (p) {
      var h = handles[p.id], X = px(p.x), Y = py(p.y);
      h.dot.setAttribute('cx', X); h.dot.setAttribute('cy', Y);
      h.halo.setAttribute('cx', X); h.halo.setAttribute('cy', Y);
      h.tx.setAttribute('x', X); h.tx.setAttribute('y', Y);
      h.g.setAttribute('aria-valuetext', fmt(p.x) + ', ' + fmt(p.y));
    });
    var d = '', pts = PTS.map(function (p) { return [px(p.x), py(p.y)]; });
    /* f runs far below the window on the left and far above it on the right,
       so the curve enters from under the grid and leaves over the top */
    d = 'M ' + (PADL - 6) + ' ' + py(Y0 - 120);
    d += ' C ' + (pts[0][0] - 90) + ' ' + (pts[0][1] - 4) + ', ' + (pts[0][0] - 40) + ' ' + pts[0][1] + ', ' + pts[0][0] + ' ' + pts[0][1];
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], mx = (a[0] + b[0]) / 2;
      d += ' C ' + mx + ' ' + a[1] + ', ' + mx + ' ' + b[1] + ', ' + b[0] + ' ' + b[1];
    }
    var last = pts[pts.length - 1];
    d += ' C ' + (last[0] + 40) + ' ' + last[1] + ', ' + (last[0] + 90) + ' ' + (last[1] + 6) + ', ' + (W - PADR + 6) + ' ' + py(Y1 + 120);
    curve.setAttribute('d', d);
    document.getElementById('readout').innerHTML = PTS.map(function (p) {
      return '<span>' + p.label + ': <b>' + fmt(p.x) + ', ' + fmt(p.y) + '</b></span>';
    }).join('');
  }
  function fmt(v) { return (Math.round(v * 1000) / 1000).toString(); }
  function snapX(v) { return Math.round(v * 2) / 2; }
  function snapY(v) { return Math.round(v / 4) * 4; }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  var drag = null;
  function toUser(evt) {
    var r = g.getBoundingClientRect();
    var sx = (evt.clientX - r.left) / r.width * W;
    var sy = (evt.clientY - r.top) / r.height * H;
    return [clamp(snapX(ux(sx)), X0, X1), clamp(snapY(uy(sy)), Y0, Y1)];
  }
  PTS.forEach(function (p) {
    var h = handles[p.id];
    h.g.addEventListener('pointerdown', function (e) {
      drag = p; h.g.style.cursor = 'grabbing';
      try { h.g.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
    });
    h.g.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 1 : 0.5, dy = e.shiftKey ? 8 : 4, moved = true;
      if (e.key === 'ArrowLeft') p.x = clamp(p.x - step, X0, X1);
      else if (e.key === 'ArrowRight') p.x = clamp(p.x + step, X0, X1);
      else if (e.key === 'ArrowUp') p.y = clamp(p.y + dy, Y0, Y1);
      else if (e.key === 'ArrowDown') p.y = clamp(p.y - dy, Y0, Y1);
      else moved = false;
      if (moved) { e.preventDefault(); draw(); }
    });
  });
  g.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var u = toUser(e);
    drag.x = u[0]; drag.y = u[1];
    draw();
  });
  g.addEventListener('pointerup', function () { if (drag) { handles[drag.id].g.style.cursor = 'grab'; drag = null; } });
  g.addEventListener('pointercancel', function () { drag = null; });
  draw();

  /* --------------------------------------------------------------- submit */
  var submitted = false;
  function collect() {
    var rows = {};
    ['inc', 'dec', 'max', 'min', 'inf', 'up', 'down'].forEach(function (k) {
      var el = document.getElementById('r-' + k);
      rows[k] = el ? (el.getAttribute('data-v') || '').trim() : '';
    });
    function signs(grp) {
      return [].map.call(document.querySelectorAll('#' + grp + ' .cell'), function (c) { return c.getAttribute('data-v') || ''; });
    }
    function val(id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; }
    function marks(ids) {
      var out = {}, total = 0;
      ids.forEach(function (id) { var v = parseInt(val(id), 10); if (!isNaN(v)) { out[id] = v; total += v; } });
      return { given: out, total: total };
    }
    return {
      mcq: { picks: mcqPicks.slice(), right: mcqRight, checked: mcqChecked },
      rows: rows, f1: signs('sp'), f2: signs('sd'),
      points: PTS.map(function (p) { return { id: p.id, x: p.x, y: p.y }; }),
      q2: { a: { work: val('w2a'), ans: val('a2a') }, b: { work: val('w2b'), ans: val('a2b') } },
      q3: { proof: val('w3a'), sin: val('a3a'), tan: val('a3b'),
            work: val('w3b'), c: val('a3c'), d: val('a3d'), e: val('a3e') },
      marks: marks(['m2a', 'm2b', 'm3a', 'm3b'])
    };
  }
  function submit(auto) {
    if (submitted) return;
    submitted = true;
    clearInterval(tick);
    var a = collect();
    document.getElementById('submit').disabled = true;
    document.getElementById('submit').textContent = T('Submitted', '\u062a\u0645 \u0627\u0644\u062a\u0633\u0644\u064a\u0645');
    document.getElementById('status').textContent = auto
      ? T('Time ran out, so the paper submitted itself.',
          '\u062e\u0644\u0635 \u0627\u0644\u0648\u0642\u062a\u060c \u0641\u0627\u0644\u0648\u0631\u0642\u0629 \u0633\u0644\u0651\u0645\u062a \u0646\u0641\u0633\u0647\u0627.')
      : (started ? T('Submitted at ' + mmss(MINUTES * 60 - left) + ' elapsed.',
                     '\u062a\u0645 \u0627\u0644\u062a\u0633\u0644\u064a\u0645 \u0628\u0639\u062f ' + mmss(MINUTES * 60 - left) + '.')
                  : T('Submitted before the clock started.',
                      '\u062a\u0645 \u0627\u0644\u062a\u0633\u0644\u064a\u0645 \u0642\u0628\u0644 \u0645\u0627 \u0627\u0644\u0633\u0627\u0639\u0629 \u062a\u0628\u062f\u0623.'));
    var done = document.getElementById('done');
    done.classList.add('show');
    document.getElementById('doneMsg').textContent = auto
      ? T('The ' + MINUTES + ' minutes ran out. What was on the page when the clock stopped is what was submitted.',
          '\u0627\u0644\u0640' + MINUTES + ' \u062f\u0642\u064a\u0642\u0629 \u062e\u0644\u0635\u0648\u0627. \u0627\u0644\u0644\u064a \u0643\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u0648\u0631\u0642\u0629 \u0648\u0642\u062a \u0645\u0627 \u0627\u0644\u0633\u0627\u0639\u0629 \u0648\u0642\u0641\u062a \u0647\u0648 \u0627\u0644\u0644\u064a \u0627\u062a\u0633\u0644\u0651\u0645.')
      : T('All twenty questions are recorded below: the multiple choice as marked, and the written answers with the marks entered in the marking panels.',
          '\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0639\u0634\u0631\u064a\u0646 \u0645\u062a\u0633\u062c\u0651\u0644\u0629 \u062a\u062d\u062a: \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631\u064a \u0628\u0627\u0644\u062a\u0635\u062d\u064a\u062d\u060c \u0648\u0627\u0644\u0645\u0643\u062a\u0648\u0628 \u0628\u0627\u0644\u062f\u0631\u062c\u0627\u062a \u0627\u0644\u0644\u064a \u062f\u062e\u0644\u062a\u0647\u0627.');
    var list = document.getElementById('doneList');
    list.innerHTML = '';
    var t = document.createElement('table');
    t.className = 'res';
    var body = t.createTBody();
    MCQ.forEach(function (q, qi) {
      var tr = document.createElement('tr');
      var td1 = document.createElement('td'); td1.className = 'k'; td1.textContent = 'MCQ ' + (qi + 1);
      var td2 = document.createElement('td'); td2.setAttribute('dir', 'ltr');
      var p = a.mcq.picks[qi];
      if (p == null) td2.textContent = '—';
      else {
        td2.innerHTML = 'ABCD'.charAt(p) + ' · ' + q.opts[p] +
          (a.mcq.checked ? (p === q.a ? '  ✓' : '  ✗ (' + 'ABCD'.charAt(q.a) + ')') : '');
        typeset(td2);
      }
      tr.appendChild(td1); tr.appendChild(td2); body.appendChild(tr);
    });
    [['Increasing', a.rows.inc], ['Decreasing', a.rows.dec], ['Max', a.rows.max], ['Min', a.rows.min],
     ['Inflection points', a.rows.inf], ['Concave up', a.rows.up], ['Concave down', a.rows.down],
     ['f \u2032 signs', a.f1.join('  ').trim() || '—'], ['f \u2033 signs', a.f2.join('  ').trim() || '—']].forEach(function (r) {
      var tr = document.createElement('tr');
      var td1 = document.createElement('td'); td1.className = 'k'; td1.textContent = r[0];
      var td2 = document.createElement('td'); td2.setAttribute('dir', 'ltr'); td2.textContent = r[1] || '—';
      tr.appendChild(td1); tr.appendChild(td2); body.appendChild(tr);
    });
    a.points.forEach(function (p) {
      var tr = document.createElement('tr');
      var td1 = document.createElement('td'); td1.className = 'k'; td1.textContent = p.id;
      var td2 = document.createElement('td'); td2.setAttribute('dir', 'ltr'); td2.textContent = '(' + fmt(p.x) + ', ' + fmt(p.y) + ')';
      tr.appendChild(td1); tr.appendChild(td2); body.appendChild(tr);
    });
    [['Q2 (a) answer', a.q2.a.ans], ['Q2 (b) answer', a.q2.b.ans],
     ['Q3 (a) sin inverse', a.q3.sin], ['Q3 (a) tan inverse', a.q3.tan],
     ['Q3 (b) ln(cosh x)', a.q3.c], ['Q3 (b) x tanh x', a.q3.d], ['Q3 (b) sinh 5x', a.q3.e]].forEach(function (r) {
      var tr = document.createElement('tr');
      var td1 = document.createElement('td'); td1.className = 'k'; td1.textContent = r[0];
      var td2 = document.createElement('td'); td2.setAttribute('dir', 'ltr'); td2.textContent = r[1] || '\u2014';
      tr.appendChild(td1); tr.appendChild(td2); body.appendChild(tr);
    });
    var mk = document.createElement('p');
    mk.className = 'note';
    var mcqLine = a.mcq.checked
      ? T('Multiple choice: ' + a.mcq.right + ' of ' + MCQ.length + '. ', 'الاختياري: ' + a.mcq.right + ' من ' + MCQ.length + '. ')
      : T('Multiple choice not checked yet. ', 'الاختياري لسه ما اتصححش. ');
    mk.textContent = mcqLine + (Object.keys(a.marks.given).length
      ? T('Written marks entered: ' + a.marks.total + ' of 40.',
          'درجات المكتوب: ' + a.marks.total + ' من ٤٠.')
      : T('No written marks entered yet.', 'لسه ما دخلتش درجات المكتوب.'));
    list.appendChild(t); list.appendChild(mk);
    try { localStorage.setItem('mat101.exam.final.v1', JSON.stringify({ at: Date.now(), auto: !!auto, answers: a })); } catch (e) {}
    done.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  document.getElementById('submit').addEventListener('click', function () { submit(false); });
    pickers();

    /* the multiple choice: choose, check once, see the key, clear and start again */
    renderMCQ();
    var chk = document.getElementById('checkmcq'), rt = document.getElementById('retrymcq');
    if (chk) chk.addEventListener('click', function () {
      mcqChecked = true;
      paintMCQ();
      chk.hidden = true;
      if (rt) rt.hidden = false;
      var sc = document.getElementById('mscore');
      if (sc && sc.scrollIntoView) sc.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    if (rt) rt.addEventListener('click', function () {
      mcqChecked = false;
      mcqPicks = MCQ.map(function () { return null; });
      rt.hidden = true;
      if (chk) chk.hidden = false;
      renderMCQ();
    });
    document.addEventListener('m101:lang', renderMCQ);

  }


  /* ------------------------------------------------------------- pickers
     Where an answer can be picked instead of written, it is a click: each
     table row cycles through its candidate answers the way the sign cells
     cycle through + , \u2212 , 0. Only Q2 and Q3 keep a writing box, because
     those are the parts that have to be worked out on paper. */
  var PICKS = {
    'r-inc':  ['(\u22122, 2)', '(\u2212\u221e, \u22122) \u222a (2, \u221e)', '(\u2212\u221e, \u22122) \u222a (0, 2)', '(\u2212\u221e, \u221e)'],
    'r-dec':  ['(\u22122, 0) \u222a (2, \u221e)', '(\u22122, 2)', '(\u22122, 0) \u222a (0, 2)', '(0, 2)'],
    'r-max':  ['(\u22122, 64)', '(2, \u221264)', '(\u22122, 160)', '(0, 0)'],
    'r-min':  ['(0, 0)', '(\u22122, 64)', '(2, \u221264)', '(2, \u2212160)'],
    'r-inf':  ['x = \u22122, 0, 2', 'x = \u2212\u221a2, \u221a2', 'x = \u2212\u221a2, 0, \u221a2', 'x = 0'],
    'r-up':   ['(\u2212\u221a2, 0) \u222a (\u221a2, \u221e)', '(\u22122, 2)', '(\u2212\u221e, \u2212\u221a2) \u222a (0, \u221a2)', '(0, \u221e)'],
    'r-down': ['(\u2212\u221a2, 0) \u222a (\u221a2, \u221e)', '(\u2212\u221e, \u2212\u221a2) \u222a (0, \u221a2)', '(\u2212\u221e, 0)', '(\u22122, 2)']
  };
  function pickers() {
    Object.keys(PICKS).forEach(function (id) {
      var b = document.getElementById(id);
      if (!b) return;
      var opts = PICKS[id], i = -1;
      function paint() {
        if (i < 0) {
          b.innerHTML = '<span class="ph">' + T('tap to choose', '\u0627\u062e\u062a\u0631') + '</span>';
          b.removeAttribute('data-v');
        } else {
          b.innerHTML = '<span class="pv" dir="ltr">' + opts[i] + '</span>';
          b.setAttribute('data-v', opts[i]);
        }
      }
      b.addEventListener('click', function () {
        i = (i + 1 >= opts.length) ? -1 : i + 1;
        paint();
      });
      paint();
    });
  }

  /* ---------------------------------------------------------------- part one
     Seventeen multiple choice questions, predicted from the professor's own
     papers (exams 8 to 11), the midterm essay section and the curve-analysis
     slide: his stems, his notation, his number choices, and the wrong options
     built the way he builds them. One idea per question, no two the same. The
     key stays out of the page until Check is pressed. */
  var MCQ = [
  {
    "stem": "$\\displaystyle \\lim_{x\\to 3}\\frac{x^{2}-9}{x^{2}-2x-3}=$",
    "opts": [
      "$\\dfrac{3}{2}$",
      "$\\dfrac{2}{3}$",
      "$6$",
      "$1$"
    ],
    "a": 0,
    "why": "Both factor: $\\dfrac{(x-3)(x+3)}{(x-3)(x+1)}=\\dfrac{x+3}{x+1}\\to\\dfrac{6}{4}=\\dfrac{3}{2}$."
  },
  {
    "stem": "$\\displaystyle \\lim_{x\\to 0}\\frac{\\sqrt{x+4}-2}{x}=$",
    "opts": [
      "$0$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$4$"
    ],
    "a": 1,
    "why": "$0/0$, so multiply by the conjugate $\\sqrt{x+4}+2$: the $x$ cancels and the limit is $\\dfrac{1}{\\sqrt{4}+2}=\\dfrac{1}{4}$."
  },
  {
    "stem": "$\\displaystyle \\lim_{x\\to 0}\\frac{\\sin 5x}{3x}=$",
    "opts": [
      "$\\dfrac{3}{5}$",
      "$5$",
      "$\\dfrac{5}{3}$",
      "$1$"
    ],
    "a": 2,
    "why": "Write it as $\\dfrac{5}{3}\\cdot\\dfrac{\\sin 5x}{5x}$, and $\\dfrac{\\sin u}{u}\\to 1$, so the limit is $\\dfrac{5}{3}$."
  },
  {
    "stem": "$\\displaystyle \\lim_{x\\to 0}\\frac{e^{x}-1-x}{x^{2}}=$",
    "opts": [
      "$1$",
      "$\\dfrac{1}{2}$",
      "$0$",
      "$2$"
    ],
    "a": 1,
    "why": "$0/0$, so l’Hôpital twice: $\\dfrac{e^{x}-1}{2x}\\to\\dfrac{e^{x}}{2}\\to\\dfrac{1}{2}$."
  },
  {
    "stem": "$\\displaystyle \\lim_{x\\to 2^{-}}\\frac{|x-2|}{x-2}=$",
    "opts": [
      "$1$",
      "$-1$",
      "$0$",
      "does not exist"
    ],
    "a": 1,
    "why": "Coming from the left $x<2$, so $|x-2|=-(x-2)$ and the quotient is $-1$ throughout."
  },
  {
    "stem": "$f(x)=\\dfrac{x^{2}-4}{x-2}$ for $x\\neq 2$, and $f(2)=k$. The value of $k$ that makes $f$ continuous at $x=2$ is",
    "opts": [
      "$0$",
      "$2$",
      "$4$",
      "no value of $k$ works"
    ],
    "a": 2,
    "why": "$f(2)$ has to equal the limit: $\\dfrac{x^{2}-4}{x-2}=x+2\\to 4$, so $k=4$."
  },
  {
    "stem": "$f(x)=\\dfrac{1}{x}$. Using the definition of the derivative, $f'(2)=$",
    "opts": [
      "$\\dfrac{1}{4}$",
      "$-\\dfrac{1}{4}$",
      "$-\\dfrac{1}{2}$",
      "$-4$"
    ],
    "a": 1,
    "why": "The difference quotient is $-\\dfrac{1}{x(x+h)}$, which tends to $-\\dfrac{1}{x^{2}}$, so at $x=2$ it is $-\\dfrac{1}{4}$."
  },
  {
    "stem": "$y=\\sqrt{x^{2}+1}$,  $y'=$",
    "opts": [
      "$\\dfrac{2x}{\\sqrt{x^{2}+1}}$",
      "$\\dfrac{x}{\\sqrt{x^{2}+1}}$",
      "$\\dfrac{1}{2\\sqrt{x^{2}+1}}$",
      "$\\dfrac{x}{2\\sqrt{x^{2}+1}}$"
    ],
    "a": 1,
    "why": "Chain rule: $\\dfrac{1}{2}\\left(x^{2}+1\\right)^{-1/2}\\cdot 2x=\\dfrac{x}{\\sqrt{x^{2}+1}}$."
  },
  {
    "stem": "$x^{2}+xy+y^{2}=7$,  $y'=$",
    "opts": [
      "$-\\dfrac{2x+y}{x+2y}$",
      "$\\dfrac{2x+y}{x+2y}$",
      "$-\\dfrac{2x+y}{2x+2y}$",
      "$-\\dfrac{x+2y}{2x+y}$"
    ],
    "a": 0,
    "why": "Differentiate implicitly: $2x+y+xy'+2yy'=0$, so $y'=-\\dfrac{2x+y}{x+2y}$."
  },
  {
    "stem": "$y=e^{x}\\ln x$,  $y'=$",
    "opts": [
      "$\\dfrac{e^{x}}{x}$",
      "$e^{x}\\left(\\ln x+\\dfrac{1}{x}\\right)$",
      "$e^{x}\\ln x$",
      "$e^{x}\\left(\\ln x-\\dfrac{1}{x}\\right)$"
    ],
    "a": 1,
    "why": "Product rule: $e^{x}\\ln x+e^{x}\\cdot\\dfrac{1}{x}=e^{x}\\left(\\ln x+\\dfrac{1}{x}\\right)$."
  },
  {
    "stem": "$\\dfrac{d}{dx}\\left(\\cot x\\right)=$",
    "opts": [
      "$\\csc^{2}x$",
      "$-\\sec^{2}x$",
      "$-\\csc^{2}x$",
      "$\\tan^{2}x$"
    ],
    "a": 2,
    "why": "$\\cot$ goes to $-\\csc^{2}x$, the partner of $\\tan$ going to $\\sec^{2}x$."
  },
  {
    "stem": "$y=\\sinh\\left(x^{2}\\right)$,  $y'=$",
    "opts": [
      "$\\cosh\\left(x^{2}\\right)$",
      "$2x\\sinh\\left(x^{2}\\right)$",
      "$2x\\cosh(2x)$",
      "$2x\\cosh\\left(x^{2}\\right)$"
    ],
    "a": 3,
    "why": "$\\sinh'=\\cosh$, and the chain rule brings the $2x$ down: $2x\\cosh\\left(x^{2}\\right)$."
  },
  {
    "stem": "$y=\\sin^{-1}(2x)$,  $y'=$",
    "opts": [
      "$\\dfrac{1}{\\sqrt{1-4x^{2}}}$",
      "$\\dfrac{2}{\\sqrt{1-4x^{2}}}$",
      "$\\dfrac{2}{\\sqrt{1-x^{2}}}$",
      "$\\dfrac{1}{\\sqrt{1-2x^{2}}}$"
    ],
    "a": 1,
    "why": "$\\sin^{-1}u$ goes to $\\dfrac{u'}{\\sqrt{1-u^{2}}}$ with $u=2x$, so $\\dfrac{2}{\\sqrt{1-4x^{2}}}$."
  },
  {
    "stem": "$f(x)=x^{3}-3x$ is decreasing on",
    "opts": [
      "$(-1,\\,1)$",
      "$(-\\infty,\\,-1)\\cup(1,\\,\\infty)$",
      "$(-\\infty,\\,0)$",
      "$(1,\\,\\infty)$"
    ],
    "a": 0,
    "why": "$f'=3x^{2}-3=3(x-1)(x+1)$, which is negative exactly between the roots."
  },
  {
    "stem": "$f(x)=x^{3}-6x^{2}+9x+1$ has a local maximum at",
    "opts": [
      "$(3,\\,1)$",
      "$(0,\\,1)$",
      "$(1,\\,5)$",
      "$(1,\\,3)$"
    ],
    "a": 2,
    "why": "$f'=3(x-1)(x-3)$ and $f''=6x-12<0$ at $x=1$, so the maximum is $(1,\\,5)$."
  },
  {
    "stem": "$f(x)=x^{4}-4x^{3}$ is concave up on",
    "opts": [
      "$(0,\\,2)$",
      "$(-\\infty,\\,0)\\cup(2,\\,\\infty)$",
      "$(2,\\,\\infty)$",
      "$(-\\infty,\\,0)$"
    ],
    "a": 1,
    "why": "$f''=12x^{2}-24x=12x(x-2)$, which is positive outside the roots $0$ and $2$."
  },
  {
    "stem": "The mean value theorem applied to $f(x)=x^{3}$ on $[0,\\,3]$ gives $c=$",
    "opts": [
      "$3$",
      "$\\sqrt{3}$",
      "$\\dfrac{3}{2}$",
      "$9$"
    ],
    "a": 1,
    "why": "$3c^{2}=\\dfrac{f(3)-f(0)}{3-0}=9$, so $c^{2}=3$ and $c=\\sqrt{3}$, which lies in $(0,\\,3)$."
  }
];

  /* --------------------------------------------------------------- typesetting
     The maths on this paper is real maths: KaTeX renders the stems, the options
     and the reasons. Both files are the site's own, under assets/katex. */
  function katexHTML(tex) {
    try { if (window.katex) return window.katex.renderToString(tex, { throwOnError: false, displayMode: false }); }
    catch (e) {}
    return tex;
  }
  function typeset(el) {
    if (!el || !window.renderMathInElement) return;
    try {
      window.renderMathInElement(el, {
        delimiters: [{ left: '$', right: '$', display: false }],
        throwOnError: false,
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'],
        ignoredClasses: ['katex']
      });
    } catch (e) {}
  }

  var mcqPicks = MCQ.map(function () { return null; });
  var mcqChecked = false, mcqRight = 0;

  function renderMCQ() {
    var list = document.getElementById('mcqs');
    if (!list) return;
    var out = '';
    MCQ.forEach(function (q, qi) {
      var n = qi + 1;
      out += '<li class="mcq" id="m' + n + '">' +
        '<div class="mq"><span class="mn">' + n + '</span><span class="mstem">' + q.stem + '</span></div>' +
        '<div class="opts" role="radiogroup" aria-label="' + T('Question ' + n, 'السؤال ' + n) + '">';
      q.opts.forEach(function (o, oi) {
        var sel = mcqPicks[qi] === oi;
        out += '<button class="opt" type="button" role="radio" aria-checked="' + (sel ? 'true' : 'false') +
          '" data-q="' + qi + '" data-i="' + oi + '">' +
          '<span class="ol">' + 'ABCD'.charAt(oi) + '</span>' +
          '<span class="ov" dir="ltr">' + o + '</span>' +
          '<span class="tk" aria-hidden="true"></span></button>';
      });
      out += '</div><p class="mwhy" hidden></p></li>';
    });
    list.innerHTML = out;
    typeset(list);
    [].forEach.call(list.querySelectorAll('.opt'), function (b) {
      b.addEventListener('click', function () {
        if (mcqChecked) return;
        var qi = +b.getAttribute('data-q');
        mcqPicks[qi] = +b.getAttribute('data-i');
        var sibs = list.querySelectorAll('#m' + (qi + 1) + ' .opt');
        [].forEach.call(sibs, function (s) { s.setAttribute('aria-checked', 'false'); });
        b.setAttribute('aria-checked', 'true');
      });
    });
    paintMCQ();
  }

  function paintMCQ() {
    var right = 0, wrong = [];
    MCQ.forEach(function (q, qi) {
      var block = document.getElementById('m' + (qi + 1));
      if (!block) return;
      var opts = block.querySelectorAll('.opt');
      var why = block.querySelector('.mwhy');
      [].forEach.call(opts, function (o) {
        o.classList.remove('ok', 'bad');
        var tk = o.querySelector('.tk');
        if (tk) tk.textContent = '';
      });
      if (!mcqChecked) { if (why) { why.hidden = true; why.innerHTML = ''; } return; }
      var pick = mcqPicks[qi], ok = pick === q.a;
      if (ok) right++; else wrong.push(qi + 1);
      [].forEach.call(opts, function (o) {
        var i = +o.getAttribute('data-i'), tk = o.querySelector('.tk');
        if (i === q.a) { o.classList.add('ok'); if (tk) tk.textContent = '✓'; }
        else if (i === pick) { o.classList.add('bad'); if (tk) tk.textContent = '✗'; }
      });
      if (!why) return;
      why.hidden = false;
      why.className = 'mwhy ' + (ok ? 'right' : 'wrong');
      /* the status is its own cell beside the reason, so the Arabic word and the
         maths never fight over the same line */
      var letter = 'ABCD'.charAt(q.a);
      var st = ok ? T('Correct.', 'صح.')
        : (pick == null
            ? T('Not answered. Correct: ' + letter + '.', 'مش مجاوب. الصح ' + letter + '.')
            : T('Correct: ' + letter + '.', 'الصح ' + letter + '.'));
      why.innerHTML = '<span class="st">' + st + '</span><span class="rt">' + q.why + '</span>';
      typeset(why);
    });
    mcqRight = right;
    var sc = document.getElementById('mscore');
    if (!sc) return;
    if (!mcqChecked) { sc.textContent = ''; return; }
    var t = T(right + ' of ' + MCQ.length + ' correct', right + ' من ' + MCQ.length + ' صح');
    if (wrong.length) t += ' · ' + T('look again at ' + wrong.join(', '), 'بص تاني على ' + wrong.join('، '));
    else t += ' · ' + T('all of them', 'كلهم');
    sc.textContent = t;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
