/* Eto.Edu · Mathematics — tap an English math term, see it in Arabic. No backend. */
(function () {
  'use strict';

  var TERMS = [
    ['removable discontinuity', 'انكسار ينشال — فجوة (hole) في الرسم، الـ limit موجود بس f(a) مش معرّفة'],
    ['jump discontinuity', 'انكسار قفزة — الـ limit من الشمال ≠ الـ limit من اليمين'],
    ['infinite discontinuity', 'انكسار لانهائي — الدالة بتروح ±∞ عند النقطة (asymptote)'],
    ['absolute extrema', 'القيم العظمى والصغرى المطلقة على الفترة كلها'],
    ['absolute minimum', 'أقل قيمة مطلقة للدالة على الفترة'],
    ['absolute maximum', 'أكبر قيمة مطلقة للدالة على الفترة'],
    ['absolute value inequality', 'متباينة القيمة المطلقة — |u| < a معناها −a < u < a'],
    ['absolute value equation', 'معادلة القيمة المطلقة — بتتحل بحالتين، موجب وسالب'],
    ['absolute value', 'القيمة المطلقة — بتحول السالب لموجب، ومعناها المسافة من الصفر'],
    ['non-linear inequality', 'متباينة من درجة أعلى من الأولى — بتتحل بالتحليل وجدول إشارة'],
    ['inequality sign', 'إشارة المتباينة — بتتقلب لو ضربت أو قسمت على سالب'],
    ['inequality', 'متباينة — مقارنة بين مقدارين بأكبر من أو أصغر من'],
    ['quadratic equation', 'معادلة من الدرجة التانية — ax² + bx + c = 0'],
    ['discriminant', 'المميز Δ = b² − 4ac — بيقول عدد الحلول الحقيقية'],
    ['real solutions', 'حلول حقيقية — مش أعداد تخيلية'],
    ['solution set', 'مجموعة الحل — كل قيم x اللي بتحقق الشرط'],
    ['exponent laws', 'قوانين الأسس — جمع الأسس عند الضرب، وطرحها عند القسمة'],
    ['exponent', 'الأس — الرقم اللي فوق، بيقول كام مرة تضرب الأساس في نفسه'],
    ['base', 'الأساس — الرقم اللي بيتضرب في نفسه'],
    ['radical', 'الجذر — √ أو ∛، والكسر في الأس بيتحول لجذر'],
    ['rationalise', 'انطاق المقام — تضرب في المرافق عشان تشيل الجذر من المقام'],
    ['conjugate', 'المرافق — نفس المقدار بإشارة معكوسة في النص'],
    ['factor', 'يحلل — يكتب المقدار حاصل ضرب أقواس'],
    ['identity', 'متطابقة — معادلة صح لأي قيمة'],
    ['algebraic identities', 'المتطابقات الجبرية — زي مربع الفرق ومربع المجموع'],
    ['Pythagorean identity', 'المتطابقة الأساسية — sin²x + cos²x = 1'],
    ['double angle identity', 'متطابقة الزاوية المضاعفة — cos 2a = cos²a − sin²a'],
    ['inverse function', 'الدالة العكسية f⁻¹ — بترجعك من الناتج للمدخل'],
    ['inverse trig', 'الدوال المثلثية العكسية — sin⁻¹ و cos⁻¹ و tan⁻¹'],
    ['inverse', 'العكس — الدالة اللي بتفك عمل الدالة الأصلية'],
    ['domain', 'مجال الدالة — الأرقام اللي ينفع تدخلها في الدالة'],
    ['range', 'مدى الدالة — كل النواتج الممكنة'],
    ['denominator', 'المقام — الجزء اللي تحت في الكسر، وما ينفعش يبقى صفر'],
    ['function', 'دالة — قاعدة بتحول كل مدخل لمخرج واحد'],
    ['composition', 'تركيب الدوال — (f∘g)(x) = f(g(x))'],
    ['even', 'زوجية — f(−x) = f(x)، الرسم متماثل حوالين محور y'],
    ['odd', 'فردية — f(−x) = −f(x)، الرسم متماثل حوالين نقطة الأصل'],
    ['logarithm', 'لوغاريتم — سؤال "الأس كام"'],
    ['exponential', 'دالة أسية — المتغير في الأس'],
    ['limit', 'النهاية — القيمة اللي الدالة بتقرب منها'],
    ['left limit', 'النهاية من الشمال — x جاي من القيم الأصغر'],
    ['right limit', 'النهاية من اليمين — x جاي من القيم الأكبر'],
    ['standard limit', 'نهاية محفوظة — نتيجة جاهزة زي lim sin x / x = 1'],
    ['continuity', 'الاتصال — الدالة متصلة لو f(a) والـ limit موجودين ومتساويين'],
    ['continuous', 'متصلة — من غير فجوة أو قفزة أو خط تقاربي عند النقطة'],
    ['discontinuity', 'انكسار — نقطة الدالة مش متصلة عندها'],
    ['asymptote', 'خط تقاربي — الخط اللي الرسم بيقرب منه وما بيلمسهوش'],
    ['derivative', 'المشتقة — معدل التغير، وميل المماس'],
    ['differentiate', 'اشتق — طلّع المشتقة'],
    ['implicit differentiation', 'الاشتقاق الضمني — تشتق y كأنها دالة في x وتضيف y′'],
    ['logarithmic differentiation', 'الاشتقاق اللوغاريتمي — تاخد ln للطرفين قبل ما تشتق'],
    ['chain rule', 'قاعدة السلسلة — مشتقة الخارج × مشتقة الداخل'],
    ['product rule', 'قاعدة الضرب — (uv)′ = u′v + uv′'],
    ['quotient rule', 'قاعدة القسمة — (u/v)′ = (u′v − uv′)/v²'],
    ['power rule', 'قاعدة القوة — d/dx xⁿ = n·xⁿ⁻¹'],
    ['differentiation rules', 'قواعد الاشتقاق'],
    ['hyperbolic', 'الدوال الزائدية — sinh و cosh و tanh'],
    ['tangent', 'المماس — الخط اللي بيلمس المنحنى في نقطة، ميله المشتقة'],
    ['normal', 'العمودي — الخط العمودي على المماس، ميله −1/m'],
    ['slope', 'الميل'],
    ['critical point', 'نقطة حرجة — المشتقة عندها صفر أو مش موجودة'],
    ['local maximum', 'قيمة عظمى محلية — قمة'],
    ['local minimum', 'قيمة صغرى محلية — قاع'],
    ['inflection point', 'نقطة انعكاس — التقعر بيتغير عندها'],
    ['concavity', 'التقعر — شكل الانحناء، لأعلى ولا لأسفل'],
    ['concave up', 'مقعرة لأعلى — f″ > 0، الرسم بيشبه الكوباية'],
    ['concave down', 'مقعرة لأسفل — f″ < 0'],
    ['increasing', 'تزايد — f′ > 0'],
    ['decreasing', 'تناقص — f′ < 0'],
    ['first derivative test', 'اختبار المشتقة الأولى — إشارة f′ حوالين النقطة الحرجة'],
    ['second derivative test', 'اختبار المشتقة التانية — f″ عند النقطة الحرجة'],
    ['optimisation', 'مسائل القيم العظمى والصغرى — تطلع الدالة وتشتق وتساوي بصفر'],
    ["l'Hôpital's rule", 'قاعدة لوبيتال — في 0/0 أو ∞/∞، اشتق البسط والمقام'],
    ['indeterminate form', 'شكل غير محدد — زي 0/0 أو ∞/∞، محتاج شغل مش تعويض'],
    ['velocity', 'السرعة — مشتقة المسافة بالنسبة للزمن'],
    ['rates of change', 'معدلات التغير — المشتقة كسرعة تغير'],
    ['interval', 'فترة — قطعة من خط الأعداد'],
    ['interval notation', 'كتابة الفترة — [a, b] و ]a, b[ والفرق بينهم في الطرفين'],
    ['radians', 'الراديان — وحدة قياس الزاوية اللي بتشتغل معاها نهايات الدوال المثلثية'],
    ['trig', 'الدوال المثلثية — sin و cos و tan']
  ];

  var MAP = {};
  TERMS.forEach(function (t) { MAP[t[0].toLowerCase()] = t[1]; });
  var PATS = TERMS.slice().sort(function (a, b) { return b[0].length - a[0].length; })
    .map(function (t) { return t[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
  var RE = new RegExp('(?<![\\w-])(' + PATS.join('|') + ')(?![\\w-])', 'gi');

  var SEL = '#qtext,#opts,#eq,#ehint,#review,#essays,.lab,.f,.chh,.fb,.hint,[data-gloss]';
  var SKIP = '.m,.gl,.katex,a,input,textarea,script,style,.k,.btn,.chip,.qgo,.cnt,#ctl,#stage,#chrome2';

  var css = document.createElement('style');
  css.textContent = [
    '.gl{border-bottom:1px dashed rgba(36,70,214,.45);cursor:help;-webkit-tap-highlight-color:transparent}',
    '.gl:hover{border-bottom-color:#2446D6}',
    'html[data-theme="dark"] .gl{border-bottom-color:rgba(138,166,255,.55)}',
    '#glpop{position:fixed;z-index:2147483100;max-width:min(300px,78vw);background:#FFFDF8;color:#1C2430;',
    'border:1px solid #E2DCCD;border-radius:14px;padding:12px 14px;box-shadow:0 18px 40px -22px rgba(28,36,48,.75);',
    'font:600 13px/1.6 Cairo,system-ui,sans-serif;display:none}',
    '#glpop.on{display:block}',
    '#glpop b{display:block;font:800 12.5px/1.4 Fraunces,Georgia,serif;direction:ltr;text-align:start;color:#2446D6;margin-bottom:4px}',
    '#glpop span{display:block}',
    'html[data-theme="dark"] #glpop{background:#191E26;border-color:#2B313B;color:#ECE8DF}',
    'html[data-theme="dark"] #glpop b{color:#8AA6FF}',
    '@media print{#glpop{display:none!important}.gl{border:0}}'
  ].join('');
  document.head.appendChild(css);

  var pop = document.createElement('div');
  pop.id = 'glpop';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-live', 'polite');
  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(pop); });
  if (document.body) document.body.appendChild(pop);

  var openEl = null;
  function hide() { pop.classList.remove('on'); openEl = null; }

  function show(el) {
    var key = (el.getAttribute('data-en') || el.textContent || '').toLowerCase();
    var ar = MAP[key];
    if (!ar) { hide(); return; }
    pop.innerHTML = '<b>' + el.getAttribute('data-en') + '</b><span>' + ar + '</span>';
    pop.classList.add('on');
    var r = el.getBoundingClientRect();
    var w = pop.offsetWidth, h = pop.offsetHeight;
    var x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
    var y = r.bottom + 8;
    if (y + h > window.innerHeight - 8) y = Math.max(8, r.top - h - 8);
    pop.style.left = x + 'px';
    pop.style.top = y + 'px';
    openEl = el;
  }

  function inside(node, sel) {
    var el = node.nodeType === 1 ? node : node.parentNode;
    return el && el.closest ? el.closest(sel) : null;
  }

  function wrapIn(root) {
    if (!root || !root.isConnected) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || n.nodeValue.length < 3) return NodeFilter.FILTER_REJECT;
        if (inside(n, SKIP)) return NodeFilter.FILTER_REJECT;
        RE.lastIndex = 0;
        return RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var txt = node.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
      RE.lastIndex = 0;
      while ((m = RE.exec(txt))) {
        if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        var sp = document.createElement('span');
        sp.className = 'gl';
        sp.setAttribute('data-en', m[0]);
        sp.textContent = m[0];
        frag.appendChild(sp);
        last = m.index + m[0].length;
      }
      if (!last) return;
      if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  }

  function wrapAll() {
    var roots = document.querySelectorAll(SEL);
    for (var i = 0; i < roots.length; i++) wrapIn(roots[i]);
  }

  document.addEventListener('pointerup', function (e) {
    var gl = inside(e.target, '.gl');
    if (gl) {
      var sel = window.getSelection ? window.getSelection().toString() : '';
      if (sel && sel.trim().length > 1) return;   /* he's selecting text, not tapping a word */
      if (openEl === gl) { hide(); return; }      /* second tap on the same word closes it */
      show(gl);
      return;
    }
    if (!inside(e.target, '#glpop')) hide();
  }, true);

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  window.addEventListener('scroll', hide, { passive: true });
  window.addEventListener('resize', hide);

  function boot() {
    wrapAll();
    var t = null;
    var mo = new MutationObserver(function () {
      if (t) return;
      t = setTimeout(function () { t = null; wrapAll(); }, 70);
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.MAT101_GLOSS = { wrap: wrapAll, hide: hide, terms: TERMS };
})();
