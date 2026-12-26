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
      'lxTitle': 'حساب النهايات · أدوات · Mathematics — Eto.Edu',
      'lxH1': 'حساب النهايات',
      'lxH1em': 'Where the function is heading',
      'lxLede': 'اكتب الدالة والنقطة اللي x بتقرّب منها، وشوف الحد، وسلوك الدالة من الشمال ومن اليمين، وخطوات الحل.',
      'ltip': 'الدالة في الخانة الأولى، والنقطة في التانية. ∞ موجود في الكيبورد، وينفع تكتب pi/2 كمان.',
      'kInf': 'بلا نهاية',
      'lFx': 'f(x) =',
      'lAt': 'x →',
      'lsolH': 'الحد',
      'ltabH': 'سلوك الدالة',
      'lstepsH': 'خطوات الحل',
      'lLeft': 'من الشمال (x < a)',
      'lRight': 'من اليمين (x > a)',
      'lBig': 'لما x يكبر',
      'lBadAt': 'النقطة دي مش رقم مفهوم. اكتب رقم أو ∞.',
      'lS1': 'نعوّض بالنقطة في الدالة',
      'lS1inf': 'بنشوف الدالة لما x يكبر بلا نهاية',
      'lS1ok': 'التعويض طلع رقم، والدالة متصلة هناك، فالحد هو نفس القيمة',
      'lIndet': 'التعويض بيدينا صورة غير معيّنة، فمحتاجين خطوة تانية',
      'lS3': 'نبسّط المقدار بالاختصار',
      'lS3b': 'وبالتعويض في الصورة المبسّطة',
      'lS4': 'قاعدة لوبيتال: نشتق البسط والمقام',
      'lS4b': 'وحد الناتج',
      'lNoSym': 'الاختصار ولوبيتال مش كفاية هنا، فالقيمة جاية من القيم حوالين النقطة',
      'lS5': 'بنقرّب من الناحيتين ونشوف القيم بتروح فين (الجدول تحت)',
      'lS6': 'الحكم',
      'lNoExist': 'الحد مش موجود',
      'lWhy_jump': 'الناحيتين مش بتروحوا لنفس القيمة',
      'lWhy_inf': 'الدالة بتزيد بلا نهاية من الناحيتين',
      'lWhy_inf1': 'ناحية بتروح لرقم والتانية بتروح لبلا نهاية',
      'lWhy_inf2': 'ناحية بتروح لـ +∞ والتانية لـ −∞',
      'lWhy_infUndef': 'ناحية مش معرّفة والتانية بتروح لبلا نهاية',
      'lWhy_unstable': 'القيم مش بتستقر، فمفيش رقم واحد بتقرب منه',
      'lWhy_undef': 'الدالة مش معرّفة حوالين النقطة',
      'lLeftS': 'من الشمال',
      'lRightS': 'من اليمين',
      'lUnstable': 'مش مستقرة',
      'lTableHint': 'شوف جدول القيم تحت: بنقرّب من الناحية دي شوية بشوية.',
      'back': 'كل الأدوات',
      'toolsKicker': 'أدوات',
      'fxTitle': 'محلل الدوال · أدوات · Mathematics — Eto.Edu',
      'fxH1': 'محلل الدوال',
      'fxH1em': 'See it drawn',
      'fxLede': 'اكتب الدالة وشوف رسمها، وبعدها المشتقة الأولى والتانية والتالتة ورا بعض لحد ما توصل لصفر. كله بيشتغل أوفلاين على جهازك.',
      'sxTitle': 'حل المعادلات · أدوات · Mathematics — Eto.Edu',
      'sxH1': 'حل المعادلات',
      'sxH1em': 'Steps, not just the answer',
      'sxLede': 'اكتب المعادلة وخد مجموعة الحل، وتحتها خطوات الحل واحدة ورا التانية. كل جذر بيتأكد بالتعويض في الأصل، فمفيش جذر غلط بيعدّي.',
      'kicker': 'أدوات',
      'h1': 'أدوات الرياضيات',
      'h1em': 'Type it, solve it, see it',
      'lede': 'أدوات بتشتغل أوفلاين على جهازك: تحلّل دالة وترسمها وتطلع مشتقاتها، وتحل معادلة وتوريك خطوات الحل. اختار الأداة من فوق.',
      'fxAria': 'اكتب الدالة هنا',
      'ph': 'مثال: x³ − 3x',
      'kbtn': 'افتح الكيبورد',
      'kNum': 'أرقام', 'kOp': 'عمليات', 'kPow': 'أسس وجذور', 'kFn': 'دوال',
      'kTrig': 'مثلثية', 'kInv': 'مثلثية عكسية', 'kEdit': 'مسح',
      'tip': 'كل زرار بيكتب مكان المؤشر. تقدر كمان تكتب بالكيبورد العادي، وعلامة الضرب والقسمة والأس كلهم شغالين.',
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
      'solution': 'الحل',
      'stepsH': 'خطوات الحل',
      'stip': 'اكتب المعادلة زي ما هي، بعلامة = في النص. الكيبورد فيه = لو محتاجه.',
      'sxOneEq': 'اكتب معادلة واحدة بس، بعلامة = واحدة.',
      'sxNoX': 'المعادلة مفيهاش x، فمفيش حاجة نحلها.',
      'sNoReal': 'مفيش حل حقيقي',
      'sNoRealStep': 'المميز سالب، فمفيش حل حقيقي',
      'sMove': 'نودّي كل حاجة في ناحية واحدة',
      'sIsolate': 'نعزل x',
      'sDivide': 'نقسم على المعامل',
      'sCoeffs': 'نطلع المعاملات',
      'sDisc': 'المميز Delta',
      'sFormula': 'نعوّض في قانون الحل',
      'sFactor': 'نفكّك كثيرة الحدود',
      'sZeroProd': 'كل قوس = صفر',
      'sSquare': 'نربّع الطرفين',
      'sTimesDen': 'نضرب الطرفين في المقام',
      'sCheck': 'الحل',
      'sVerify': 'نتأكد بالتعويض في المعادلة الأصلية',
      'sDropped': 'الحل ده مش بيحقق المعادلة الأصلية، فبيتشال',
      'sGeneric': 'نحل المعادلة',
      'sIdentity': 'المعادلة دي متحققة لأي قيمة لـ x، يعني مفيش رقم واحد بيحلها',
      'sSimplify': 'نبسّط',
      'sApprox': 'الحل اللي فوق تقريبي: الطريقة الرمزية مش عارفة تحل المعادلة دي، فجبناه بالأرقام.',
      'sOutScope': 'الأداة دي بتحل معادلات كثيرة الحدود والكسور والجذور. الدالة اللي فيها دوال زي sin أو ln محتاجة أداة تانية.',
      'back': 'رجوع',
      'clear': 'امسح'
    },
    en: {
      'title': 'Tools · Mathematics — Eto.Edu',
      'lxTitle': 'Limits · Tools · Mathematics — Eto.Edu',
      'lxH1': 'Limits',
      'lxH1em': 'Where the function is heading',
      'lxLede': 'Type the function and the point x approaches, and see the limit, what the function does from the left and from the right, and the worked steps.',
      'ltip': 'The function in the first box, the point in the second. Infinity is on the keypad, and pi/2 works too.',
      'kInf': 'infinity',
      'lFx': 'f(x) =',
      'lAt': 'x →',
      'lsolH': 'The limit',
      'ltabH': 'What the function does',
      'lstepsH': 'Worked steps',
      'lLeft': 'From the left (x < a)',
      'lRight': 'From the right (x > a)',
      'lBig': 'As x grows',
      'lBadAt': 'That point is not a number. Type a number or infinity.',
      'lS1': 'Put the point into the function',
      'lS1inf': 'Look at the function as x grows without bound',
      'lS1ok': 'That came out as a number and the function is continuous there, so the limit is that value',
      'lIndet': 'That gives an indeterminate form, so it needs another move',
      'lS3': 'Simplify by cancelling',
      'lS3b': 'Then put the point into the simplified form',
      'lS4': "L'Hôpital: differentiate the top and the bottom",
      'lS4b': 'which goes to',
      'lNoSym': 'Cancelling and L\'Hôpital do not settle it here, so the value comes from the values around the point',
      'lS5': 'Approach from both sides and watch where the values go (the table below)',
      'lS6': 'The verdict',
      'lNoExist': 'The limit does not exist',
      'lWhy_jump': 'the two sides do not go to the same value',
      'lWhy_inf': 'the function grows without bound on both sides',
      'lWhy_inf1': 'one side goes to a number and the other runs away',
      'lWhy_inf2': 'one side goes to +∞ and the other to −∞',
      'lWhy_infUndef': 'one side is undefined and the other runs away',
      'lWhy_unstable': 'the values never settle, so there is no single number to approach',
      'lWhy_undef': 'the function is not defined around the point',
      'lLeftS': 'from the left',
      'lRightS': 'from the right',
      'lUnstable': 'unsettled',
      'lTableHint': 'See the table below: the point is approached a step at a time from that side.',
      'back': 'All tools',
      'toolsKicker': 'Tools',
      'fxTitle': 'Function analyzer · Tools · Mathematics — Eto.Edu',
      'fxH1': 'Function analyzer',
      'fxH1em': 'See it drawn',
      'fxLede': 'Type a function and see it drawn, then its first, second and third derivative one after the other until they die out at zero. All offline on your device.',
      'sxTitle': 'Equation solver · Tools · Mathematics — Eto.Edu',
      'sxH1': 'Equation solver',
      'sxH1em': 'Steps, not just the answer',
      'sxLede': 'Type an equation and get the solution set, with the worked steps underneath. Every root is checked by putting it back into the original, so a wrong root never gets through.',
      'kicker': 'Tools',
      'h1': 'Math tools',
      'h1em': 'Type it, solve it, see it',
      'lede': 'Tools that run on your own device: analyse a function, draw it and read its derivatives, or solve an equation and see the working. Pick one above.',
      'fxAria': 'Type the function here',
      'ph': 'e.g. x³ − 3x',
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
      'solution': 'Solution',
      'stepsH': 'The working',
      'stip': 'Write the equation as it is, with = in the middle. The keypad has one if you need it.',
      'sxOneEq': 'One equation at a time, with a single =.',
      'sxNoX': 'There is no x in this equation, so there is nothing to solve.',
      'sNoReal': 'no real solution',
      'sNoRealStep': 'The discriminant is negative, so there is no real solution',
      'sMove': 'Bring everything to one side',
      'sIsolate': 'Isolate x',
      'sDivide': 'Divide by the coefficient',
      'sCoeffs': 'Read off the coefficients',
      'sDisc': 'The discriminant',
      'sFormula': 'Put it into the formula',
      'sFactor': 'Factor',
      'sZeroProd': 'Each bracket is zero',
      'sSquare': 'Square both sides',
      'sTimesDen': 'Multiply through by the denominator',
      'sCheck': 'The solution',
      'sVerify': 'Check by substituting into the original equation',
      'sDropped': 'This one does not satisfy the original equation, so it is dropped',
      'sGeneric': 'Solve the equation',
      'sIdentity': 'This is true for every x, so there is no single number to find',
      'sSimplify': 'Simplify',
      'sApprox': 'The answer above is approximate: the symbolic route could not solve this one, so it was found numerically.',
      'sOutScope': 'This tool solves polynomial, rational and root equations. Anything with sin or ln needs a different tool.',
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
      { t: 'x<sup>2</sup>', ins: '^2', sup: '2' }, { t: 'x<sup>3</sup>', ins: '^3', sup: '3' },
      { t: 'x<sup>n</sup>', ins: '^', cls: 'fn', pending: true },
      { t: '\u221a', ins: 'sqrt()', back: 1, cls: 'fn' }, { t: '\u221b', ins: 'cbrt()', back: 1, cls: 'fn' },
      { t: '( )', ins: '()', back: 1, cls: 'fn' }, { t: '|x|', ins: 'abs()', back: 1, cls: 'fn' },
      { t: '\u03c0', ins: 'pi', cls: 'fn' }, { t: 'e', ins: 'e', cls: 'fn' },
      { t: 'e<sup>x</sup>', ins: 'e^', cls: 'fn', pre: 'e', pending: true }
    ] },
    { lab: 'kFn', cols: 5, colsm: 5, keys: [
      { t: 'ln', ins: 'ln()', back: 1, cls: 'fn' }, { t: 'log', ins: 'log()', back: 1, cls: 'fn' },
      { t: 'log<sub>b</sub>', ins: 'log(,)', back: 2, cls: 'fn' },
      { t: 'x<sup>\u22121</sup>', ins: '^(-1)', sup: '-1', cls: 'fn' },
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

  /* the solver's keypad is the same keyboard with the equals sign and brackets added */
  var ROWS_S = ROWS.slice(0);
  ROWS_S.splice(1, 0, { lab: 'kEq', cols: 3, colsm: 3, keys: [
    { t: '=', ins: '=' }, { t: '( )', ins: '()', back: 1, cls: 'fn' }, { t: 'x', ins: 'x', cls: 'fn' }
  ] });

  var $ = function (id) { return document.getElementById(id); };
  var fx, inp, kbd, canvas, ctx, fxtex, errEl, derivsEl, moreEl, kpal, kbtn, fxprev;

  /* ------------------------------------------------------- the field itself */
  /* The field is a contenteditable surface, not an input: a power is a real <sup>, so
     x^3 reads x³ on screen. The maths still needs x^3, and that is read back out of the
     DOM by walking the nodes, turning every <sup> into a caret and its contents. */
  /* One field object per editable surface: the analyzer has one, the solver has one.
     A power is a real <sup>, so x^3 reads x³ on screen; the maths still needs x^3 and
     that is read back out of the DOM, every <sup> becoming a caret and its contents. */
  function Field(el) {
    var pending = false;
    function read() {
      var out = '';
      (function walk(n) {
        for (var c = n.firstChild; c; c = c.nextSibling) {
          if (c.nodeType === 3) out += c.nodeValue;
          else if (c.nodeName === 'SUP') {
            var v = (c.textContent || '').trim();
            if (!v) continue;
            out += '^' + (/^[0-9A-Za-z.\-]+$/.test(v) ? v : '(' + v + ')');
          } else if (c.nodeName === 'BR') out += ' ';
          else walk(c);
        }
      })(el);
      return out.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ')
        .replace(/\u00b7/g, '*').replace(/\u03c0/g, 'pi').trim();
    }
    function caretIn() {
      var sel = window.getSelection();
      if (!sel || !sel.rangeCount) return null;
      var r = sel.getRangeAt(0);
      if (!el.contains(r.startContainer)) return null;
      return r;
    }
    function putCaretIn(node, off) {
      var r = document.createRange();
      r.setStart(node, Math.max(0, Math.min(off, node.length)));
      r.collapse(true);
      var sel = window.getSelection();
      sel.removeAllRanges(); sel.addRange(r);
    }
    /* every insertion is done here rather than left to the browser: Chrome puts a typed
       character back inside the <sup> that precedes the caret, so the caret is ours to
       place and the characters are ours to write. */
    function insertText(str, back) {
      /* a minus reads as a minus on a maths page, never as a hyphen */
      str = str.replace(/-/g, '\u2212');
      var r = caretIn();
      if (!r) {
        var t0 = document.createTextNode(str);
        el.appendChild(t0);
        putCaretIn(t0, str.length - (back || 0));
        return;
      }
      if (!r.collapsed) r.deleteContents();
      var c = r.startContainer, off = r.startOffset;
      if (c.nodeType === 3) {
        c.insertData(off, str);
        putCaretIn(c, off + str.length - (back || 0));
      } else {
        var t = document.createTextNode(str);
        c.insertBefore(t, c.childNodes[off] || null);
        putCaretIn(t, str.length - (back || 0));
      }
    }
    function insertSup(v) {
      var r = caretIn();
      var sup = document.createElement('sup');
      sup.textContent = v.replace(/-/g, '\u2212');
      if (!r) {
        el.appendChild(sup);
      } else {
        if (!r.collapsed) r.deleteContents();
        var c = r.startContainer, off = r.startOffset;
        if (c.nodeType === 3) {
          var tail = c.splitText(off);
          c.parentNode.insertBefore(sup, tail);
        } else {
          c.insertBefore(sup, c.childNodes[off] || null);
        }
      }
      var nx = sup.nextSibling;
      if (!nx || nx.nodeType !== 3) {
        nx = document.createTextNode('');
        sup.parentNode.insertBefore(nx, sup.nextSibling);
      }
      putCaretIn(nx, 0);
    }
    function set(str) {
      el.innerHTML = '';
      /* shown as it would be written on paper; read() puts the ascii back */
      str = str.replace(/\*/g, '\u00b7').replace(/(^|[^A-Za-z])pi(?![A-Za-z])/g, '$1\u03c0');
      var re = /\^(-?\d+(?:\.\d+)?|[A-Za-z]|\{[^}]*\}|\([^)]*\))/g, last = 0, m;
      while ((m = re.exec(str))) {
        if (m.index > last) el.appendChild(document.createTextNode(str.slice(last, m.index).replace(/-/g, '\u2212')));
        var v = m[1].replace(/^[{(]|[})]$/g, '');
        var sup = document.createElement('sup');
        sup.textContent = v.replace(/-/g, '\u2212');
        el.appendChild(sup);
        last = re.lastIndex;
      }
      if (last < str.length) el.appendChild(document.createTextNode(str.slice(last).replace(/-/g, '\u2212')));
    }
    function backspace() {
      var r = caretIn();
      if (!r) return;
      if (!r.collapsed) { r.deleteContents(); return; }
      var n = r.startContainer, off = r.startOffset;
      if (n.nodeType === 3 && off === 0 && n.previousSibling && n.previousSibling.nodeName === 'SUP') {
        n.previousSibling.remove(); return;
      }
      var host = n.nodeType === 3 ? n.parentNode : n;
      if (host && host.nodeName === 'SUP' && n.nodeType === 3 && off === n.length) {
        if (n.length <= 1) host.remove(); else n.deleteData(off - 1, 1);
        return;
      }
      if (n.nodeType === 3 && off > 0) { n.deleteData(off - 1, 1); return; }
      if (n === el && off > 0 && el.childNodes[off - 1]) { el.childNodes[off - 1].remove(); }
    }
    function clear() { el.innerHTML = ''; el.focus(); }
    return {
      el: el, read: read, set: set, clear: clear, backspace: backspace,
      insertText: insertText, insertSup: insertSup,
      get pending() { return pending; }, set pending(v) { pending = v; }
    };
  }
  var FA = null, FS = null, activeF = null;
  function readExpr() { return FA.read(); }
  function setExpr(v) { FA.set(v); }
  function insertText(a, b) { FA.insertText(a, b); }
  function insertSup(v) { FA.insertSup(v); }
  function clearField() { FA.clear(); run(); }
  function backspace() { FA.backspace(); run(); }

  /* one plain string in, nodes out: used for the default function and for ?f= */
  function setExpr(str) {
    fx.innerHTML = '';
    str = str.replace(/\*/g, '\u00b7').replace(/(^|[^A-Za-z])pi(?![A-Za-z])/g, '$1\u03c0');
    var re = /\^(-?\d+(?:\.\d+)?|[A-Za-z]|\{[^}]*\}|\([^)]*\))/g, last = 0, m;
    while ((m = re.exec(str))) {
      if (m.index > last) fx.appendChild(document.createTextNode(str.slice(last, m.index).replace(/-/g, '\u2212')));
      var v = m[1].replace(/^[{(]|[})]$/g, '');
      var sup = document.createElement('sup');
      sup.textContent = v.replace(/-/g, '\u2212');
      fx.appendChild(sup);
      last = re.lastIndex;
    }
    if (last < str.length) fx.appendChild(document.createTextNode(str.slice(last).replace(/-/g, '\u2212')));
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
  function openPalFor(btn, F, rows) {
    if (!kpal) return;
    kbtn = btn;
    activeF = F;
    buildKeyboard(rows);
    openPal();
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

  function buildKeyboard(rows) {
    kbd.innerHTML = '';
    (rows || ROWS).forEach(function (row) {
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
        b.innerHTML = k.tkey ? t(k.tkey) : k.t;
        b.setAttribute('data-ins', k.ins == null ? '' : k.ins);
        if (k.act) b.setAttribute('data-act', k.act);
        if (k.tkey) b.setAttribute('data-tkey', k.tkey);
        var name = k.t.replace(/<[^>]+>/g, '');
        b.setAttribute('aria-label', name || (k.act === 'back' ? t('clear') : ''));
        b.addEventListener('click', function () {
          var F = activeF || FA;
          if (!F) return;
          if (k.act === 'back') F.backspace();
          else if (k.act === 'clear') F.clear();
          else {
            F.el.focus();
            if (k.pre) F.insertText(k.pre);
            if (k.sup) F.insertSup(k.sup);
            if (k.pending) F.pending = true;
            if (!k.pre && !k.sup && !k.pending) F.insertText(k.ins, k.back);
          }
          afterEdit(F);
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
    if (!FA) return;
    var raw = readExpr();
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
    document.title = t(document.body.getAttribute('data-m101title') || 'title');
    /* the attribute is namespaced on purpose: track.js puts data-t on the track gate's
       buttons, and a bare [data-t] sweep here would write "lg" over its label */
    var nodes = document.querySelectorAll('[data-m101tx]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute('data-m101tx'));
    if (inp) {
      inp.setAttribute('aria-label', t('fxAria'));
      inp.setAttribute('data-ph', t('ph'));
    }
    if (FS) solveRun();
    if (LX.F) limRun();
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

  /* ============================================================ tool two: solver */
  var SX = { F: null, prev: null, out: null, err: null, more: null, btn: null };

  function splitEq(raw) {
    var parts = String(raw).split('=');
    if (parts.length === 1) return { lhs: parts[0], rhs: '0' };
    if (parts.length > 2) return null;
    return { lhs: parts[0], rhs: parts[1] };
  }
  function texOf(str) {
    if (str == null) return null;
    try { return math.parse(clean(str)).toTex({ parenthesis: 'keep' }); } catch (e) {}
    try { return math.parse(cleanN(str)).toTex({ parenthesis: 'keep' }); } catch (e) { return null; }
  }
  /* the algebra library expands into ascending order (-5x + x^2 + 6); a student writes
     it the other way, so a plain polynomial goes through math.js's simplifier, which
     keeps the descending order */
  function texNice(str) {
    if (!str || str.indexOf('/') >= 0 || str.indexOf('^(-') >= 0) return texOf(str);
    try { return math.simplify(math.parse(clean(str))).toTex({ parenthesis: 'keep' }); } catch (e) { return texOf(str); }
  }
  /* a polynomial written the way a student writes it: highest power first, coefficients
     in front, and the signs between the terms */
  function polyTex(cs) {
    var out = '', first = true;
    for (var i = cs.length - 1; i >= 0; i--) {
      var v = num(cs[i]);
      if (!isFinite(v) || Math.abs(v) < 1e-12) continue;
      var positive = v > 0;
      var coef = positive ? cs[i] : neg(cs[i]);
      var body;
      if (i === 0) body = texOf(coef);
      else {
        var m = Math.abs(num(coef));
        var head = (Math.abs(m - 1) < 1e-12) ? '' : texOf(coef);
        body = head + (i === 1 ? 'x' : 'x^{' + i + '}');
      }
      out += (first ? (positive ? '' : '-') : (positive ? ' + ' : ' - ')) + body;
      first = false;
    }
    return out || '0';
  }
  function neg(str) {
    try { return nerdamer('(-1)*(' + str + ')').toString(); } catch (e) { return '(-(' + str + '))'; }
  }
  function num(str) {
    try { var v = math.evaluate(cleanN(String(str))); return typeof v === 'number' ? v : NaN; } catch (e) { return NaN; }
  }
  function isReal(root) { return !/[i]/.test(String(root).replace(/[a-z]+/g, '')) && isFinite(num(root)); }
  function rootsFrom(sym) {
    var txt = String(sym).replace(/^\[|\]$/g, '').trim();
    if (!txt) return [];
    var out = [], depth = 0, cur = '';
    for (var i = 0; i < txt.length; i++) {
      var ch = txt[i];
      if (ch === '(' || ch === '{') depth++;
      if (ch === ')' || ch === '}') depth--;
      if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  /* a numeric last resort: sign changes of f(x) = lhs - rhs across a window */
  function numericRoots(f) {
    var out = [], prevX = -24, prevY = f(prevX);
    for (var x = -23.95; x <= 24; x += 0.05) {
      var y = f(x);
      if (isFinite(prevY) && isFinite(y) && prevY !== 0 && y !== 0 && prevY * y < 0) {
        var a = prevX, b = x, ya = prevY;
        for (var k = 0; k < 70; k++) {
          var m = (a + b) / 2, ym = f(m);
          if (ya * ym <= 0) b = m; else { a = m; ya = ym; }
        }
        var r = (a + b) / 2;
        if (!out.some(function (v) { return Math.abs(v - r) < 1e-7; })) out.push(r);
      }
      prevX = x; prevY = y;
    }
    return out;
  }

  /* every / followed by something with an x in it is a denominator the equation has to
     be cleared of before it can be solved as a polynomial */
  function findDens(str) {
    var out = [], i = 0;
    while ((i = str.indexOf('/', i)) >= 0) {
      var j = i + 1, d = '';
      while (j < str.length && str[j] === ' ') j++;
      if (str[j] === '(') {
        var depth = 0, k = j;
        for (; k < str.length; k++) {
          if (str[k] === '(') depth++;
          else if (str[k] === ')') { depth--; if (!depth) { k++; break; } }
        }
        d = str.slice(j, k);
      } else {
        var k2 = j;
        while (k2 < str.length && /[A-Za-z0-9_.^]/.test(str[k2])) k2++;
        d = str.slice(j, k2);
      }
      if (/x/i.test(d)) out.push(d);
      i = j;
    }
    return out;
  }

  function stepEl(i, label, texStr, cls) {
    var el = document.createElement('div');
    el.className = 'step' + (cls ? ' ' + cls : '');
    var lab = document.createElement('div');
    lab.className = 'slab';
    var n = document.createElement('span');
    n.className = 'snum';
    n.textContent = i;
    var tx = document.createElement('span');
    tx.className = 'stxt';
    tx.textContent = label;
    lab.appendChild(n); lab.appendChild(tx);
    var ex = document.createElement('div');
    ex.className = 'stex';
    el.appendChild(lab); el.appendChild(ex);
    if (texStr) tex(ex, texStr, 18);
    return el;
  }

  function solveRun() {
    if (!FS) return;
    var raw = FS.read();
    var prev = SX.prev, out = SX.out, err = SX.err, more = SX.more;
    var steps = $('steps');
    if (!prev || !out) return;
    steps.innerHTML = '';
    more.hidden = true;
    more.innerHTML = '';
    err.textContent = '';
    out.innerHTML = '';
    prev.innerHTML = '';
    if (!raw) { prev.classList.add('off'); return; }
    prev.classList.remove('off');

    var eq = splitEq(raw);
    if (!eq) { err.textContent = t('sxOneEq'); prev.classList.add('off'); return; }
    var lhsS = eq.lhs.trim(), rhsS = eq.rhs.trim();
    var lhsT = texOf(lhsS), rhsT = texOf(rhsS);
    if (!lhsT || !rhsT) { err.textContent = t('bad'); prev.classList.add('off'); return; }
    tex(prev, lhsT + ' = ' + rhsT, 22);

    var nL = cleanN(lhsS), nR = cleanN(rhsS);
    if (!/x/i.test(nL + nR)) { err.textContent = t('sxNoX'); return; }

    /* the difference, which is what gets solved and what gets checked */
    var diffStr = '(' + nL + ') - (' + nR + ')';
    var f = null;
    try {
      var node = math.parse(clean(diffStr));
      var comp = node.compile();
      f = function (x) { try { var v = comp.evaluate({ x: x }); return typeof v === 'number' ? v : NaN; } catch (e) { return NaN; } };
    } catch (e) { f = null; }

    var steps_list = [];
    var expanded = null;
    try { expanded = nerdamer('expand(' + diffStr + ')').toString(); } catch (e) {}
    var degree = null;
    try { degree = parseInt(nerdamer('deg(' + (expanded || diffStr) + ',x)').toString(), 10); } catch (e) {}
    var hasSqrt = /sqrt\s*\(/i.test(nL + nR);
    var hasFn = /(sin|cos|tan|sec|csc|cot|log|ln|exp)\s*\(/i.test(nL + nR) || /e\s*\^/i.test(nL + nR);
    var isRat = false;
    var ratDen = null;
    try { var dn = nerdamer('denom(' + diffStr + ')').toString(); if (dn && dn !== '1' && /x/i.test(dn)) { isRat = true; ratDen = dn; } } catch (e) {}

    /* the answer */
    var roots = [], approx = false, symbolicOk = false;
    try {
      var sym = nerdamer.solve(nL + '=' + nR, 'x');
      var all = rootsFrom(sym);
      symbolicOk = true;
      roots = all.filter(isReal);
    } catch (e) { symbolicOk = false; }
    if (!roots.length && f) {
      var nr = numericRoots(f);
      if (nr.length) { roots = nr; approx = true; }
    }
    /* a root that does not satisfy the original equation is extraneous: keep it out
       of the answer but say it came up */
    var kept = [], dropped = [];
    for (var i = 0; i < roots.length; i++) {
      var v = num(roots[i]);
      var ok = f && isFinite(v) ? Math.abs(f(v)) < 1e-7 : true;
      (ok ? kept : dropped).push(roots[i]);
    }
    kept.sort(function (a, b) { return num(a) - num(b); });

    /* ---- the solution set */
    if (!kept.length) {
      var none = document.createElement('span');
      none.className = 'none';
      none.textContent = t('sNoReal');
      out.appendChild(none);
    } else {
      for (var k = 0; k < kept.length; k++) {
        var sp = document.createElement('span');
        var rt = texOf(kept[k]);
        var body = approx ? (Math.abs(num(kept[k])) < 1e6 ? String(Math.round(num(kept[k]) * 1e6) / 1e6) : kept[k]) : kept[k];
        tex(sp, 'x = ' + (approx ? '\\approx ' + texOf(body) : rt), 21);
        out.appendChild(sp);
      }
    }

    /* ---- the steps */
    function push(label, texStr, cls) { steps_list.push({ label: label, tex: texStr, cls: cls }); }
    function rootsTex() {
      return kept.length ? kept.map(function (r) { return 'x = ' + texOf(r); }).join(',\\; ') : 'x \\in \\varnothing';
    }
    var dens = findDens(nL + ' / ' + nR);
    var isIdentity = expanded === '0';

    if (isIdentity) {
      push(t('sIdentity'), texOf(nL) + ' = ' + texOf(nR), 'last');
    } else if (hasSqrt) {
      var sqL = null, sqR = null;
      try { sqL = nerdamer('expand((' + nL + ')^2)').toString(); } catch (e) {}
      try { sqR = nerdamer('expand((' + nR + ')^2)').toString(); } catch (e) {}
      if (sqL && sqR) push(t('sSquare'), texOf(sqL) + ' = ' + texOf(sqR));
      push(t('sCheck'), rootsTex(), 'last');
    } else if (dens.length) {
      var den = dens[0];
      push(t('sTimesDen'), texOf('(' + nL + ') * (' + den + ')') + ' = ' + texOf('(' + nR + ') * (' + den + ')'));
      var m1 = null, m2 = null;
      try { m1 = nerdamer('expand((' + nL + ') * (' + den + '))').toString(); } catch (e) {}
      try { m2 = nerdamer('expand((' + nR + ') * (' + den + '))').toString(); } catch (e) {}
      if (m1 && m2 && m1 !== m2) push(t('sSimplify'), texNice(m1) + ' = ' + texNice(m2));
      push(t('sCheck'), rootsTex(), 'last');
    } else if (degree === 1 && expanded) {
      var c1 = null;
      try { c1 = rootsFrom(nerdamer.coeffs(expanded, 'x').toString()); } catch (e) {}
      push(t('sMove'), (c1 ? polyTex(c1) : texNice(expanded)) + ' = 0');
      if (c1 && c1.length === 2) {
        var nb = neg(c1[0]);
        push(t('sIsolate'), texOf(c1[1]) + ' \\cdot x = ' + texOf(nb));
        push(t('sDivide'), 'x = \\frac{' + texOf(nb) + '}{' + texOf(c1[1]) + '}' +
          (kept.length ? ' = ' + texOf(kept[0]) : ''), 'last');
      }
    } else if (degree === 2 && expanded) {
      var c2 = null;
      try { c2 = rootsFrom(nerdamer.coeffs(expanded, 'x').toString()); } catch (e) {}
      push(t('sMove'), (c2 ? polyTex(c2) : texNice(expanded)) + ' = 0');
      if (c2 && c2.length === 3) {
        var a = c2[2], b = c2[1], c = c2[0];
        push(t('sCoeffs'), 'a = ' + texOf(a) + ',\\quad b = ' + texOf(b) + ',\\quad c = ' + texOf(c));
        var D = num(b) * num(b) - 4 * num(a) * num(c);
        push(t('sDisc'), '\\Delta = b^{2} - 4ac = ' + texOf(String(Math.round(D * 1e9) / 1e9)));
        if (D >= 0) {
          var line = 'x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} = \\frac{' + texOf(neg(b)) +
            ' \\pm \\sqrt{' + texOf(String(Math.round(D * 1e9) / 1e9)) + '}}{' + texOf('2 * (' + a + ')') + '}';
          if (kept.length) line += ' = ' + kept.map(function (r) { return texOf(r); }).join(',\\; ');
          push(t('sFormula'), line, 'last');
        } else {
          push(t('sNoRealStep'), '\\Delta < 0', 'bad');
        }
      }
    } else if (degree >= 3 && expanded) {
      var c3 = null;
      try { c3 = rootsFrom(nerdamer.coeffs(expanded, 'x').toString()); } catch (e) {}
      push(t('sMove'), (c3 ? polyTex(c3) : texNice(expanded)) + ' = 0');
      var fac = null;
      try { fac = nerdamer('factor(' + expanded + ')').toString(); } catch (e) {}
      if (fac && fac !== expanded) push(t('sFactor'), texOf(fac) + ' = 0');
      push(t('sZeroProd'), rootsTex(), 'last');
    } else if (expanded) {
      push(t('sMove'), texNice(expanded) + ' = 0');
      push(t('sCheck'), rootsTex(), 'last');
    }

    /* a substitution check, root by root, on the equation as it was typed */
    if (kept.length && f && !isIdentity) {
      var parts = kept.map(function (r) {
        var v = num(r), ok = isFinite(v) ? Math.abs(f(v)) < 1e-7 : false;
        return 'x = ' + texOf(r) + (ok ? '\\;\\checkmark' : '');
      });
      if (parts.length) push(t('sVerify'), parts.join(',\\; '));
    }
    if (dropped.length) {
      push(t('sDropped'), dropped.map(function (r) { return 'x = ' + texOf(r); }).join(',\\; '), 'bad');
    }

    for (var q = 0; q < steps_list.length; q++) {
      steps.appendChild(stepEl(q + 1, steps_list[q].label, steps_list[q].tex, steps_list[q].cls));
    }
    if (!steps_list.length) {
      steps.appendChild(stepEl(1, t('sGeneric'), lhsT + ' = ' + rhsT));
    }

    if (approx) { rich(more, t('sApprox')); more.hidden = false; }
    else if (hasFn) { rich(more, t('sOutScope')); more.hidden = false; }
    else if (!symbolicOk) { rich(more, t('sApprox')); more.hidden = false; }
  }
  function afterEdit(F) {
    if (F === FS) solveRun();
    else if (LX.F && (F === LX.F || F === LX.at)) limRun();
    else run();
  }
  /* ============================================================ tool three: limits */
  /* A limit is decided by what the function does around the point, so the number is read
     off the values on both sides. The algebra is used only for the two moves a student is
     expected to show - cancelling a common factor, and one round of L'Hopital - and only
     when the algebra itself lands on a value. When nothing settles, the tool says so. */
  var LX = { F: null, at: null, prev: null, sol: null, tab: null, err: null, steps: null, btn: null, abtn: null };

  var ROWS_A = [
    { lab: 'kNum', cols: 4, colsm: 4, num: true, keys: [
      { t: '7', ins: '7' }, { t: '8', ins: '8' }, { t: '9', ins: '9' }, { t: '\u00f7', ins: '/' },
      { t: '4', ins: '4' }, { t: '5', ins: '5' }, { t: '6', ins: '6' }, { t: '\u00d7', ins: '*' },
      { t: '1', ins: '1' }, { t: '2', ins: '2' }, { t: '3', ins: '3' }, { t: '\u2212', ins: '-' },
      { t: '0', ins: '0' }, { t: '.', ins: '.' }, { t: '\u03c0', ins: 'pi', cls: 'fn' }, { t: '+', ins: '+' }
    ] },
    { lab: 'kInf', cols: 3, colsm: 3, keys: [
      { t: '\u221e', ins: 'inf', cls: 'fn' }, { t: '\u2212\u221e', ins: '-inf', cls: 'fn' },
      { t: '( )', ins: '()', back: 1, cls: 'fn' }
    ] }
  ];

  function numOrNaN(v) {
    if (typeof v === 'number') return v === v ? v : NaN;
    if (v && typeof v.re === 'number') return Math.abs(v.im || 0) < 1e-12 ? v.re : NaN;
    if (v && typeof v.toNumber === 'function') { try { return numOrNaN(v.toNumber()); } catch (e) { return NaN; } }
    return NaN;
  }
  function limCompile(s) {
    if (!window.math) return null;
    try {
      var code = math.parse(clean(s)).compile();
      return function (x) {
        try { return numOrNaN(code.evaluate({ x: x })); } catch (e) { return NaN; }
      };
    } catch (e) { return null; }
  }
  function atValue(s) {
    var raw = String(s || '').replace(/\u221e/g, 'inf').replace(/\s+/g, '');
    if (!raw) return 0;
    if (/^\+?inf(inity)?$/i.test(raw)) return Infinity;
    if (/^-inf(inity)?$/i.test(raw)) return -Infinity;
    try { return numOrNaN(math.evaluate(clean(raw))); } catch (e) { return NaN; }
  }
  function samples(f, a, dir) {
    var out = [], k, h, x;
    if (!isFinite(a)) {
      for (k = 1; k <= 6; k++) { x = dir * Math.pow(10, k); out.push({ x: x, y: f(x) }); }
      return out;
    }
    var scale = Math.max(1, Math.abs(a));
    for (k = 2; k <= 6; k++) { h = scale * Math.pow(10, -k); x = a + dir * h; out.push({ x: x, y: f(x) }); }
    return out;
  }
  /* what a run of values is doing: settling on a number, running away to a sign of
     infinity, or neither. Three points is enough for all three, and the tests are
     deliberately loose because a value read off a table is never exact. */
  function judge(rows) {
    var fin = [], i;
    for (i = 0; i < rows.length; i++) if (isFinite(rows[i].y)) fin.push(rows[i]);
    if (fin.length < 3) return { kind: 'undef' };
    var v1 = fin[fin.length - 3].y, v2 = fin[fin.length - 2].y, v3 = fin[fin.length - 1].y;
    var scale = Math.max(1, Math.abs(v3));
    if (Math.abs(v3 - v2) <= 1e-3 * scale) return { kind: 'value', v: (v2 + v3) / 2 };
    var d1 = v3 - v2, d2 = v2 - v1;
    var sameSign = (v1 > 0 && v2 > 0 && v3 > 0) || (v1 < 0 && v2 < 0 && v3 < 0);
    if (sameSign && Math.abs(v3) > 5 && Math.abs(d1) >= 0.5 * Math.abs(d2)) {
      return { kind: 'inf', sign: v3 > 0 ? 1 : -1 };
    }
    return { kind: 'unstable' };
  }
  function niceVal(v) {
    if (!isFinite(v)) return { tex: v > 0 ? '\\infty' : '-\\infty', txt: v > 0 ? '\u221e' : '-\u221e' };
    var q, p;
    for (q = 1; q <= 12; q++) {
      p = Math.round(v * q);
      if (Math.abs(v - p / q) <= 1e-3 * Math.max(1, Math.abs(v))) {
        if (q === 1) return { tex: String(p), txt: String(p) };
        return { tex: (p < 0 ? '-' : '') + '\\frac{' + Math.abs(p) + '}{' + q + '}', txt: p + '/' + q };
      }
    }
    var r = v / Math.PI;
    for (q = 1; q <= 6; q++) {
      p = Math.round(r * q);
      if (Math.abs(r - p / q) <= 1e-3) {
        var top = (p === 1 ? '\\pi' : (p === -1 ? '-\\pi' : p + '\\pi'));
        if (q === 1) return { tex: top, txt: top.replace(/\\pi/g, '\u03c0') };
        return { tex: (p < 0 ? '-' : '') + '\\frac{' + Math.abs(p) + '\\pi}{' + q + '}',
                 txt: p + '\u03c0/' + q };
      }
    }
    var s = Math.abs(v) < 1e-10 ? '0' : String(parseFloat(v.toPrecision(6)));
    return { tex: s, txt: s };
  }
  function xTex(v) {
    if (!isFinite(v)) return v > 0 ? '\\infty' : '-\\infty';
    var q, p;
    for (q = 1; q <= 12; q++) {
      p = Math.round(v * q);
      if (Math.abs(v - p / q) <= 1e-6 * Math.max(1, Math.abs(v))) {
        if (q === 1) return String(p);
        return (p < 0 ? '-' : '') + '\\frac{' + Math.abs(p) + '}{' + q + '}';
      }
    }
    var r = v / Math.PI;
    for (q = 1; q <= 12; q++) {
      p = Math.round(r * q);
      if (Math.abs(r - p / q) <= 1e-6 * Math.max(1, Math.abs(r))) {
        var absTop = Math.abs(p) === 1 ? '\\pi' : Math.abs(p) + '\\pi';
        if (q === 1) return (p < 0 ? '-' : '') + absTop;
        return (p < 0 ? '-' : '') + '\\frac{' + absTop + '}{' + q + '}';
      }
    }
    return String(parseFloat(v.toPrecision(4)));
  }
  function fmtX(v) {
    if (!isFinite(v)) return v > 0 ? '\\infty' : '-\\infty';
    return Math.abs(v) >= 1e4 || (Math.abs(v) < 1e-3 && v !== 0)
      ? v.toExponential(1) : String(parseFloat(v.toPrecision(4)));
  }
  function texOfSrc(s) {
    try { return math.parse(clean(s)).toTex({ parenthesis: 'keep' }); } catch (e) { return clean(s); }
  }
  /* the top and the bottom of a fraction, split at the slash that is not inside brackets */
  function splitFrac(s) {
    var depth = 0, i, c;
    for (i = 0; i < s.length; i++) {
      c = s.charAt(i);
      if (c === '(' || c === '[') depth++;
      else if (c === ')' || c === ']') depth--;
      else if (c === '/' && depth === 0) return { n: s.slice(0, i), d: s.slice(i + 1) };
    }
    return null;
  }
  /* the two algebraic moves, only when the algebra is cheap and safe to ask for */
  function limAlgebra(expr, a) {
    var out = { simplified: null, hopital: null };
    if (!window.nerdamer) return out;
    var e = clean(expr);
    if (e.length > 70) return out;
    try {
      var s = nerdamer('simplify(' + e + ')').toString();
      if (s && s !== e && s.length < 90) {
        var fs = limCompile(s);
        if (fs && isFinite(fs(a)) && Math.abs(fs(a)) < 1e12) out.simplified = { s: s, v: fs(a) };
      }
    } catch (err) {}
    if (out.simplified) return out;
    var parts = splitFrac(e);
    if (!parts) return out;
    var fN = limCompile(parts.n), fD = limCompile(parts.d);
    if (!fN || !fD) return out;
    var yN = fN(a), yD = fD(a);
    if (!(Math.abs(yN) < 1e-9 && Math.abs(yD) < 1e-9)) return out;
    try {
      var dN = nerdamer('diff(' + parts.n + ',x)').toString();
      var dD = nerdamer('diff(' + parts.d + ',x)').toString();
      var fq = limCompile('(' + dN + ')/(' + dD + ')');
      if (!fq) return out;
      var j = judge(samples(fq, a, 1)), j2 = judge(samples(fq, a, -1));
      if (j.kind === 'value' && j2.kind === 'value' &&
          Math.abs(j.v - j2.v) <= 1e-3 * Math.max(1, Math.abs(j.v))) {
        out.hopital = { n: dN, d: dD, v: (j.v + j2.v) / 2 };
      }
    } catch (err2) {}
    return out;
  }

  /* Arabic is right-to-left, so a leading minus on a number inside Arabic text or an
     Arabic table cell gets reordered to the trailing side and "-100" reads as "100-".
     Every number and every signed infinity is therefore wrapped in its own LTR isolate. */
  function ltrFrag(text) {
    var frag = document.createDocumentFragment();
    var re = /([-\u2212+]?(?:\u221e|[0-9][0-9.,]*(?:[eE][-\u2212+]?[0-9]+)?)(?:\/[0-9]+)?)/g;
    var last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      var sp = document.createElement('span');
      sp.className = 'ltr';
      sp.setAttribute('dir', 'ltr');
      sp.textContent = m[1];
      frag.appendChild(sp);
      last = re.lastIndex;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    return frag;
  }

  function limRun() {
    if (!LX.F) return;
    var expr = LX.F.read().trim();
    var atRaw = LX.at ? LX.at.read().trim() : '0';
    var prev = LX.prev, out = LX.sol, err = LX.err, tabEl = LX.tab, steps = LX.steps;
    if (!prev || !out || !tabEl || !steps) return;
    steps.innerHTML = ''; tabEl.innerHTML = ''; out.innerHTML = ''; prev.innerHTML = '';
    err.textContent = '';
    if (!expr) { prev.classList.add('off'); return; }
    prev.classList.remove('off');

    var f = limCompile(expr);
    if (!f) { err.textContent = t('bad'); prev.classList.add('off'); return; }
    var a = atValue(atRaw);
    if (a !== a) { err.textContent = t('lBadAt'); return; }

    var fTex = texOfSrc(expr);
    var aTex = isFinite(a) ? texOfSrc(atRaw || '0') : (a > 0 ? '\\infty' : '-\\infty');
    tex(prev, '\\lim_{x \\to ' + aTex + '} ' + fTex, 20);

    var twoSided = isFinite(a);
    var L = twoSided ? judge(samples(f, a, -1)) : null;
    var R = judge(samples(f, a, 1));
    var atY = isFinite(a) ? f(a) : NaN;
    var atFinite = isFinite(atY) && Math.abs(atY) < 1e12;

    /* ---- the table: what the function actually does on the way in */
    var rowsL = twoSided ? samples(f, a, -1) : [];
    var rowsR = samples(f, a, 1);
    function tbl(title, rows) {
      var box = document.createElement('div');
      box.className = 'lblock';
      var h = document.createElement('div');
      h.className = 'lh';
      h.textContent = title;
      box.appendChild(h);
      var tb = document.createElement('table');
      tb.className = 'ltabx';
      var body = '';
      for (var i = 0; i < rows.length; i++) {
        var y = rows[i].y;
        var ys = isFinite(y) ? String(parseFloat(y.toPrecision(6))) : (y > 0 ? '\u221e' : (y < 0 ? '-\u221e' : '\u2014'));
        var xs = isFinite(rows[i].x) ? String(parseFloat(rows[i].x.toPrecision(8))) : (rows[i].x > 0 ? '\u221e' : '-\u221e');
        body += '<tr><td><span dir="ltr">' + xs + '</span></td><td><span dir="ltr">' + ys + '</span></td></tr>';
      }
      tb.innerHTML = '<tr><th><span dir="ltr">x</span></th><th><span dir="ltr">f(x)</span></th></tr>' + body;
      box.appendChild(tb);
      tabEl.appendChild(box);
    }
    if (twoSided) tbl(t('lLeft'), rowsL);
    tbl(twoSided ? t('lRight') : t('lBig'), rowsR);

    /* ---- the verdict */
    var exists = false, val = null, why = '';
    if (!twoSided) {
      if (R.kind === 'value') { exists = true; val = R.v; }
      else if (R.kind === 'inf') why = 'inf';
      else why = R.kind === 'undef' ? 'undef' : 'unstable';
    } else if (L.kind === 'value' && R.kind === 'value') {
      if (Math.abs(L.v - R.v) <= 1e-3 * Math.max(1, Math.abs(L.v))) { exists = true; val = (L.v + R.v) / 2; }
      else why = 'jump';
    } else if (L.kind === 'inf' && R.kind === 'inf') why = L.sign === R.sign ? 'inf' : 'inf2';
    else if (L.kind === 'inf' || R.kind === 'inf') why = (L.kind === 'undef' || R.kind === 'undef') ? 'infUndef' : 'inf1';
    else if (L.kind === 'undef' && R.kind === 'undef') why = 'undef';
    else why = 'unstable';

    /* ---- the solution card */
    var big = document.createElement('div');
    big.className = 'lval' + (exists ? '' : ' no');
    if (exists) {
      tex(big, niceVal(val).tex, 30);
    } else {
      var tag = document.createElement('span');
      tag.className = 'lnone';
      tag.textContent = t('lNoExist');
      big.appendChild(tag);
    }
    out.appendChild(big);
    if (!exists) {
      var sub = document.createElement('p');
      sub.className = 'lsub';
      sub.appendChild(ltrFrag(t('lWhy_' + why)));
      sub.appendChild(document.createTextNode(' \u2014 '));
      if (twoSided) {
        sub.appendChild(document.createTextNode(t('lLeftS') + ' '));
        sub.appendChild(ltrFrag(sideVal(L)));
        sub.appendChild(document.createTextNode((document.documentElement.getAttribute('dir') === 'rtl' ? ' \u060c ' : ', ') + t('lRightS') + ' '));
        sub.appendChild(ltrFrag(sideVal(R)));
      } else {
        sub.appendChild(ltrFrag(sideVal(R)));
      }
      out.appendChild(sub);
    }

    function sideVal(j) {
      if (!j) return '\u2014';
      if (j.kind === 'value') return niceVal(j.v).txt;
      if (j.kind === 'inf') return j.sign > 0 ? '\u221e' : '-\u221e';
      if (j.kind === 'undef') return '\u2014';
      return t('lUnstable');
    }
    function note(i, label, text, cls) {
      var el = stepEl(i, label, null, cls);
      if (text) {
        var p = document.createElement('p');
        p.className = 'snote';
        p.appendChild(ltrFrag(text));
        el.appendChild(p);
      }
      steps.appendChild(el);
      return el;
    }

    /* ---- the steps */
    var n = 0;
    if (!twoSided) {
      steps.appendChild(stepEl(++n, t('lS1inf'), '\\lim_{x \\to ' + aTex + '} ' + fTex));
      note(++n, t('lS5'), null);
    } else if (atFinite) {
      steps.appendChild(stepEl(++n, t('lS1'), 'f\\left(' + aTex + '\\right) = ' + niceVal(atY).tex));
      if (exists && Math.abs(atY - val) <= 1e-3 * Math.max(1, Math.abs(val))) {
        steps.appendChild(stepEl(++n, t('lS1ok'), 'f\\left(' + aTex + '\\right) = ' + niceVal(val).tex));
      } else {
        note(++n, t('lS5'), null);
      }
    } else {
      note(++n, t('lS1'), t('lIndet'));
      var alg = limAlgebra(expr, a);
      if (alg.simplified) {
        steps.appendChild(stepEl(++n, t('lS3'), 'f(x) = ' + texOfSrc(alg.simplified.s)));
        steps.appendChild(stepEl(++n, t('lS3b'), 'f\\left(' + aTex + '\\right) = ' + niceVal(alg.simplified.v).tex));
      } else if (alg.hopital) {
        steps.appendChild(stepEl(++n, t('lS4'), '\\frac{' + texOfSrc(alg.hopital.n) + '}{' + texOfSrc(alg.hopital.d) + '}'));
        steps.appendChild(stepEl(++n, t('lS4b'), '\\to ' + niceVal(alg.hopital.v).tex));
      } else {
        note(++n, t('lNoSym'), null);
      }
      note(++n, t('lS5'), null);
    }

    if (exists) {
      steps.appendChild(stepEl(++n, t('lS6'),
        '\\lim_{x \\to ' + aTex + '} ' + fTex + ' = ' + niceVal(val).tex, 'ok'));
    } else {
      note(++n, t('lS6'), t('lWhy_' + why), 'bad');
    }
  }

  function wireField(F, onChange) {
    F.el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); onChange(); return; }
      if (e.key === 'Backspace') { e.preventDefault(); F.pending = false; F.backspace(); onChange(); return; }
      if (e.key === 'Escape') { F.pending = false; }
    });
    F.el.addEventListener('beforeinput', function (e) {
      if (e.isComposing) return;
      var d = e.data;
      if (d === '^') { e.preventDefault(); F.pending = true; return; }
      if (!d) return;
      e.preventDefault();
      if (F.pending) {
        F.insertSup(d.charAt(0));
        F.pending = false;
        if (d.length > 1) F.insertText(d.slice(1));
      } else if (d.length > 1 && d.indexOf('^') >= 0) {
        var parts = d.split('^');
        F.insertText(parts[0]);
        for (var i = 1; i < parts.length; i++) {
          var m = /^(-?\d+(?:\.\d+)?|[A-Za-z])/.exec(parts[i]);
          if (m) { F.insertSup(m[1]); F.insertText(parts[i].slice(m[1].length)); }
          else F.insertText(parts[i]);
        }
      } else {
        F.insertText(d);
      }
      scheduleFor(F);
    });
  }
  var timers = {};
  function scheduleFor(F) {
    var k = F === FS ? 'sx' : (LX.F && F === LX.F ? 'lx' : (LX.at && F === LX.at ? 'lat' : 'fx'));
    clearTimeout(timers[k]);
    timers[k] = setTimeout(function () {
      if (F === FS) solveRun();
      else if (LX.F && (F === LX.F || F === LX.at)) limRun();
      else run();
    }, 120);
  }

  /* ==================================================== the workshop (tools 4-20) */
  /* Every tool from here on is one page with one or two typed fields, a result card
     and a run of worked steps. The page carries its Arabic copy in the markup; the
     words below repaint it on the other track, so a page reads without any script and
     switches track without a reload. */
  var WORK = {};
  var WK = { slug: '', tool: null, a: null, b: null, hasB: false, res: null, steps: null,
             err: null, prev: null, k1: null, k2: null, n: 0 };

  function w(k) {
    var W2 = WK.tool && WK.tool.w;
    if (!W2) return k;
    var L = lang();
    return (W2[L] && W2[L][k] != null) ? W2[L][k] : (W2.ar[k] != null ? W2.ar[k] : k);
  }
  /* prose with maths in it: $...$ is typeset, and every other number is wrapped in its
     own left-to-right run so an Arabic sentence never moves a minus to the wrong side */
  function wRich(p, str) {
    var parts = String(str).split('$');
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      if (i % 2 === 1) {
        var sp = document.createElement('span');
        try { katex.render(parts[i], sp, { throwOnError: false, strict: false }); }
        catch (e) { sp.textContent = parts[i]; }
        p.appendChild(sp);
      } else {
        p.appendChild(ltrFrag(parts[i]));
      }
    }
    return p;
  }
  function wBig(texStr, base) {
    var box = document.createElement('div');
    box.className = 'lval';
    WK.res.appendChild(box);
    tex(box, texStr, base || 28);
    return box;
  }
  function wPlain(txt) {
    var s = document.createElement('span');
    s.className = 'lnone';
    s.textContent = txt;
    WK.res.appendChild(s);
    return s;
  }
  function wRow(label, texStr) {
    WK.res.classList.add('wstack');
    var row = document.createElement('div');
    row.className = 'wrow';
    var lab = document.createElement('span');
    lab.className = 'wlab';
    lab.appendChild(ltrFrag(label));
    var val = document.createElement('span');
    val.className = 'wval';
    row.appendChild(lab); row.appendChild(val);
    WK.res.appendChild(row);
    tex(val, texStr, 20);
    return row;
  }
  function wRowText(label, text) {
    WK.res.classList.add('wstack');
    var row = document.createElement('div');
    row.className = 'wrow';
    var lab = document.createElement('span');
    lab.className = 'wlab';
    lab.appendChild(ltrFrag(label));
    var val = document.createElement('span');
    val.className = 'wval wtext';
    val.appendChild(ltrFrag(text));
    row.appendChild(lab); row.appendChild(val);
    WK.res.appendChild(row);
    return row;
  }
  function wStep(label, texStr, cls) {
    WK.n++;
    var el = stepEl(WK.n, label, texStr, cls);
    WK.steps.appendChild(el);
    return el;
  }
  function wNote(el, text) {
    var p = document.createElement('p');
    p.className = 'snote';
    wRich(p, text);
    el.appendChild(p);
    return p;
  }
  function wReset() {
    WK.res.innerHTML = '';
    WK.res.classList.remove('wstack');
    WK.steps.innerHTML = '';
    WK.err.textContent = '';
    WK.n = 0;
  }
  function workRun() {
    if (!WK.tool || !WK.a) return;
    wReset();
    var A = WK.a.read(), B = WK.hasB && WK.b ? WK.b.read() : '';
    try { WK.tool.run(A, B); } catch (e) { WK.err.textContent = w('bad'); }
  }
  function workPaint() {
    var t2 = WK.tool;
    if (!t2) return;
    var L = lang();
    document.title = w('title');
    var ids = { th1: 'h1', th1em: 'h1em', tlede: 'lede', tfl1: 'f1', tresh: 'resH', tstepsh: 'stepsH', ttip: 'tip' };
    for (var id in ids) {
      var el = document.getElementById(id);
      if (el) el.textContent = w(ids[id]);
    }
    var lb = document.querySelector('label[for="tb"]');
    if (lb && WK.hasB) lb.textContent = w('f2');
    var fl = document.getElementById('ta');
    if (fl) { fl.setAttribute('data-ph', w('ph1')); fl.setAttribute('aria-label', w('f1')); }
    var fb = document.getElementById('tb');
    if (fb && WK.hasB) { fb.setAttribute('data-ph', w('ph2')); fb.setAttribute('aria-label', w('f2')); }
    if (L) workRun();
  }

  /* ---------------------------------------------------------- 4. derivative */
  WORK.derivative = {
    w: {
      ar: { title: 'المشتقة · أدوات · Mathematics — Eto.Edu', h1: 'المشتقة', h1em: 'Derivative, step by step',
        lede: 'اكتب الدالة وخد المشتقة الأولى والتانية، وقيمة المشتقة عند أي نقطة، وتحتها خطوات الاشتقاق.',
        f1: 'f(x) =', f2: 'المشتقة عند النقطة', ph1: 'مثال: x^3 - 3x', ph2: '2 (اختياري)',
        tip: 'لو سبت خانة النقطة فاضية، الأداة بتطلع المشتقة بس. اكتب رقم وهتلاقي الميل عند النقطة دي.',
        resH: 'المشتقة', stepsH: 'خطوات الحل', atA: 'عند النقطة',
        s1: 'نكتب الدالة زي ما هي', s1n: 'دي الصورة اللي هنشتق منها.',
        s2: 'نشتق كل حد لوحده', s2n: 'قاعدة الأس: مشتقة $x^n$ هي $n\\,x^{n-1}$، ومشتقة الثابت صفر.',
        s3: 'ونشتق تاني للمشتقة التانية', s3n: 'المشتقة التانية بتقولنا التقعر وتستخدم في القيم العظمى والصغرى.',
        s4: 'وبنعوّض بالنقطة في المشتقة', s4n: 'قيمة المشتقة عند النقطة دي هي ميل المماس عندها.',
        empty: 'اكتب الدالة الأول.', cant: 'مش قادر أشتق الصورة دي. جرّب تكتبها بصورة أبسط.', bad: 'حصلت مشكلة في الحساب. جرّب صورة أبسط.' },
      en: { title: 'Derivative · Tools · Mathematics — Eto.Edu', h1: 'Derivative', h1em: 'Step by step',
        lede: 'Type a function and get the first and second derivative, its value at any point, and the steps underneath.',
        f1: 'f(x) =', f2: 'Slope at a =', ph1: 'e.g. x^3 - 3x', ph2: '2 (optional)',
        tip: 'Leave the point empty to get the derivative alone. Type a number and you also get the slope there.',
        resH: 'Derivative', stepsH: 'Worked steps', atA: 'at',
        s1: 'Write the function down', s1n: 'This is the form we differentiate.',
        s2: 'Differentiate term by term', s2n: 'Power rule: the derivative of $x^n$ is $n\\,x^{n-1}$, and a constant goes to zero.',
        s3: 'Differentiate again for the second derivative', s3n: 'The second derivative carries the concavity and decides maxima and minima.',
        s4: 'Put the point into the derivative', s4n: 'The derivative at that point is the slope of the tangent there.',
        empty: 'Type a function first.', cant: 'I cannot differentiate this form. Try a simpler one.', bad: 'Something went wrong in the working. Try a simpler form.' }
    },
    run: function (A, B) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var d1 = nerd(f, 1);
      if (!d1) { WK.err.textContent = w('cant'); return; }
      var tex1 = cleanTex(d1.tex || texOfSrc(d1.s));
      wBig('f\'(x) = ' + tex1);
      var d2 = nerd(f, 2), m = NaN, a = NaN;
      if (B && String(B).trim()) {
        a = atValue(B);
        if (isFinite(a)) { var g = limCompile(d1.s); m = g ? g(a) : NaN; }
        if (isFinite(m)) wRow(w('atA') + ' ' + niceVal(a).txt, 'f\'\\left(' + xTex(a) + '\\right) = ' + niceVal(m).tex);
      }
      var s1 = wStep(w('s1'), 'f(x) = ' + texOfSrc(f));
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), 'f\'(x) = ' + tex1);
      wNote(s2, w('s2n'));
      if (d2 && !isZero(d2.s)) {
        var s3 = wStep(w('s3'), 'f\'\'(x) = ' + cleanTex(d2.tex || texOfSrc(d2.s)));
        wNote(s3, w('s3n'));
      }
      if (isFinite(m)) {
        var s4 = wStep(w('s4'), 'f\'\\left(' + xTex(a) + '\\right) = ' + niceVal(m).tex);
        wNote(s4, w('s4n'));
      }
    }
  };

  /* ---------------------------------------------------------- 5. continuity */
  WORK.continuity = {
    w: {
      ar: { title: 'الاتصال · أدوات · Mathematics — Eto.Edu', h1: 'الاتصال', h1em: 'Continuous, or where it breaks',
        lede: 'اكتب الدالة، وحط نقطة أو فترة من رقم لرقم، وشوف الدالة متصلة ولا لأ، ولو مش متصلة هتقولك ليه.',
        f1: 'f(x) =', f2: 'النقطة أو الفترة', ph1: 'مثال: (x^2-1)/(x-1)', ph2: 'مثال: 1 أو من 0 لـ 4',
        tip: 'الاختبار تلات حاجات: الدالة معرّفة عند النقطة، الحد موجود، والحد بيساوي قيمة الدالة.',
        resH: 'الحكم', stepsH: 'خطوات الحل',
        cYes: 'الدالة متصلة عند النقطة دي', cHole: 'عدم اتصال قابل للإزالة: الحد موجود بس الدالة مش معرّفة هناك',
        cWrong: 'عدم اتصال: قيمة الدالة مش مساوية للحد', cJump: 'عدم اتصال بقفزة: الناحيتين بيروحوا لقيمتين مختلفتين',
        cInf: 'عدم اتصال لا نهائي: الدالة بتروح لبلا نهاية عند النقطة',
        cNoLim: 'الحد مش موجود، فالدالة مش متصلة',
        cIvYes: 'الدالة متصلة على الفترة دي', cIvNo: 'الدالة مش متصلة على الفترة دي',
        ivNote: 'الفحص على الفترة بيتم بعينات كتير، مش إثبات نظري، بس بيلقط أي فجوة أو قفزة واضحة.',
        atVal: 'قيمة الدالة', limVal: 'الحد', brk: 'الفجوة عند',
        s1: 'نعوّض بالنقطة في الدالة', s1n: 'أول شرط: الدالة تكون معرّفة عند النقطة.',
        s2: 'نجيب الحد من الناحيتين', s2n: 'تاني شرط: الناحيتين يروحوا لنفس القيمة.',
        s3: 'نقارن الحد بقيمة الدالة', s3n: 'تالت شرط: الحد يساوي قيمة الدالة عند النقطة.',
        s4: 'الحكم', s4n: 'لو التلاتة اتحققوا، الدالة متصلة هناك.',
        s5: 'نفحص الفترة كلها بعينات', s5n: 'بنمشي على الفترة وندور على أي نقطة مش معرّفة أو أي قفزة.',
        badAt: 'اكتب نقطة برقم، أو فترة من رقم لرقم.', empty: 'اكتب الدالة الأول.', cant: 'مش قادر أقرا الصورة دي.', bad: 'حصلت مشكلة في الحساب.' },
      en: { title: 'Continuity · Tools · Mathematics — Eto.Edu', h1: 'Continuity', h1em: 'Or where it breaks',
        lede: 'Type a function, give a point or an interval like [0,4], and see whether it is continuous, and why not when it is not.',
        f1: 'f(x) =', f2: 'Point / interval', ph1: 'e.g. (x^2-1)/(x-1)', ph2: '1 or [0,4]',
        tip: 'Three checks: the function is defined there, the limit exists, and the limit equals the value.',
        resH: 'Verdict', stepsH: 'Worked steps',
        cYes: 'The function is continuous at this point', cHole: 'Removable break: the limit exists but the function is not defined there',
        cWrong: 'Break: the value does not match the limit', cJump: 'Jump break: the two sides head to different values',
        cInf: 'Infinite break: the function runs off to infinity there',
        cNoLim: 'No limit there, so the function is not continuous',
        cIvYes: 'The function is continuous on this interval', cIvNo: 'The function is not continuous on this interval',
        ivNote: 'The interval check samples a lot of points. That is not a proof, but it catches any clear gap or jump.',
        atVal: 'Value', limVal: 'Limit', brk: 'Break at',
        s1: 'Put the point into the function', s1n: 'First condition: the function is defined there.',
        s2: 'Take the limit from both sides', s2n: 'Second condition: both sides head to the same value.',
        s3: 'Compare the limit with the value', s3n: 'Third condition: the limit equals the value at the point.',
        s4: 'The verdict', s4n: 'When all three hold, the function is continuous there.',
        s5: 'Sample the whole interval', s5n: 'We walk the interval looking for an undefined point or a jump.',
        badAt: 'Give a number, or an interval like [0,4].', empty: 'Type a function first.', cant: 'I cannot read this form.', bad: 'Something went wrong in the working.' }
    },
    run: function (A, B) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var fn = limCompile(f);
      if (!fn) { WK.err.textContent = w('cant'); return; }
      var at = String(B || '').replace(/\s+/g, '');
      var iv = /^[\[\(]([^,\]]+),([^\]\)]+)[\]\)]$/.exec(at);
      if (iv) { intervalCase(f, fn, iv[1], iv[2]); return; }
      var a = at ? atValue(at) : 0;
      if (!isFinite(a)) { WK.err.textContent = w('badAt'); return; }
      var v = fn(a);
      var L = judge(samples(fn, a, -1)), R = judge(samples(fn, a, 1));
      var limOK = L.kind === 'value' && R.kind === 'value' &&
        Math.abs(L.v - R.v) <= 1e-3 * Math.max(1, Math.abs(L.v));
      var lim = limOK ? (L.v + R.v) / 2 : NaN;
      var ok = limOK && isFinite(v) && Math.abs(v - lim) <= 1e-3 * Math.max(1, Math.abs(lim));
      var why = '';
      if (!limOK) {
        if (L.kind === 'inf' || R.kind === 'inf' || L.kind === 'undef' || R.kind === 'undef') why = 'cInf';
        else if (L.kind === 'value' && R.kind === 'value') why = 'cJump';
        else why = 'cNoLim';
      } else if (!isFinite(v)) why = 'cHole';
      else if (!ok) why = 'cWrong';
      var head = document.createElement('div');
      head.className = 'lval no';
      var tag = document.createElement('span');
      tag.className = 'lnone';
      tag.textContent = ok ? w('cYes') : (why ? w(why) : w('cNoLim'));
      head.appendChild(tag);
      WK.res.appendChild(head);
      if (isFinite(v)) wRow(w('atVal') + ' ' + niceVal(a).txt, 'f\\left(' + xTex(a) + '\\right) = ' + niceVal(v).tex);
      else wRow(w('atVal') + ' ' + niceVal(a).txt, 'f\\left(' + xTex(a) + '\\right) \\;\\text{—}');
      if (limOK) wRow(w('limVal'), '\\lim_{x \\to ' + xTex(a) + '} f(x) = ' + niceVal(lim).tex);
      var s1 = wStep(w('s1'), 'f\\left(' + xTex(a) + '\\right) = ' + (isFinite(v) ? niceVal(v).tex : '\\text{—}'));
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), limOK ? '\\lim_{x \\to ' + xTex(a) + '} f(x) = ' + niceVal(lim).tex
        : '\\lim_{x \\to ' + xTex(a) + '} f(x) \\;\\text{—}');
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), limOK && isFinite(v)
        ? 'f\\left(' + xTex(a) + '\\right) \\;' + (ok ? '=' : '\\ne') + '\\; ' + niceVal(lim).tex
        : '\\text{—}');
      wNote(s3, w('s3n'));
      var s4 = wStep(w('s4'), '', ok ? 'ok' : 'bad');
      wNote(s4, ok ? w('cYes') : (why ? w(why) : w('cNoLim')));

      function intervalCase(fx, fn2, p, q) {
        var lo = atValue(p), hi = atValue(q);
        if (!isFinite(lo) || !isFinite(hi) || hi <= lo) { WK.err.textContent = w('badAt'); return; }
        var N = 900, prev = null, bad = null, undef = 0, step = (hi - lo) / N;
        for (var i = 0; i <= N; i++) {
          var x = lo + step * i, y = fn2(x);
          if (!isFinite(y)) { undef++; if (bad == null) bad = x; }
          else {
            if (prev != null && Math.abs(y - prev) > 1e6 * step) { if (bad == null) bad = x; }
            prev = y;
          }
        }
        var good = undef === 0 && bad == null;
        var head = document.createElement('div');
        head.className = 'lval no';
        var tag = document.createElement('span');
        tag.className = 'lnone';
        tag.textContent = good ? w('cIvYes') : w('cIvNo');
        head.appendChild(tag);
        WK.res.appendChild(head);
        if (bad != null) wRow(w('brk'), 'x \\approx ' + xTex(bad));
        var s1 = wStep(w('s5'), 'x \\in \\left[' + xTex(lo) + ', ' + xTex(hi) + '\\right]');
        wNote(s1, w('s5n'));
        var s2 = wStep(w('s4'), '', good ? 'ok' : 'bad');
        wNote(s2, good ? w('cIvYes') : w('cIvNo'));
        var s3 = wStep('', '');
        s3.remove();
        var note = document.createElement('p');
        note.className = 'snote';
        wRich(note, w('ivNote'));
        WK.steps.appendChild(note);
      }
    }
  };

  /* ---------------------------------------------------------- 6. asymptotes */
  /* every sign change of a denominator over a window, narrowed by bisection: cheap,
     and good enough to name a vertical asymptote without a symbolic solver */
  function rootsIn(g, lo, hi) {
    var out = [], N = 2400, step = (hi - lo) / N, x, a, b, fa, fb, k, mid, fm;
    for (var i = 0; i < N; i++) {
      a = lo + step * i; b = a + step;
      fa = g(a); fb = g(b);
      if (!isFinite(fa) || !isFinite(fb)) continue;
      if (fa === 0) { out.push(a); continue; }
      if (fa * fb > 0) continue;
      for (k = 0; k < 60; k++) {
        mid = (a + b) / 2; fm = g(mid);
        if (!isFinite(fm)) break;
        if (fa * fm <= 0) { b = mid; fb = fm; } else { a = mid; fa = fm; }
      }
      out.push((a + b) / 2);
    }
    var uniq = [];
    for (var j = 0; j < out.length; j++) {
      var dup = false;
      for (var u = 0; u < uniq.length; u++) if (Math.abs(uniq[u] - out[j]) < 1e-4) { dup = true; break; }
      if (!dup) uniq.push(out[j]);
    }
    return uniq;
  }
  function snapNum(v) {
    if (!isFinite(v)) return v;
    for (var q = 1; q <= 12; q++) {
      var p = Math.round(v * q);
      if (Math.abs(v - p / q) <= 1e-6 * Math.max(1, Math.abs(v))) return p / q;
    }
    return v;
  }
  function poleAt(fn, c) {
    for (var k = 2; k <= 6; k++) {
      var h = Math.pow(10, -k);
      var y = Math.abs(fn(c - h)), z = Math.abs(fn(c + h));
      if (isFinite(y) && y > 1e3) return true;
      if (isFinite(z) && z > 1e3) return true;
    }
    return false;
  }
  WORK.asymptotes = {
    w: {
      ar: { title: 'الخطوط المتقاربة · أدوات · Mathematics — Eto.Edu', h1: 'الخطوط المتقاربة', h1em: 'Where the curve runs off',
        lede: 'اكتب الدالة، وشوف الخطوط الرأسية والأفقية والمائلة اللي المنحنى بيقرب منها.',
        f1: 'f(x) =', ph1: 'مثال: (2x^2+1)/(x-1)',
        tip: 'الخط الرأسي عند قيمة x اللي المقام بيصفّر عندها، والأفقي بيجي من النهاية عند ∞.',
        resH: 'الخطوط', stepsH: 'خطوات الحل', none: 'مفيش خطوط متقاربة', vert: 'رأسي', horiz: 'أفقي', obl: 'مائل',
        s1: 'المقام بيصفّر عند', s1n: 'لو الدالة بتروح لبلا نهاية عند القيمة دي، يبقى عندنا خط رأسي.',
        s1none: 'مفيش مقام بيصفّر، فمفيش خط رأسي',
        s2: 'النهاية لما x يروح لـ ∞ و −∞', s2n: 'لو النهاية طلعت رقم، يبقى الخط الأفقي هو y = الرقم ده.',
        s3: 'لو مفيش خط أفقي، ندور على خط مائل', s3n: 'بنقسم الدالة على x ونجيب النهاية عند ∞، الناتج هو الميل، وبعدين نطرح الميل في x ونجيب النهاية تاني عشان الجزء الثابت.',
        s3none: 'مفيش خط مائل في الحالة دي',
        empty: 'اكتب الدالة الأول.', cant: 'مش قادر أقرا الصورة دي.', bad: 'حصلت مشكلة في الحساب.' },
      en: { title: 'Asymptotes · Tools · Mathematics — Eto.Edu', h1: 'Asymptotes', h1em: 'Where the curve runs off',
        lede: 'Type a function and see the vertical, horizontal and slant lines its curve runs towards.',
        f1: 'f(x) =', ph1: 'e.g. (2x^2+1)/(x-1)',
        tip: 'A vertical line sits where the denominator hits zero, and a horizontal one comes from the limit at infinity.',
        resH: 'The lines', stepsH: 'Worked steps', none: 'No asymptotes', vert: 'vertical', horiz: 'horizontal', obl: 'slant',
        s1: 'The denominator is zero at', s1n: 'If the function runs off to infinity there, that value is a vertical line.',
        s1none: 'No denominator goes to zero, so there is no vertical line',
        s2: 'The limit as x goes to infinity and minus infinity', s2n: 'When that limit settles on a number, the horizontal line is y = that number.',
        s3: 'With no horizontal line, look for a slant one', s3n: 'Divide by x and take the limit at infinity to get the slope, then subtract the slope times x and take the limit again for the intercept.',
        s3none: 'No slant line here',
        empty: 'Type a function first.', cant: 'I cannot read this form.', bad: 'Something went wrong in the working.' }
    },
    run: function (A) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var fn = limCompile(f);
      if (!fn) { WK.err.textContent = w('cant'); return; }
      var vs = [];
      findDens(f).forEach(function (d) {
        var g = limCompile(d);
        if (!g) return;
        rootsIn(g, -14, 14).forEach(function (c) { if (poleAt(fn, c)) vs.push(c); });
      });
      var hs = [], ob = [];
      [1, -1].forEach(function (dir) {
        var j = judge(samples(fn, Infinity, dir));
        if (j.kind === 'value') { hs.push(snapNum(j.v)); return; }
        var jm = judge(samples(function (x) { return fn(x) / x; }, Infinity, dir));
        if (jm.kind === 'value' && Math.abs(jm.v) > 1e-6) {
          /* the slope read off samples is off by a hair, and a hair times x runs away:
             the slope is snapped to the simple number it is before the intercept is
             taken, so the intercept settles instead of drifting with x */
          var m = snapNum(jm.v);
          var jb = judge(samples(function (x) { return fn(x) - m * x; }, Infinity, dir));
          if (jb.kind === 'value') ob.push({ m: m, b: snapNum(jb.v) });
        }
      });
      var uniqH = [];
      hs.forEach(function (k) {
        for (var i = 0; i < uniqH.length; i++) if (Math.abs(uniqH[i] - k) < 1e-6) return;
        uniqH.push(k);
      });
      hs = uniqH;
      var uniqO = [];
      ob.forEach(function (o) {
        for (var i = 0; i < uniqO.length; i++) if (Math.abs(uniqO[i].m - o.m) < 1e-6 && Math.abs(uniqO[i].b - o.b) < 1e-6) return;
        uniqO.push(o);
      });
      ob = uniqO;
      if (!vs.length && !hs.length && !ob.length) {
        wPlain(w('none'));
      } else {
        vs.forEach(function (c) { wRow(w('vert'), 'x = ' + niceVal(c).tex); });
        hs.forEach(function (k) { wRow(w('horiz'), 'y = ' + niceVal(k).tex); });
        ob.forEach(function (o) {
          wRow(w('obl'), 'y = ' + (Math.abs(o.m - 1) < 1e-9 ? '' : niceVal(o.m).tex) + 'x' +
            (o.b >= 0 ? ' + ' : ' - ') + niceVal(Math.abs(o.b)).tex);
        });
      }
      var s1 = wStep(w('s1'), vs.length ? vs.map(function (c) { return 'x = ' + xTex(c); }).join(',\\; ') : '\\text{—}');
      wNote(s1, vs.length ? w('s1n') : w('s1none'));
      var s2 = wStep(w('s2'), hs.length
        ? hs.map(function (k) { return 'y = ' + niceVal(k).tex; }).join(',\\; ')
        : '\\text{—}');
      wNote(s2, w('s2n'));
      if (!hs.length) {
        var s3 = wStep(w('s3'), ob.length
          ? ob.map(function (o) { return 'y = ' + xTex(o.m) + 'x ' + (o.b >= 0 ? '+' : '-') + ' ' + xTex(Math.abs(o.b)); }).join(',\\; ')
          : '\\text{—}');
        wNote(s3, ob.length ? w('s3n') : w('s3none'));
      }
    }
  };


  /* ------------------------------------------------- 7. curve and landmarks */
  /* a small plot drawn into the result card: the curve, both axes, and the
     landmarks are named in the rows underneath */
  function plotSvg(fn) {
    var NS = 'http://www.w3.org/2000/svg';
    var x0 = -6, x1 = 6, N = 260, i, x, y, pts = [], ys = [];
    for (i = 0; i <= N; i++) {
      x = x0 + (x1 - x0) * i / N;
      y = fn(x);
      if (!isFinite(y)) y = NaN;
      pts.push({ x: x, y: y });
      if (isFinite(y)) ys.push(y);
    }
    ys.sort(function (a, b) { return a - b; });
    var lo = ys.length ? ys[Math.floor(ys.length * 0.03)] : -3;
    var hi = ys.length ? ys[Math.floor(ys.length * 0.97)] : 3;
    if (!(hi > lo)) { lo -= 1; hi += 1; }
    var pad = (hi - lo) * 0.14; lo -= pad; hi += pad;
    var W = 360, H = 240;
    function PX(v) { return 18 + (v - x0) / (x1 - x0) * (W - 36); }
    function PY(v) { return H - 18 - (v - lo) / (hi - lo) * (H - 36); }
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('class', 'wplot');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'plot');
    var g = document.createElementNS(NS, 'g');
    g.setAttribute('stroke', '#8A93A3'); g.setAttribute('opacity', '.22'); g.setAttribute('stroke-width', '1');
    for (i = 0; i <= 8; i++) {
      var vx = PX(x0 + (x1 - x0) * i / 8), vy = PY(lo + (hi - lo) * i / 6);
      var l1 = document.createElementNS(NS, 'line');
      l1.setAttribute('x1', vx); l1.setAttribute('y1', 18); l1.setAttribute('x2', vx); l1.setAttribute('y2', H - 18);
      g.appendChild(l1);
      var l2 = document.createElementNS(NS, 'line');
      l2.setAttribute('x1', 18); l2.setAttribute('y1', vy); l2.setAttribute('x2', W - 18); l2.setAttribute('y2', vy);
      g.appendChild(l2);
    }
    svg.appendChild(g);
    var ax = document.createElementNS(NS, 'g');
    ax.setAttribute('stroke', '#20252D'); ax.setAttribute('stroke-width', '1.6'); ax.setAttribute('fill', 'none');
    var xa = document.createElementNS(NS, 'line');
    xa.setAttribute('x1', 18); xa.setAttribute('y1', PY(Math.min(Math.max(0, lo), hi)));
    xa.setAttribute('x2', W - 18); xa.setAttribute('y2', PY(Math.min(Math.max(0, lo), hi)));
    var ya = document.createElementNS(NS, 'line');
    ya.setAttribute('x1', PX(Math.min(Math.max(0, x0), x1))); ya.setAttribute('y1', 18);
    ya.setAttribute('x2', PX(Math.min(Math.max(0, x0), x1))); ya.setAttribute('y2', H - 18);
    ax.appendChild(xa); ax.appendChild(ya);
    svg.appendChild(ax);
    var d = '', open = false;
    for (i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (!isFinite(p.y) || p.y < lo || p.y > hi) { open = false; continue; }
      d += (open ? 'L' : 'M') + PX(p.x).toFixed(1) + ' ' + PY(p.y).toFixed(1) + ' ';
      open = true;
    }
    var path = document.createElementNS(NS, 'path');
    path.setAttribute('d', d.trim());
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', '#2446D6');
    path.setAttribute('stroke-width', '2.6');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    return svg;
  }

  WORK.sketch = {
    w: {
      ar: { title: 'رسم الدالة ومعالمها · أدوات · Mathematics — Eto.Edu', h1: 'رسم الدالة ومعالمها', h1em: 'The curve and its landmarks',
        lede: 'اكتب الدالة، وشوف رسمها وأهم معالمها: الأصفار، والتقاطع مع المحور، والقيم العظمى والصغرى، ونقاط الانعطاف، وفترات التزايد والتناقص.',
        f1: 'f(x) =', ph1: 'مثال: x^3 - 3x',
        tip: 'المعالم بتتحسب من المشتقة الأولى والتانية، والرسم بيوضح مكانها على المنحنى.',
        resH: 'المعالم', stepsH: 'خطوات الحل',
        zeros: 'الأصفار', yint: 'التقاطع مع y', maxp: 'قيمة عظمى', minp: 'قيمة صغرى',
        infl: 'نقطة انعطاف', up: 'بتزيد', down: 'بتنقص', noneF: 'مفيش', bad: 'حصلت مشكلة في الحساب.',
        empty: 'اكتب الدالة الأول.', cant: 'مش قادر أقرا الصورة دي.',
        s1: 'نشتق مرة عشان نلاقي القيم الحرجة', s1n: 'بنحل $f\'(x)=0$، والنقط دي هي المرشحة للقيم العظمى والصغرى.',
        s2: 'نشتق تاني عشان نميّز كل نقطة', s2n: 'لو $f\'\'(x)$ موجبة عند النقطة يبقى صغرى، ولو سالبة يبقى عظمى.',
        s3: 'نشتق تاني ونجيب نقاط الانعطاف', s3n: 'نقاط الانعطاف هي اللي عندها $f\'\'(x)=0$ والتقعر بيتغير حولها.',
        s4: 'نحدد فترات التزايد والتناقص', s4n: 'بين القيم الحرجة بنشوف إشارة المشتقة الأولى: موجبة تزايد، سالبة تناقص.' },
      en: { title: 'Curve and landmarks · Tools · Mathematics — Eto.Edu', h1: 'Curve and landmarks', h1em: 'The curve and its features',
        lede: 'Type a function and see its curve with its zeros, its intercept, its maximum and minimum points, its inflections, and where it rises and falls.',
        f1: 'f(x) =', ph1: 'e.g. x^3 - 3x',
        tip: 'The landmarks come from the first and second derivative, and the plot shows where they sit.',
        resH: 'Landmarks', stepsH: 'Worked steps',
        zeros: 'Zeros', yint: 'y-intercept', maxp: 'Maximum', minp: 'Minimum',
        infl: 'Inflection', up: 'Rising', down: 'Falling', noneF: 'None', bad: 'Something went wrong in the working.',
        empty: 'Type a function first.', cant: 'I cannot read this form.',
        s1: 'Differentiate once for the critical points', s1n: 'Solve $f\'(x)=0$: those are the candidates for maxima and minima.',
        s2: 'Differentiate again to sort each one', s2n: 'A positive $f\'\'$ there means a minimum, a negative one means a maximum.',
        s3: 'Find the inflection points', s3n: 'Inflection points are where $f\'\'$ changes sign.',
        s4: 'Read the rising and falling intervals', s4n: 'Between critical points the sign of the first derivative says rising or falling.' }
    },
    run: function (A) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var fn = limCompile(f);
      if (!fn) { WK.err.textContent = w('cant'); return; }
      WK.res.appendChild(plotSvg(fn));
      WK.res.classList.add('wstack');
      var d1 = nerd(f, 1), d2 = nerd(f, 2);
      var f1 = d1 ? limCompile(d1.s) : null, f2 = d2 ? limCompile(d2.s) : null;
      function rootsClean(g) {
        var out = [];
        rootsIn(g, -12, 12).forEach(function (r) {
          var v = snapNum(r);
          if (Math.abs(v) < 1e-9) v = 0;
          /* a sign change across a pole is not a zero, and the pole is no landmark */
          if (!isFinite(fn(v)) || Math.abs(fn(v)) > 1e5) return;
          for (var i = 0; i < out.length; i++) if (Math.abs(out[i] - v) < 1e-6) return;
          out.push(v);
        });
        return out;
      }
      var zs = rootsClean(fn);
      var crit = f1 ? rootsClean(f1) : [];
      var infl = f2 ? rootsClean(f2) : [];
      var maxs = [], mins = [];
      crit.forEach(function (c) {
        var sec = f2 ? f2(c) : 0;
        if (sec < -1e-6) maxs.push(c); else if (sec > 1e-6) mins.push(c);
      });
      function list(arr) {
        if (!arr.length) return w('noneF');
        return arr.slice(0, 6).map(function (v) { return xTex(v); }).join(',\\; ');
      }
      wRow(w('zeros'), list(zs));
      var y0 = fn(0);
      wRow(w('yint'), isFinite(y0) ? '\\left(0,\\; ' + niceVal(y0).tex + '\\right)' : w('noneF'));
      if (maxs.length) wRow(w('maxp'), maxs.slice(0, 4).map(function (c) { return '\\left(' + xTex(c) + ',\\; ' + niceVal(fn(c)).tex + '\\right)'; }).join(',\\; '));
      if (mins.length) wRow(w('minp'), mins.slice(0, 4).map(function (c) { return '\\left(' + xTex(c) + ',\\; ' + niceVal(fn(c)).tex + '\\right)'; }).join(',\\; '));
      if (infl.length) wRow(w('infl'), infl.slice(0, 4).map(function (c) { return '\\left(' + xTex(c) + ',\\; ' + niceVal(fn(c)).tex + '\\right)'; }).join(',\\; '));
      /* rising and falling between the critical points */
      var bounds = [-Infinity]
        .concat(crit.filter(function (c) { return c > -12 && c < 12; }))
        .concat([Infinity]);
      var up = [], down = [];
      for (var i = 0; i + 1 < bounds.length; i++) {
        var mid = (bounds[i] + bounds[i + 1]) / 2, sgn = f1 ? f1(mid) : 0;
        var seg = texIv(bounds[i], bounds[i + 1], false, false);
        if (sgn > 1e-9) up.push(seg); else if (sgn < -1e-9) down.push(seg);
      }
      if (up.length) wRow(w('up'), up.join('\\; \\cup \\; '));
      if (down.length) wRow(w('down'), down.join('\\; \\cup \\; '));

      var s1 = wStep(w('s1'), d1 ? 'f\'(x) = ' + cleanTex(d1.tex || texOfSrc(d1.s)) : '\\text{—}');
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), d2 ? 'f\'\'(x) = ' + cleanTex(d2.tex || texOfSrc(d2.s)) : '\\text{—}');
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), list(infl));
      wNote(s3, w('s3n'));
      var s4 = wStep(w('s4'), up.length ? up.join('\\; \\cup \\; ') : '\\text{—}', up.length ? 'ok' : '');
      wNote(s4, w('s4n'));
    }
  };

  /* -------------------------------------------------------- 8. domain, range */
  function texIv(a, b, closedA, closedB) {
    var L = isFinite(a) ? (closedA ? '\\left[' : '\\left(') : '\\left(';
    var R = isFinite(b) ? (closedB ? '\\right]' : '\\right)') : '\\right)';
    return L + (isFinite(a) ? xTex(a) : '-\\infty') + ',\\; ' + (isFinite(b) ? xTex(b) : '\\infty') + R;
  }
  WORK.domain = {
    w: {
      ar: { title: 'المجال والمدى · أدوات · Mathematics — Eto.Edu', h1: 'المجال والمدى', h1em: 'What x can be, what y can reach',
        lede: 'اكتب الدالة، وشوف المجال والمدى على صورة فترات: القيم اللي x بياخدها والقيم اللي y بيوصلها.',
        f1: 'f(x) =', ph1: 'مثال: sqrt(x-2)',
        tip: 'المجال بيتمنع عند مقام بيصفّر أو جذر سالب أو لوغاريتم لعدد مش موجب، والمدى من أقل قيمة وأكبر قيمة بتوصلها الدالة.',
        resH: 'المجال والمدى', stepsH: 'خطوات الحل',
        dom: 'المجال', rng: 'المدى', all: 'كل الأعداد الحقيقية', caveat: 'الحساب بعينات على الأعداد الحقيقية، فالفترات مقرّبة لأقرب رقم.',
        empty: 'اكتب الدالة الأول.', cant: 'مش قادر أقرا الصورة دي.',
        s1: 'ندور على القيم اللي الدالة مش معرّفة عندها', s1n: 'المقام اللي بيصفّر، أو الجذر اللي جواه سالب، أو اللوغاريتم اللي جواه مش موجب.',
        s2: 'نشيل القيم دي من الأعداد الحقيقية', s2n: 'اللي فاضل هو المجال.',
        s3: 'نشوف أقل وأكبر قيمة بتوصلها الدالة', s3n: 'بنفحص الدالة على المجال، وبنشوف كمان سلوكها عند الأطراف.',
        s4: 'المدى', s4n: 'من أقل قيمة لأكبر قيمة، مع ∞ لو الدالة بتروح لها.' },
      en: { title: 'Domain and range · Tools · Mathematics — Eto.Edu', h1: 'Domain and range', h1em: 'What x can be, what y can reach',
        lede: 'Type a function and get its domain (the x values it accepts) and its range (the y values it reaches) as intervals.',
        f1: 'f(x) =', ph1: 'e.g. sqrt(x-2)',
        tip: 'The domain stops where a denominator is zero, a root goes negative, or a logarithm is not of a positive number. The range comes from the lowest and highest values it reaches.',
        resH: 'Domain and range', stepsH: 'Worked steps',
        dom: 'Domain', rng: 'Range', all: 'All real numbers', caveat: 'Worked out from samples over the real line, so the ends are rounded.',
        empty: 'Type a function first.', cant: 'I cannot read this form.',
        s1: 'Find where the function is not defined', s1n: 'A denominator at zero, a root of a negative number, a logarithm of something not positive.',
        s2: 'Take those points out of the real line', s2n: 'What is left is the domain.',
        s3: 'Find the lowest and highest values it reaches', s3n: 'We walk the domain and also watch what happens at its ends.',
        s4: 'The range', s4n: 'From the lowest value to the highest, with infinity when it runs off.' }
    },
    run: function (A) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var fn = limCompile(f);
      if (!fn) { WK.err.textContent = w('cant'); return; }
      var lo = -30, hi = 30, N = 6000, step = (hi - lo) / N, i, x, y;
      /* points the denominators kill */
      var excl = [];
      findDens(f).forEach(function (d) {
        var g = limCompile(d);
        if (!g) return;
        rootsIn(g, lo, hi).forEach(function (c) {
          if (!isFinite(fn(c)) || Math.abs(fn(c)) > 1e6 || poleAt(fn, c)) excl.push(snapNum(c));
        });
      });
      /* vertical asymptotes the expression does not spell out as a denominator,
         such as the poles of tan */
      var prevScan = null;
      for (i = 0; i <= N; i++) {
        x = lo + step * i; y = fn(x);
        if (isFinite(y) && Math.abs(y) > 60 && prevScan && Math.abs(prevScan.y) > 60) {
          var bl = prevScan.x, br = x, best = Math.max(Math.abs(prevScan.y), Math.abs(y)), bx = prevScan.x, kk, mx, my;
          for (kk = 1; kk < 24; kk++) {
            mx = bl + (br - bl) * kk / 24; my = fn(mx);
            if (isFinite(my) && Math.abs(my) > best) { best = Math.abs(my); bx = mx; }
          }
          var ratio = best / Math.max(Math.abs(prevScan.y), Math.abs(y));
          var flips = (prevScan.y > 0) !== (y > 0);
          if (ratio > 15 || (flips && ratio > 3)) excl.push(bx);
        }
        prevScan = isFinite(y) ? { x: x, y: y } : null;
      }
      /* stretches where the function is not real at all */
      var runs = [], inRun = false, start = 0;
      for (i = 0; i <= N; i++) {
        x = lo + step * i; y = fn(x);
        if (y === Infinity || y === -Infinity) { excl.push(snapNum(x)); continue; }
        if (!isFinite(y)) { if (!inRun) { inRun = true; start = x; } }
        else if (inRun) { inRun = false; runs.push([start, x]); }
      }
      if (inRun) runs.push([start, hi]);
      excl.sort(function (a, b) { return a - b; });
      var exclClean = [];
      excl.forEach(function (c) {
        var last = exclClean[exclClean.length - 1];
        if (last !== undefined && c - last < 5 * step) {
          /* two hits on the same pole: keep the point it actually blows up at */
          if (Math.abs(fn(c)) > Math.abs(fn(last))) exclClean[exclClean.length - 1] = c;
          return;
        }
        exclClean.push(c);
      });
      excl = exclClean;
      function edge(okX, badX) {
        for (var k = 0; k < 50; k++) {
          var m = (okX + badX) / 2;
          if (isFinite(fn(m))) okX = m; else badX = m;
        }
        return snapNum(okX);
      }
      runs = runs.map(function (r) {
        var a = r[0] <= lo ? -Infinity : edge(r[0] - step, r[0]);
        var b = r[1] >= hi ? Infinity : edge(r[1], r[1] - step);
        return [a, b];
      });
      /* cut both out of the real line */
      var segs = [[-Infinity, Infinity]];
      function cutPoint(list, c) {
        var out = [];
        list.forEach(function (s) {
          if (c <= s[0] || c >= s[1]) { out.push(s); return; }
          if (c - s[0] > 1e-6) out.push([s[0], c]);
          if (s[1] - c > 1e-6) out.push([c, s[1]]);
        });
        return out;
      }
      function cutRun(list, a, b) {
        var out = [];
        list.forEach(function (s) {
          if (b <= s[0] || a >= s[1]) { out.push(s); return; }
          if (a - s[0] > 1e-6) out.push([s[0], a]);
          if (s[1] - b > 1e-6) out.push([b, s[1]]);
        });
        return out;
      }
      runs.forEach(function (r) { segs = cutRun(segs, r[0], r[1]); });
      excl.forEach(function (c) { segs = cutPoint(segs, c); });
      /* an end that runs to the edge of the window is only open if the function
         really stops being real there */
      segs = segs.map(function (s) {
        return [s[0] <= lo ? -Infinity : s[0], s[1] >= hi ? Infinity : s[1]];
      });
      function liveAt(v) { return isFinite(v) && isFinite(fn(v)); }
      function piTex(v) {
        var r = v / Math.PI, q, p;
        for (q = 1; q <= 12; q++) {
          p = Math.round(r * q);
          if (Math.abs(r - p / q) <= 1e-3) {
            var top = p === 1 ? '\\pi' : (p === -1 ? '-\\pi' : p + '\\pi');
            var absTop = Math.abs(p) === 1 ? '\\pi' : Math.abs(p) + '\\pi';
            return q === 1 ? top : (p < 0 ? '-' : '') + '\\frac{' + absTop + '}{' + q + '}';
          }
        }
        return null;
      }
      /* an evenly spaced set of poles a whole number of pi apart is written once */
      var pattern = null;
      if (excl.length >= 3) {
        var gapsOk = true, g0 = excl[1] - excl[0], gk;
        for (gk = 1; gk < excl.length; gk++) {
          if (Math.abs((excl[gk] - excl[gk - 1]) - g0) > 1e-3 * Math.max(1, g0)) gapsOk = false;
        }
        if (gapsOk) {
          var baseX = excl[0];
          excl.forEach(function (c) {
            if (Math.abs(c) < Math.abs(baseX) - 1e-9) baseX = c;
            else if (Math.abs(c) <= Math.abs(baseX) + 1e-9 && c > baseX) baseX = c;
          });
          var baseT = piTex(baseX), perT = piTex(g0);
          if (baseT && perT) pattern = { base: baseT, per: perT };
        }
      }
      var domTex = pattern
        ? 'x \\ne ' + pattern.base + ' + k' + pattern.per
        : (segs.length
          ? segs.map(function (s) { return texIv(s[0], s[1], liveAt(s[0]), liveAt(s[1])); }).join('\\; \\cup \\; ')
          : '\\varnothing');
      wRow(w('dom'), domTex);
      /* the range, read branch by branch: cut the domain at the poles and the
         critical points, and on each piece the function runs from one end value
         to the other. An end at a pole or at infinity is open; an end at a point
         the function really takes is closed. */
      var d1 = nerd(f, 1);
      var f1 = d1 ? limCompile(d1.s) : null;
      var crit = [];
      if (f1) {
        rootsIn(f1, lo, hi).forEach(function (r) {
          var v = snapNum(r);
          if (Math.abs(v) < 1e-9) v = 0;
          for (var k = 0; k < crit.length; k++) { if (Math.abs(crit[k] - v) < 1e-6) return; }
          crit.push(v);
        });
      }
      crit.sort(function (p, q) { return p - q; });
      function endAt(x0, dir) {
        if (!isFinite(x0)) {
          var dirS = x0 < 0 ? -1 : 1;
          var j = judge(samples(fn, Infinity, dirS));
          if (j.kind === 'inf') return { v: j.sign > 0 ? Infinity : -Infinity, open: true };
          if (j.kind === 'value') return { v: snapNum(j.v), open: true };
          if (j.kind === 'undef') {
            /* the samples ran off the top before they settled: it goes to infinity */
            var rows = samples(fn, Infinity, dirS), lastFin = null, kk;
            for (kk = 0; kk < rows.length; kk++) { if (isFinite(rows[kk].y)) lastFin = rows[kk].y; }
            if (lastFin === null) return null;
            return { v: lastFin > 0 ? Infinity : -Infinity, open: true };
          }
          /* oscillating or otherwise undecided: leave this end to the other branches */
          return null;
        }
        var hs = [1e-3, 1e-5, 1e-7, 1e-9], ys = [], k, yy;
        for (k = 0; k < hs.length; k++) { yy = fn(x0 + dir * hs[k]); if (isFinite(yy)) ys.push(yy); }
        if (ys.length >= 3) {
          var first = Math.abs(ys[0]), last = Math.abs(ys[ys.length - 1]);
          if (last > 5 && last > first * 1.3 && last > Math.abs(ys[ys.length - 2])) {
            return { v: ys[ys.length - 1] > 0 ? Infinity : -Infinity, open: true };
          }
        }
        var y0 = fn(x0);
        if (!isFinite(y0)) return ys.length ? { v: snapNum(ys[ys.length - 1]), open: true } : null;
        return { v: snapNum(y0), open: false };
      }
      var branches = [];
      segs.forEach(function (s) {
        var cuts = [s[0]]
          .concat(crit.filter(function (c) { return c > s[0] + 1e-6 && c < s[1] - 1e-6; }))
          .concat([s[1]]);
        for (var k = 0; k + 1 < cuts.length; k++) {
          var vA = endAt(cuts[k], 1), vB = endAt(cuts[k + 1], -1);
          if (!vA || !vB) continue;
          var a = vA.v, b = vB.v, aO = vA.open, bO = vB.open;
          if (a > b) { var t = a; a = b; b = t; var to = aO; aO = bO; bO = to; }
          branches.push({ a: a, b: b, aO: aO, bO: bO });
        }
      });
      branches.sort(function (p, q) { return p.a - q.a; });
      var ivs = [];
      branches.forEach(function (iv) {
        var last = ivs[ivs.length - 1];
        var joins = last && (iv.a < last.b - 1e-9 ||
          (Math.abs(iv.a - last.b) <= 1e-9 && (!last.bO || !iv.aO)));
        if (joins) {
          if (iv.b > last.b + 1e-9) { last.b = iv.b; last.bO = iv.bO; }
          else if (Math.abs(iv.b - last.b) <= 1e-9) { last.bO = last.bO && iv.bO; }
          if (Math.abs(iv.a - last.a) <= 1e-9) last.aO = last.aO && iv.aO;
        } else {
          ivs.push({ a: iv.a, b: iv.b, aO: iv.aO, bO: iv.bO });
        }
      });
      if (!ivs.length) ivs.push({ a: -Infinity, b: Infinity, aO: true, bO: true });
      var rLo = ivs[0].a, rHi = ivs[ivs.length - 1].b;
      var rngTex = ivs.map(function (v) { return texIv(v.a, v.b, !v.aO, !v.bO); }).join('\\; \\cup \\; ');
      wRow(w('rng'), rngTex);
      var s1 = wStep(w('s1'), pattern
        ? 'x = ' + pattern.base + ' + k' + pattern.per
        : (excl.length || runs.length
          ? (excl.map(function (c) { return 'x = ' + xTex(c); }).join(',\\; ') || '\\text{—}')
          : w('all')));
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), domTex);
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'),
        (isFinite(rLo) ? '\\min \\approx ' + xTex(rLo) : '\\min \\to -\\infty') + ',\\; ' +
        (isFinite(rHi) ? '\\max \\approx ' + xTex(rHi) : '\\max \\to \\infty'));
      wNote(s3, w('s3n'));
      var s4 = wStep(w('s4'), rngTex);
      wNote(s4, w('s4n'));
      var note = document.createElement('p');
      note.className = 'snote';
      wRich(note, w('caveat'));
      WK.steps.appendChild(note);
    }
  };

  /* ------------------------------------------------------ 9. even, odd, symmetry */
  WORK.symmetry = {
    w: {
      ar: { title: 'الزوجية والتماثل · أدوات · Mathematics — Eto.Edu', h1: 'الزوجية والتماثل', h1em: 'Even, odd, or neither',
        lede: 'اكتب الدالة، وشوف زوجية ولا فردية ولا ولا، وإيه نوع التماثل اللي عندها.',
        f1: 'f(x) =', ph1: 'مثال: x^3 - x',
        tip: 'بنقارن f(−x) بـ f(x): لو اتساوت يبقى زوجية، ولو طلعت سالبها يبقى فردية.',
        resH: 'الحكم', stepsH: 'خطوات الحل',
        even: 'الدالة زوجية', odd: 'الدالة فردية', neither: 'لا زوجية ولا فردية',
        evenS: 'متماثلة حول محور y', oddS: 'متماثلة حول نقطة الأصل', noneS: 'مفيش تماثل واضح',
        empty: 'اكتب الدالة الأول.', cant: 'مش قادر أقرا الصورة دي.',
        s1: 'نحسب f(−x)', s1n: 'بنعوّض بـ −x بدل x في الدالة.',
        s2: 'نقارن f(−x) بـ f(x)', s2n: 'لو اتساوتا يبقى زوجية، ولو f(−x) = −f(x) يبقى فردية.',
        s3: 'الحكم', s3n: 'من المقارنة بنعرف نوع التماثل.' },
      en: { title: 'Even and odd · Tools · Mathematics — Eto.Edu', h1: 'Even, odd, symmetry', h1em: 'Even, odd, or neither',
        lede: 'Type a function and see whether it is even, odd or neither, and what symmetry it carries.',
        f1: 'f(x) =', ph1: 'e.g. x^3 - x',
        tip: 'Compare f(-x) with f(x): equal means even, the negative of it means odd.',
        resH: 'Verdict', stepsH: 'Worked steps',
        even: 'The function is even', odd: 'The function is odd', neither: 'Neither even nor odd',
        evenS: 'Symmetric about the y axis', oddS: 'Symmetric about the origin', noneS: 'No clear symmetry',
        empty: 'Type a function first.', cant: 'I cannot read this form.',
        s1: 'Work out f(-x)', s1n: 'Put -x wherever x was.',
        s2: 'Compare f(-x) with f(x)', s2n: 'Equal means even; f(-x) = -f(x) means odd.',
        s3: 'The verdict', s3n: 'The comparison names the symmetry.' }
    },
    run: function (A) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var fn = limCompile(f);
      if (!fn) { WK.err.textContent = w('cant'); return; }
      var negTex = texOfSrc(f).replace(/x/g, '\\left(-x\\right)'), even = null, odd = null;
      if (window.nerdamer) {
        try {
          var g = nerdamer(f).sub('x', '(-x)').toString();
          negTex = cleanTex(nerdamer(f).sub('x', '(-x)').toTeX());
          even = nerdamer('(' + g + ')-(' + f + ')').simplify().toString() === '0';
          odd = nerdamer('(' + g + ')+(' + f + ')').simplify().toString() === '0';
        } catch (e) { even = null; }
      }
      if (even == null) {
        even = true; odd = true;
        for (var i = 1; i <= 6; i++) {
          var x = i * 0.37, a = fn(x), b = fn(-x);
          if (!isFinite(a) || !isFinite(b)) continue;
          if (Math.abs(b - a) > 1e-6 * Math.max(1, Math.abs(a))) even = false;
          if (Math.abs(b + a) > 1e-6 * Math.max(1, Math.abs(a))) odd = false;
        }
      }
      var head = document.createElement('div');
      head.className = 'lval no';
      var tag = document.createElement('span');
      tag.className = 'lnone';
      tag.textContent = even ? w('even') : (odd ? w('odd') : w('neither'));
      head.appendChild(tag);
      WK.res.appendChild(head);
      wRowText(w('resH'), even ? w('evenS') : (odd ? w('oddS') : w('noneS')));
      var s1 = wStep(w('s1'), 'f\\left(-x\\right) = ' + negTex);
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), even ? 'f\\left(-x\\right) = f(x)' : (odd ? 'f\\left(-x\\right) = -f(x)' : 'f\\left(-x\\right) \\ne \\pm f(x)'));
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), '', even || odd ? 'ok' : 'bad');
      wNote(s3, even ? w('evenS') : (odd ? w('oddS') : w('noneS')));
    }
  };

  WORK.sketch.def = ['x^3 - 3x', ''];
  WORK.domain.def = ['sqrt(x-2)', ''];
  WORK.symmetry.def = ['x^3 - x', ''];

  /* -------------------------------------------------------------- the wiring */
  function bootWork() {
    var host = document.body.getAttribute('data-tool') ? document.body : document.querySelector('[data-tool]');
    var slug = host ? host.getAttribute('data-tool') : '';
    if (!slug || !WORK[slug]) return;
    WK.slug = slug;
    WK.tool = WORK[slug];
    var ta = $('ta'), tb = $('tb');
    if (!ta) return;
    kpal = $('kpal');
    WK.a = Field(ta);
    WK.b = tb ? Field(tb) : null;
    WK.hasB = !!(tb && tb.offsetParent !== null);
    WK.res = $('tres'); WK.steps = $('tsteps'); WK.err = $('terr'); WK.prev = $('tprev');
    WK.k1 = $('takbtn'); WK.k2 = $('tbkbtn');
    if (WK.prev) WK.prev.hidden = true;
    wireField(WK.a, workRun);
    if (WK.b) wireField(WK.b, workRun);
    if (WK.k1) WK.k1.addEventListener('click', function () {
      if (kpal && !kpal.hidden && activeF === WK.a) { closePal(true); return; }
      openPalFor(WK.k1, WK.a, ROWS);
    });
    if (WK.k2 && WK.b) WK.k2.addEventListener('click', function () {
      if (kpal && !kpal.hidden && activeF === WK.b) { closePal(true); return; }
      openPalFor(WK.k2, WK.b, ROWS);
    });
    var f1 = '', f2 = '';
    try {
      var m1 = /(?:^|[?&#])f=([^&]*)/.exec(location.search + location.hash);
      if (m1) f1 = decodeURIComponent(m1[1].replace(/\+/g, ' '));
      var m2 = /(?:^|[?&#])a=([^&]*)/.exec(location.search + location.hash);
      if (m2) f2 = decodeURIComponent(m2[1].replace(/\+/g, ' '));
    } catch (e) {}
    var def = WK.tool.w.ar;
    WK.a.set(f1 || (WK.tool.def && WK.tool.def[0]) || 'x^3 - 3x');
    if (WK.b && WK.hasB) WK.b.set(f2 || (WK.tool.def && WK.tool.def[1]) || '');
    workPaint();
    document.addEventListener('m101:lang', workPaint);
    if (/[?&]debug/.test(location.search)) {
      window.__WK = { WK: WK, WORK: WORK, judge: judge, samples: samples, limCompile: limCompile,
                      texOfSrc: texOfSrc, clean: clean, atValue: atValue };
    }
  }

  WORK.derivative.def = ['x^3 - 3x', '2'];
  WORK.continuity.def = ['(x^2-1)/(x-1)', '1'];
  WORK.asymptotes.def = ['(2x^2+1)/(x-1)', ''];

  /* ------------------------------------------------ 10. the inverse function */
  WORK.inverse = {
    w: {
      ar: { title: 'الدالة العكسية · أدوات · Mathematics — Eto.Edu', h1: 'الدالة العكسية', h1em: 'The inverse function',
        lede: 'اكتب الدالة، ونطلع لك الدالة العكسية f⁻¹ خطوة بخطوة، ونقول لك كمان هل الدالة عكسية أصلًا ولا لأ.',
        f1: 'f(x) =', ph1: 'مثال: 2x + 3',
        tip: 'بنكتب y = f(x)، وبعدين نبدّل x و y، وبعدين نحل المعادلة في y عشان نطلع f⁻¹(x).',
        resH: 'النتيجة', stepsH: 'خطوات الحل',
        invH: 'f⁻¹(x)', oneH: 'واحدة-لواحد؟', chkH: 'التحقق',
        yes: 'آه، الدالة واحدة-لواحد فليها عكس', no: 'لأ، مش واحدة-لواحد على مجالها',
        up: 'بتزيد على مجالها، يبقى ليها عكس', down: 'بتنقص على مجالها، يبقى ليها عكس',
        two: 'ليها فرعين، فالعكس مش دالة إلا على فرع واحد',
        ok: 'f(f⁻¹(x)) = x', noChk: 'التحقق اتعمل على عينة أرقام.',
        empty: 'اكتب الدالة الأول.', cant: 'مش قادر أقرا الصورة دي.',
        noInv: 'مش لاقي صورة جبرية للعكس هنا، جرّب دالة أبسط.',
        s1: 'نكتب y = f(x)', s1n: 'بنسمّي ناتج الدالة y.',
        s2: 'نبدّل x و y', s2n: 'العكس بياخد المخرجات ويرجّعها مدخلات.',
        s3: 'نحل المعادلة في y', s3n: 'بنعزل y لوحدها في طرف.',
        s4: 'نكتب f⁻¹(x)', s4n: 'بعد ما نعزل y، بنسمّيها f⁻¹(x).' },
      en: { title: 'The inverse function · Tools · Mathematics — Eto.Edu', h1: 'The inverse function', h1em: 'f⁻¹ step by step',
        lede: 'Type a function and get its inverse f⁻¹ step by step, plus whether the function is one-to-one at all.',
        f1: 'f(x) =', ph1: 'e.g. 2x + 3',
        tip: 'Write y = f(x), swap x and y, then solve for y to get f⁻¹(x).',
        resH: 'Result', stepsH: 'Worked steps',
        invH: 'f⁻¹(x)', oneH: 'One-to-one?', chkH: 'Check',
        yes: 'Yes, it is one-to-one, so it has an inverse', no: 'No, it is not one-to-one on its domain',
        up: 'Rising on its domain, so it has an inverse', down: 'Falling on its domain, so it has an inverse',
        two: 'It has two branches, so the inverse is a function only on one branch',
        ok: 'f(f⁻¹(x)) = x', noChk: 'Checked on a sample of numbers.',
        empty: 'Type a function first.', cant: 'I cannot read this form.',
        noInv: 'I cannot find a closed form for the inverse here. Try a simpler function.',
        s1: 'Write y = f(x)', s1n: 'Name the output y.',
        s2: 'Swap x and y', s2n: 'The inverse sends outputs back to inputs.',
        s3: 'Solve for y', s3n: 'Get y alone on one side.',
        s4: 'Write f⁻¹(x)', s4n: 'Once y is alone, name it f⁻¹(x).' }
    },
    run: function (A) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var fn = limCompile(f);
      if (!fn) { WK.err.textContent = w('cant'); return; }
      /* is it one-to-one? the sign of the derivative has to keep one sign */
      var d1 = nerd(f, 1), f1 = d1 ? limCompile(d1.s) : null;
      var mono = null, i, xx, dv, pos = 0, neg = 0, bad = 0;
      if (f1) {
        for (i = 0; i < 40; i++) {
          xx = -10 + 20 * i / 39; dv = f1(xx);
          if (!isFinite(dv) || !isFinite(fn(xx))) { bad++; continue; }
          if (dv > 1e-9) pos++; else if (dv < -1e-9) neg++;
        }
        if (!bad && pos && !neg) mono = 'up';
        else if (!bad && neg && !pos) mono = 'down';
      }
      /* the algebraic inverse: solve y = f(x) for x, then rename y to x */
      var parts = [], flat = f.replace(/\s+/g, '');
      try {
        var str = nerdamer.solve('y=(' + f + ')', 'x').toString();
        if (str.charAt(0) === '[') str = str.slice(1, -1);
        var depth = 0, cur = '', k, ch;
        for (k = 0; k < str.length; k++) {
          ch = str.charAt(k);
          if (ch === '(' || ch === '[') depth++;
          if (ch === ')' || ch === ']') depth--;
          if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; continue; }
          cur += ch;
        }
        if (cur) parts.push(cur);
        parts = parts.filter(function (p) { return /y/.test(p); });
      } catch (e) { parts = []; }
      var patTex = null, patSrc = null;
      if (!parts.length) {
        var em = /^e\^\(?(-?[0-9.]*)\*?x\)?$/.exec(flat);
        if (em) {
          var kk = em[1] === '' ? 1 : (em[1] === '-' ? -1 : parseFloat(em[1]));
          if (kk === 1) { patTex = '\\ln x'; patSrc = 'ln(x)'; }
          else if (kk === -1) { patTex = '-\\ln x'; patSrc = '-ln(x)'; }
          else { patTex = '\\frac{\\ln x}{' + kk + '}'; patSrc = 'ln(x)/(' + kk + ')'; }
        } else if (/^([0-9.]+)\^x$/.test(flat)) {
          var baseA = flat.split('^')[0];
          patTex = '\\frac{\\ln x}{\\ln ' + baseA + '}';
          patSrc = 'ln(x)/ln(' + baseA + ')';
        } else if (flat === 'ln(x)') {
          patTex = 'e^{x}'; patSrc = 'e^x';
        } else if (flat === 'log(x)') {
          patTex = '10^{x}'; patSrc = '10^x';
        }
      }
      function invTexOf(p) {
        try { return cleanTex(nerdamer(p).sub('y', 'x').toTeX()); } catch (e) { return null; }
      }
      var invTex = patTex, invSrc = patSrc;
      if (parts.length === 1) { invTex = invTexOf(parts[0]); invSrc = parts[0]; }
      else if (parts.length === 2) {
        var a = parts[0].replace(/^-/, ''), b = parts[1].replace(/^-/, '');
        if (a === b) { invTex = '\\pm ' + invTexOf(a); invSrc = parts[1]; }
        else { invTex = invTexOf(parts[0]); invSrc = parts[0]; }
      }
      /* the verdict */
      var head = document.createElement('div');
      head.className = 'lval no';
      var tag = document.createElement('span');
      tag.className = 'lnone';
      tag.textContent = parts.length === 2 ? w('two') : (mono ? (mono === 'up' ? w('up') : w('down')) : w('no'));
      head.appendChild(tag);
      WK.res.appendChild(head);
      if (invTex) wRow(w('invH'), 'f^{-1}(x) = ' + invTex);
      else wRowText(w('invH'), w('noInv'));
      if (invTex && invSrc) {
        var invFn = limCompile(invSrc.replace(/y/g, 'x'));
        if (invFn) {
          var good = 0, tot = 0, t;
          for (t = 1; t <= 6; t++) {
            var xv = t * 0.7, back = invFn(xv);
            if (!isFinite(back) || !isFinite(fn(back))) continue;
            tot++;
            if (Math.abs(fn(back) - xv) < 1e-6 * Math.max(1, Math.abs(xv))) good++;
          }
          if (tot && good === tot) wRowText(w('chkH'), w('ok'));
          else if (tot) wRowText(w('chkH'), w('noChk'));
        }
      }
      var s1 = wStep(w('s1'), 'y = ' + texOfSrc(f));
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), 'x = ' + texOfSrc(f).replace(/x/g, 'y'));
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), invSrc ? 'y = ' + invTex : '\\text{—}', invSrc ? 'ok' : 'bad');
      wNote(s3, w('s3n'));
      var s4 = wStep(w('s4'), invTex ? 'f^{-1}(x) = ' + invTex : '\\text{—}');
      wNote(s4, w('s4n'));
    }
  };
  WORK.inverse.def = ['2x + 3', ''];

  /* ------------------------------------------- 11. exponents and logarithms */
  WORK.expolog = {
    w: {
      ar: { title: 'الأسس واللوغاريتمات · أدوات · Mathematics — Eto.Edu', h1: 'الأسس واللوغاريتمات', h1em: 'Exponents and logarithms',
        lede: 'اكتب تعبير فيه لوغاريتم أو أس، ونبسّطه بقوانين اللوغاريتمات، أو اكتب معادلة ونجيب الحل.',
        f1: 'التعبير', ph1: 'مثال: log(8x)',
        tip: 'قوانين اللوغاريتم بتحوّل الضرب لجمع، والقسمة لطرح، والأس لمضاعف — في الاتجاهين.',
        resH: 'الناتج', stepsH: 'خطوات الحل',
        origH: 'الأصل', simp: 'بعد التبسيط', chkH: 'التحقق', solH: 'الحل',
        same: 'مطابق عدديًا للأصل', diff: 'مش مطابق، راجع الصورة.',
        empty: 'اكتب تعبير الأول.', cant: 'مش قادر أقرا الصورة دي.',
        noSol: 'مش لاقي حل بالطريقة دي.',
        s1: 'نكتب التعبير', s1n: 'ده اللي كتبته بالظبط.',
        s2: 'نطبّق قوانين اللوغاريتمات', s2n: 'الضرب بيتحول لجمع، والقسمة لطرح، والأس بيطلع مضاعف قدام اللوغاريتم.',
        s3: 'نكتب الناتج', s3n: 'بعد ما نطبّق القوانين ونبسّط اللي ينفع يتبسّط.',
        s4: 'نتحقق عدديًا', s4n: 'بنقارن قيمة الأصل وقيمة الناتج على كام رقم؛ لو اتساووا يبقى التبسيط صح.' },
      en: { title: 'Exponents and logarithms · Tools · Mathematics — Eto.Edu', h1: 'Exponents and logarithms', h1em: 'Rules in both directions',
        lede: 'Type an expression with a log or an exponent and get it rewritten by the log rules, or type an equation and get the solution.',
        f1: 'Expression', ph1: 'e.g. log(8x)',
        tip: 'The log rules turn a product into a sum, a quotient into a difference and a power into a factor, in both directions.',
        resH: 'Result', stepsH: 'Worked steps',
        origH: 'Original', simp: 'Simplified', chkH: 'Check', solH: 'Solution',
        same: 'Matches the original numerically', diff: 'Does not match, check the form.',
        empty: 'Type an expression first.', cant: 'I cannot read this form.',
        noSol: 'No solution came out this way.',
        s1: 'Write the expression', s1n: 'This is exactly what you typed.',
        s2: 'Apply the log rules', s2n: 'A product becomes a sum, a quotient becomes a difference, and a power comes out as a factor in front of the log.',
        s3: 'Write the result', s3n: 'After applying the rules, simplified as far as it goes.',
        s4: 'Check it numerically', s4n: 'Compare the original and the result on a few numbers; equal means the rewrite is right.' }
    },
    run: function (A) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var eq = f.indexOf('=') > -1;
      /* ---- an equation: solve it for x ---- */
      if (eq) {
        var sols = [];
        try {
          var str = nerdamer.solve(f, 'x').toString();
          if (str.charAt(0) === '[') str = str.slice(1, -1);
          sols = str.split(',').filter(function (p) { return p.trim() !== ''; });
        } catch (e) { sols = []; }
        if (!sols.length) { WK.err.textContent = w('noSol'); return; }
        wRow(w('solH'), 'x = ' + sols.map(function (p) {
          try { return cleanTex(nerdamer(p).toTeX()); } catch (e) { return p; }
        }).join(',\\; '));
        var s1 = wStep(w('s1'), texOfSrc(f.replace('=', '\\;=\\;')));
        wNote(s1, w('s1n'));
        var s2 = wStep(w('s2'), '\\log\\left(\\text{الطرفين}\\right)');
        wNote(s2, w('s2n'));
        var s3 = wStep(w('s3'), 'x = ' + sols.map(function (p) {
          try { return cleanTex(nerdamer(p).toTeX()); } catch (e) { return p; }
        }).join(',\\; '), 'ok');
        wNote(s3, w('s3n'));
        /* put each root back into the equation */
        var lhs = f.split('=')[0], rhs = f.split('=').slice(1).join('=');
        var g1 = limCompile(lhs), g2 = limCompile(rhs);
        if (g1 && g2) {
          var okAll = true;
          sols.slice(0, 4).forEach(function (p) {
            var v = parseFloat(p);
            if (!isFinite(v)) return;
            var a1 = g1(v), a2 = g2(v);
            if (!isFinite(a1) || !isFinite(a2) || Math.abs(a1 - a2) > 1e-6 * Math.max(1, Math.abs(a2))) okAll = false;
          });
          var s4 = wStep(w('s4'), '', okAll ? 'ok' : 'bad');
          wNote(s4, w('s4n'));
        }
        return;
      }
      /* ---- an expression: rewrite it with the log rules ---- */
      var parsed = null;
      try { parsed = math.parse(f); } catch (e) { parsed = null; }
      if (!parsed) { WK.err.textContent = w('cant'); return; }
      function isLog(node) {
        /* clean() already turned log into log10, so every log name counts */
        return node.type === 'FunctionNode' && node.fn && /^(log|log10|log2|ln)$/.test(node.fn.name);
      }
      function unwrap(node) {
        while (node.type === 'ParenthesisNode') node = node.content;
        return node;
      }
      /* the log of a node, split as far as the rules go */
      function logOf(node) {
        node = unwrap(node);
        if (node.type === 'OperatorNode' && node.op === '*') {
          return node.args.map(function (a) { return logOf(a); }).join(' + ');
        }
        if (node.type === 'OperatorNode' && node.op === '/') {
          return logOf(node.args[0]) + ' - ' + logOf(node.args[1]);
        }
        if (node.type === 'OperatorNode' && node.op === '^') {
          var e = unwrap(node.args[1]);
          var n = e.type === 'ConstantNode' ? String(e.value) : '(' + e.toString() + ')';
          return n + '*log(' + unwrap(node.args[0]).toString() + ')';
        }
        return 'log(' + node.toString() + ')';
      }
      function expand(node) {
        node = unwrap(node);
        if (isLog(node)) {
          var args = node.args;
          if (args.length === 2) return 'log(' + args[0].toString() + ')/log(' + args[1].toString() + ')';
          return logOf(args[0]);
        }
        if (node.type === 'OperatorNode') {
          return '(' + node.args.map(expand).join(' ' + node.op + ' ') + ')';
        }
        return node.toString();
      }
      var expanded = expand(parsed), simplified = expanded;
      /* every symbol gets a value, so an expression with y in it can still be checked */
      var syms = {};
      parsed.traverse(function (n, path, parent) {
        if (n.isSymbolNode && !(parent && parent.isFunctionNode && parent.fn === n)) syms[n.name] = true;
      });
      var scope = {}, extra = 2.3, sym;
      for (sym in syms) {
        if (sym === 'x') continue;
        if (sym === 'e' || sym === 'pi') continue;
        scope[sym] = extra; extra += 0.7;
      }
      var c0 = null, cs = null;
      try { c0 = math.compile(clean(f)); } catch (e) { c0 = null; }
      try { cs = math.compile(clean(simplified)); } catch (e) { cs = null; }
      var same = false, tested = 0, sameN = 0;
      if (c0 && cs) {
        [0.4, 1.3, 2.2, 3.7, 5.1, 0.8].forEach(function (v) {
          var sc = {}, key;
          for (key in scope) sc[key] = scope[key];
          sc.x = v;
          var a, b2;
          try { a = c0.evaluate(sc); } catch (e) { return; }
          try { b2 = cs.evaluate(sc); } catch (e) { return; }
          if (typeof a !== 'number' || typeof b2 !== 'number') return;
          if (!isFinite(a) || !isFinite(b2)) return;
          tested++;
          if (Math.abs(a - b2) <= 1e-6 * Math.max(1, Math.abs(a))) sameN++;
        });
        same = tested > 0 && sameN === tested;
      }
      var head = document.createElement('div');
      head.className = 'lval no';
      var tag = document.createElement('span');
      tag.className = 'lnone';
      tag.textContent = same ? w('same') : w('diff');
      head.appendChild(tag);
      WK.res.appendChild(head);
      wRow(w('simp'), texOfSrc(simplified));
      var s1 = wStep(w('s1'), texOfSrc(f));
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), texOfSrc(expanded));
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), texOfSrc(simplified), same ? 'ok' : 'bad');
      wNote(s3, w('s3n'));
      var s4 = wStep(w('s4'), '', same ? 'ok' : 'bad');
      wNote(s4, w('s4n'));
    }
  };
  WORK.expolog.def = ['log(8x)', ''];

  /* --------------------------------- 12. trig equations and identities */
  WORK.trig = {
    w: {
      ar: { title: 'المعادلات والمتطابقات المثلثية · أدوات · Mathematics — Eto.Edu', h1: 'المعادلات والمتطابقات المثلثية', h1em: 'Trig equations and identities',
        lede: 'اكتب معادلة مثلثية ونجيب حلولها في أول دورة كاملة، والحل العام، أو اكتب متطابقة ونتأكد إنها صح.',
        f1: 'المعادلة', ph1: 'مثال: 2sin(x) - 1 = 0',
        tip: 'بنحل في sin و cos الأول، وبعدين نطلع كل الحلول في الفترة، والحل العام بزيادة دورة الدالة.',
        resH: 'الحل', stepsH: 'خطوات الحل',
        solH: 'الحلول', perH: 'الفترة', genH: 'الحل العام', idH: 'الحكم',
        ident: 'دي متطابقة: صح لكل قيم x', notIdent: 'مش متطابقة',
        none: 'مفيش حلول في الفترة دي', noneGen: 'مفيش حل',
        empty: 'اكتب المعادلة الأول.', cant: 'مش قادر أقرا الصورة دي.',
        s1: 'ننقل كل حاجة في طرف واحد', s1n: 'بنكتب المعادلة على صورة دالة بتساوي صفر.',
        s2: 'ندور على الحلول في أول دورة', s2n: 'بنفحص إشارة الدالة وبنحصر مكان كل صفر.',
        s3: 'نكتب الحل العام', s3n: 'كل حل بيتكرر بعد دورة الدالة: الدورة الكاملة للـ sin و cos، ونصها للـ tan.',
        s4: 'نتحقق بالتعويض', s4n: 'بنعوّض بالحل في المعادلة الأصلية ونتأكد إن الطرفين بيتساووا.' },
      en: { title: 'Trig equations and identities · Tools · Mathematics — Eto.Edu', h1: 'Trig equations and identities', h1em: 'Solve, then generalise',
        lede: 'Type a trig equation to get its solutions over one full turn and the general solution, or type an identity and check it.',
        f1: 'Equation', ph1: 'e.g. 2sin(x) - 1 = 0',
        tip: 'Solve for sin and cos first, then list every solution in the interval and add one turn for the general form.',
        resH: 'Solution', stepsH: 'Worked steps',
        solH: 'Solutions', perH: 'Interval', genH: 'General solution', idH: 'Verdict',
        ident: 'This is an identity: true for every x', notIdent: 'Not an identity',
        none: 'No solutions in this interval', noneGen: 'No solution',
        empty: 'Type an equation first.', cant: 'I cannot read this form.',
        s1: 'Move everything to one side', s1n: 'Write the equation as a function equal to zero.',
        s2: 'Find the solutions in the first turn', s2n: 'Watch the sign of the function and pin down each zero.',
        s3: 'Write the general solution', s3n: 'Each root repeats after one period of the function: a full turn for sin and cos, half a turn for tan.',
        s4: 'Check by substitution', s4n: 'Put the root back into the original equation and confirm both sides agree.' }
    },
    run: function (A) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var eq = f.indexOf('=') > -1;
      var lhs = eq ? f.split('=')[0] : f;
      var rhs = eq ? f.split('=').slice(1).join('=') : '0';
      var g1 = limCompile(lhs), g2 = limCompile(rhs);
      if (!g1 || !g2) { WK.err.textContent = w('cant'); return; }
      function g(x) { return g1(x) - g2(x); }
      var i, x, v, maxAbs = 0, tested = 0, TAU = 2 * Math.PI;
      for (i = 0; i <= 240; i++) {
        x = 0.0137 + i * (2 * TAU) / 240;
        v = g(x);
        if (!isFinite(v)) continue;
        tested++;
        if (Math.abs(v) > maxAbs) maxAbs = Math.abs(v);
      }
      var head = document.createElement('div');
      head.className = 'lval no';
      var tag = document.createElement('span');
      tag.className = 'lnone';
      var isIdent = tested > 100 && maxAbs < 1e-8;
      tag.textContent = isIdent ? w('ident') : (eq ? '' : w('notIdent'));
      if (tag.textContent) head.appendChild(tag);
      if (head.childNodes.length) WK.res.appendChild(head);
      /* ---- the roots in [0, 2pi) ---- */
      var roots = [], N = 3000, prevX = 0, prevY = g(0);
      for (i = 1; i <= N; i++) {
        x = TAU * i / N; v = g(x);
        if (isFinite(prevY) && isFinite(v) && prevY !== 0 && v !== 0 && (prevY > 0) !== (v > 0)) {
          var lo = prevX, hi = x, mid, mv, k;
          for (k = 0; k < 60; k++) {
            mid = (lo + hi) / 2; mv = g(mid);
            if (!isFinite(mv)) break;
            if ((mv > 0) === (prevY > 0)) lo = mid; else hi = mid;
          }
          var r = (lo + hi) / 2;
          if (Math.abs(g(r)) < 1e-6) {
            var dup = false;
            for (k = 0; k < roots.length; k++) if (Math.abs(roots[k] - r) < 1e-6) dup = true;
            if (!dup) roots.push(r);
          }
        }
        prevX = x; prevY = v;
      }
      roots.sort(function (p, q) { return p - q; });
      if (isIdent) {
        var s1 = wStep(w('s1'), texOfSrc(f.replace('=', '\\;=\\;')));
        wNote(s1, w('s1n'));
        var s2 = wStep(w('s2'), '\\text{—}');
        wNote(s2, w('s2n'));
        var s3 = wStep(w('s3'), w('ident'), 'ok');
        wNote(s3, w('s3n'));
        var s4 = wStep(w('s4'), '', 'ok');
        wNote(s4, w('s4n'));
        return;
      }
      wRow(w('perH'), texIv(0, 2 * Math.PI, true, false));
      var solTex = roots.length
        ? roots.map(function (r) { return 'x = ' + xTex(r); }).join(',\\; ')
        : w('none');
      wRow(w('solH'), solTex);
      /* the period: pi if the root repeats after pi, otherwise 2pi */
      var perTex = '2\\pi', perNum = TAU;
      if (roots.length) {
        var piOk = true;
        roots.forEach(function (r) {
          var nxt = g(r + Math.PI);
          if (!isFinite(nxt) || Math.abs(nxt) > 1e-8) piOk = false;
        });
        if (piOk) { perTex = '\\pi'; perNum = Math.PI; }
      }
      var genTex = roots.length
        ? roots.map(function (r) { return 'x = ' + xTex(r) + (perTex === '\\pi' ? ' + k\\pi' : ' + 2k\\pi'); }).join(',\\; ')
        : w('noneGen');
      wRow(w('genH'), genTex);
      var s1 = wStep(w('s1'), texOfSrc(lhs) + ' = ' + texOfSrc(rhs));
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), solTex);
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), genTex, roots.length ? 'ok' : 'bad');
      wNote(s3, w('s3n'));
      var okAll = roots.length > 0;
      roots.slice(0, 6).forEach(function (r) {
        var a = g1(r), b = g2(r);
        if (!isFinite(a) || !isFinite(b) || Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(b))) okAll = false;
      });
      var s4 = wStep(w('s4'), '', okAll ? 'ok' : 'bad');
      wNote(s4, w('s4n'));
    }
  };
  WORK.trig.def = ['2sin(x) - 1 = 0', ''];

  /* -------------------------------------------------- 13. L'Hopital, step by step */
  WORK.lhopital = {
    w: {
      ar: { title: 'قاعدة لوبيتال بخطوات · أدوات · Mathematics — Eto.Edu', h1: 'قاعدة لوبيتال بخطوات', h1em: "L'Hôpital, step by step",
        lede: 'اكتب الكسر والنقطة، ونشوف الحالة صفر على صفر ولا ∞ على ∞، ونطبّق لوبيتال خطوة بخطوة لحد ما النهاية تطلع.',
        f1: 'f(x) =', ph1: 'مثال: sin(x)/x', f2: 'النقطة a =', ph2: 'مثال: 0',
        tip: 'لوبيتال بتشتغل لما النهاية تطلع صفر على صفر أو ∞ على ∞: بنشتق البسط والمقام لوحدهم ونعيد النهاية.',
        resH: 'النهاية', stepsH: 'خطوات الحل',
        limH: 'النهاية', formH: 'الحالة', okH: 'قاعدة لوبيتال تنفع هنا', noH: 'مش محتاجة لوبيتال',
        needFrac: 'اكتب الدالة على صورة كسر، زي sin(x)/x.',
        empty: 'اكتب الكسر الأول.', cant: 'مش قادر أقرا الصورة دي.', noLim: 'النهاية مش واضحة بالطريقة دي.',
        s1: 'نجيب النهاية عند النقطة', s1n: 'بنعوّض بالنقطة في البسط والمقام، أو بنشوف سلوكهم عند ∞.',
        s2: 'نطبّق لوبيتال', s2n: 'بنشتق البسط والمقام كل واحد لوحده، وبنعيد النهاية على الكسر الجديد.',
        s3: 'نكرر لو الحالة لسه صفر على صفر', s3n: 'بنفضل نشتق الطرفين لحد ما الحالة تتحدد.',
        s4: 'الناتج النهائي', s4n: 'لما الحالة تتحدد، النهاية هي خارج قسمة الطرفين.' },
      en: { title: "L'Hopital step by step · Tools · Mathematics — Eto.Edu", h1: "L'Hôpital, step by step", h1em: 'Rule applied until the form resolves',
        lede: 'Type the fraction and the point, see whether the form is zero over zero or infinity over infinity, and apply the rule step by step.',
        f1: 'f(x) =', ph1: 'e.g. sin(x)/x', f2: 'Point a =', ph2: 'e.g. 0',
        tip: 'The rule applies when the limit is zero over zero or infinity over infinity: differentiate top and bottom separately, then take the limit again.',
        resH: 'Limit', stepsH: 'Worked steps',
        limH: 'Limit', formH: 'Form', okH: 'The rule applies here', noH: 'No need for the rule',
        needFrac: 'Write the function as a fraction, such as sin(x)/x.',
        empty: 'Type the fraction first.', cant: 'I cannot read this form.', noLim: 'The limit is not clear this way.',
        s1: 'Take the limit at the point', s1n: 'Put the point into the top and the bottom, or watch what they do at infinity.',
        s2: 'Apply the rule', s2n: 'Differentiate the top and the bottom separately and take the limit of the new fraction.',
        s3: 'Repeat while it is still zero over zero', s3n: 'Keep differentiating both sides until the form resolves.',
        s4: 'The final value', s4n: 'Once the form resolves, the limit is the quotient of the two sides.' }
    },
    run: function (A, B) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var fr = splitFrac(f);
      if (!fr) { WK.err.textContent = w('needFrac'); return; }
      var top = fr.n.trim(), bot = fr.d.trim();
      if (!limCompile(clean(top)) || !limCompile(clean(bot))) { WK.err.textContent = w('cant'); return; }
      var aStr = (B || '').replace(/\s+/g, ''), a = 0, atInf = 0;
      if (/^-?(inf|infinity|∞)$/i.test(aStr)) atInf = /^-/.test(aStr) ? -1 : 1;
      else {
        var ga = limCompile((B || '0').trim());
        a = ga ? ga(0) : 0;
        if (!isFinite(a)) { WK.err.textContent = w('cant'); return; }
      }
      function valAt(g) {
        if (atInf) {
          var j = judge(samples(g, Infinity, atInf));
          if (j.kind === 'inf') return { inf: j.sign };
          if (j.kind === 'value') return { v: j.v };
          return { nan: true };
        }
        var y = g(a);
        if (isFinite(y)) return { v: y };
        var l = g(a - 1e-7), r = g(a + 1e-7);
        if (isFinite(l) && isFinite(r) && Math.abs(l - r) < 1e-6 * Math.max(1, Math.abs(l))) return { v: (l + r) / 2 };
        if (isFinite(l) && Math.abs(l) > 1e4) return { inf: l > 0 ? 1 : -1 };
        if (isFinite(r) && Math.abs(r) > 1e4) return { inf: r > 0 ? 1 : -1 };
        return { nan: true };
      }
      function formOf(vt, vb) {
        if (vt.inf && vb.inf) return 'inf';
        if (vt.v != null && vb.v != null && Math.abs(vt.v) < 1e-12 && Math.abs(vb.v) < 1e-12) return 'zero';
        return 'other';
      }
      var cur = { n: top, d: bot }, chain = [], ans = null, k, used = false;
      for (k = 0; k <= 4; k++) {
        var gn = limCompile(clean(cur.n)), gd = limCompile(clean(cur.d));
        if (!gn || !gd) break;
        var vn = valAt(gn), vd = valAt(gd), form = formOf(vn, vd);
        chain.push({ n: cur.n, d: cur.d, form: form, vn: vn, vd: vd });
        if (form === 'zero' || form === 'inf') {
          var dn = nerd(cur.n, 1), dd = nerd(cur.d, 1);
          if (!dn || !dd) break;
          used = true;
          cur = { n: dn.s, d: dd.s };
          continue;
        }
        if (vd.inf) { ans = { v: 0 }; break; }
        if (vn.inf) { ans = { inf: vn.inf * (vd.v < 0 ? -1 : 1) }; break; }
        if (vd.v != null && Math.abs(vd.v) > 1e-12) { ans = { v: vn.v / vd.v }; break; }
        break;
      }
      function limTex(o) {
        if (!o) return '\\text{—}';
        if (o.inf) return o.inf > 0 ? '\\infty' : '-\\infty';
        if (Math.abs(o.v) < 1e-4) return '0';
        return xTex(snapNum(o.v));
      }
      var head = document.createElement('div');
      head.className = 'lval no';
      var tag = document.createElement('span');
      tag.className = 'lnone';
      tag.textContent = used ? w('okH') : w('noH');
      head.appendChild(tag);
      WK.res.appendChild(head);
      wRow(w('limH'), ans ? limTex(ans) : w('noLim'));
      var s1 = wStep(w('s1'), '\\lim_{x \\to ' + (atInf ? (atInf > 0 ? '\\infty' : '-\\infty') : xTex(a)) + '} \\frac{' + texOfSrc(top) + '}{' + texOfSrc(bot) + '}');
      wNote(s1, w('s1n'));
      for (k = 1; k < chain.length; k++) {
        var formTex = chain[k].form === 'zero' ? '\\frac{0}{0}'
          : (chain[k].form === 'inf' ? '\\frac{\\infty}{\\infty}'
          : (chain[k].vn && chain[k].vn.v != null && chain[k].vd && chain[k].vd.v != null
              ? xTex(snapNum(chain[k].vn.v)) + ' \\;/\\; ' + xTex(snapNum(chain[k].vd.v)) : '\\text{—}'));
        var st = wStep(w('s2'), '\\lim \\frac{' + texOfSrc(chain[k].n) + '}{' + texOfSrc(chain[k].d) + '} = ' + formTex);
        wNote(st, w('s2n'));
      }
      if (used) {
        var s3 = wStep(w('s3'), chain.length > 1 ? '\\frac{' + texOfSrc(chain[chain.length - 1].n) + '}{' + texOfSrc(chain[chain.length - 1].d) + '}' : '\\text{—}');
        wNote(s3, w('s3n'));
      }
      var s4 = wStep(w('s4'), ans ? '\\lim = ' + limTex(ans) : w('noLim'), ans ? 'ok' : 'bad');
      wNote(s4, w('s4n'));
    }
  };
  WORK.lhopital.def = ['sin(x)/x', '0'];

  /* --------------------------------------------------- 14. implicit derivative */
  WORK.implicit = {
    w: {
      ar: { title: 'المشتقة الضمنية · أدوات · Mathematics — Eto.Edu', h1: 'المشتقة الضمنية', h1em: 'Implicit differentiation',
        lede: 'اكتب المعادلة اللي فيها x و y، ونطلع لك المشتقة الضمنية، وقيمة الميل عند أي نقطة تحبها.',
        f1: 'المعادلة', ph1: 'مثال: x^2 + y^2 = 25', f2: 'النقطة', ph2: 'مثال: (3, 4)',
        tip: 'بنشتق الطرفين بالنسبة لـ x، وكل مرة نشتق y بنضرب في المشتقة، وبعدين نعزل المشتقة لوحدها.',
        resH: 'النتيجة', stepsH: 'خطوات الحل',
        dyH: 'المشتقة', slopeH: 'الميل عند النقطة', tanH: 'معادلة المماس',
        noEq: 'اكتب المعادلة بعلامة = في النص.', empty: 'اكتب المعادلة الأول.',
        cant: 'مش قادر أقرا الصورة دي.', noDy: 'مش لاقي صورة للمشتقة هنا.',
        s1: 'نشتق الطرفين بالنسبة لـ x', s1n: 'كل حد فيه y بيتضرب في المشتقة، لأن y دالة في x.',
        s2: 'نعزل المشتقة', s2n: 'بنجمع حدود المشتقة في ناحية ونقسم على معاملها.',
        s3: 'نعوّض بالنقطة', s3n: 'بنحط قيمة x و y عند النقطة عشان نطلع الميل عندها.',
        s4: 'معادلة المماس', s4n: 'بالميل والنقطة نكتب معادلة المماس.' },
      en: { title: 'Implicit differentiation · Tools · Mathematics — Eto.Edu', h1: 'Implicit differentiation', h1em: 'dy/dx from an equation',
        lede: 'Type an equation in x and y and get the implicit derivative, plus the slope at any point you name.',
        f1: 'Equation', ph1: 'e.g. x^2 + y^2 = 25', f2: 'Point', ph2: 'e.g. (3, 4)',
        tip: 'Differentiate both sides with respect to x, multiply by the derivative every time y is differentiated, then solve for it.',
        resH: 'Result', stepsH: 'Worked steps',
        dyH: 'Derivative', slopeH: 'Slope at the point', tanH: 'Tangent line',
        noEq: 'Write the equation with an = in it.', empty: 'Type the equation first.',
        cant: 'I cannot read this form.', noDy: 'No closed form for the derivative here.',
        s1: 'Differentiate both sides in x', s1n: 'Every term in y carries the derivative, since y depends on x.',
        s2: 'Solve for the derivative', s2n: 'Collect the derivative terms on one side and divide by their factor.',
        s3: 'Substitute the point', s3n: 'Put the x and y of the point in to get the slope there.',
        s4: 'The tangent line', s4n: 'With the slope and the point, write the tangent.' }
    },
    run: function (A, B) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      if (f.indexOf('=') < 0) { WK.err.textContent = w('noEq'); return; }
      /* math.js reads 6xy as six times one symbol called xy, so split it */
      f = f.replace(/(?<![a-z])xy(?![a-z])/gi, 'x*y');
      var lhs = f.split('=')[0], rhs = f.split('=').slice(1).join('=');
      var F = '(' + lhs + ')-(' + rhs + ')';
      /* spell out implicit products, or nerdamer reads 6xy as one symbol */
      try {
        var Fnode = math.parse(F);
        Fnode.traverse(function (node) { if (node.isOperatorNode && node.implicit) node.implicit = false; });
        F = Fnode.toString();
      } catch (e) {}
      var Fx = null, Fy = null;
      try { Fx = nerdamer('diff(' + F + ',x)').toString(); } catch (e) { Fx = null; }
      try { Fy = nerdamer('diff(' + F + ',y)').toString(); } catch (e) { Fy = null; }
      if (!Fx || !Fy) { WK.err.textContent = w('noDy'); return; }
      var dySrc = '-(' + Fx + ')/(' + Fy + ')', dyTex = texOfSrc(dySrc);
      /* a tidier form only if it agrees with the quotient on sample values */
      try {
        var simpS = nerdamer('simplify(' + dySrc + ')').toString();
        var gA = limCompile(dySrc.replace(/y/g, '2.3')), gB = limCompile(simpS.replace(/y/g, '2.3'));
        if (gA && gB) {
          var agrees = true;
          [0.7, 1.3, 2.1, 3.4].forEach(function (v) {
            var p1 = gA(v), p2 = gB(v);
            if (!isFinite(p1) || !isFinite(p2) || Math.abs(p1 - p2) > 1e-6 * Math.max(1, Math.abs(p1))) agrees = false;
          });
          if (agrees) dyTex = cleanTex(nerdamer(simpS).toTeX());
        }
      } catch (e) {}
      var head = document.createElement('div');
      head.className = 'lval no';
      var tag = document.createElement('span');
      tag.className = 'lnone';
      tag.textContent = 'dy/dx';
      head.appendChild(tag);
      WK.res.appendChild(head);
      wRow(w('dyH'), dyTex ? '\\dfrac{dy}{dx} = ' + dyTex : w('noDy'));
      /* the point, if one was given */
      var nums = (B || '').match(/-?[0-9.]+/g), px = null, py = null, slope = null, tanTex = null;
      if (nums && nums.length >= 2) { px = parseFloat(nums[0]); py = parseFloat(nums[1]); }
      if (px != null) {
        /* Fy still has a y in it: put the point's y in before compiling */
        var gx = limCompile(Fx), gy = limCompile(Fy.replace(/y/g, '(' + py + ')'));
        if (gx && gy) {
          var sFx = gx(px), sFy = gy(px);
          if (isFinite(sFx) && isFinite(sFy) && Math.abs(sFy) > 1e-12) {
            slope = -sFx / sFy;
            wRow(w('slopeH'), xTex(snapNum(slope)));
            var b = py - slope * px;
            tanTex = 'y = ' + xTex(snapNum(slope)) + 'x ' + (b >= 0 ? '+ ' : '- ') + xTex(snapNum(Math.abs(b)));
            wRow(w('tanH'), tanTex);
          }
        }
      }
      var s1 = wStep(w('s1'), texOfSrc(Fx) + ' + \\left(' + texOfSrc(Fy) + '\\right)\\dfrac{dy}{dx} = 0');
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), '\\dfrac{dy}{dx} = -\\frac{' + texOfSrc(Fx) + '}{' + texOfSrc(Fy) + '}');
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), slope != null ? '\\dfrac{dy}{dx}\\Big|_{(' + xTex(px) + ',\\, ' + xTex(py) + ')} = ' + xTex(snapNum(slope)) : '\\text{—}', slope != null ? 'ok' : '');
      wNote(s3, w('s3n'));
      var s4 = wStep(w('s4'), tanTex || '\\text{—}');
      wNote(s4, w('s4n'));
    }
  };
  WORK.implicit.def = ['x^2 + y^2 = 25', '(3, 4)'];

  /* ------------------------------------------------------- 15. tangent and normal */
  WORK.tangent = {
    w: {
      ar: { title: 'المماس والعمودي · أدوات · Mathematics — Eto.Edu', h1: 'المماس والعمودي', h1em: 'Tangent and normal',
        lede: 'اكتب الدالة والنقطة، ونطلع معادلة المماس ومعادلة العمودي عندها، مع الميل ونقطة التماس.',
        f1: 'f(x) =', ph1: 'مثال: x^2', f2: 'عند x =', ph2: 'مثال: 2',
        tip: 'ميل المماس هو قيمة المشتقة عند النقطة، وميل العمودي سالب مقلوبه.',
        resH: 'المماس والعمودي', stepsH: 'خطوات الحل',
        ptH: 'نقطة التماس', mH: 'ميل المماس', tanH: 'المماس', norH: 'العمودي',
        empty: 'اكتب الدالة الأول.', cant: 'مش قادر أقرا الصورة دي.', noA: 'اكتب النقطة كرقم.',
        vert: 'الميل مش معرّف هنا، فالمماس رأسي.',
        s1: 'نشتق الدالة', s1n: 'ميل المماس عند أي نقطة هو قيمة المشتقة عندها.',
        s2: 'نعوّض بالنقطة', s2n: 'بنحسب قيمة الدالة وقيمة المشتقة عند النقطة.',
        s3: 'معادلة المماس', s3n: 'بالميل ونقطة التماس: y − y₀ = m(x − x₀).',
        s4: 'معادلة العمودي', s4n: 'العمودي ميله سالب مقلوب ميل المماس.' },
      en: { title: 'Tangent and normal · Tools · Mathematics — Eto.Edu', h1: 'Tangent and normal', h1em: 'Lines at a point',
        lede: 'Type a function and a point, and get the tangent and the normal there, with the slope and the point of contact.',
        f1: 'f(x) =', ph1: 'e.g. x^2', f2: 'at x =', ph2: 'e.g. 2',
        tip: 'The tangent slope is the derivative at the point, and the normal slope is its negative reciprocal.',
        resH: 'Tangent and normal', stepsH: 'Worked steps',
        ptH: 'Point of contact', mH: 'Tangent slope', tanH: 'Tangent', norH: 'Normal',
        empty: 'Type a function first.', cant: 'I cannot read this form.', noA: 'Write the point as a number.',
        vert: 'The slope is undefined here, so the tangent is vertical.',
        s1: 'Differentiate', s1n: 'The tangent slope at a point is the derivative there.',
        s2: 'Substitute the point', s2n: 'Work out the value of the function and of the derivative at the point.',
        s3: 'The tangent line', s3n: 'From the slope and the point: y minus y0 equals m times x minus x0.',
        s4: 'The normal line', s4n: 'The normal slope is the negative reciprocal of the tangent slope.' }
    },
    run: function (A, B) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var fn = limCompile(f);
      if (!fn) { WK.err.textContent = w('cant'); return; }
      var ga = limCompile((B || '').trim() || '0');
      var a = ga ? ga(0) : 0;
      if (!isFinite(a)) { WK.err.textContent = w('noA'); return; }
      var d1 = nerd(f, 1), f1 = d1 ? limCompile(d1.s) : null;
      var y0 = fn(a), m = f1 ? f1(a) : NaN;
      function lineTex(slope) {
        var b = snapNum(y0 - slope * a), mT = Math.abs(slope) < 1e-12 ? '0' :
          (Math.abs(slope - 1) < 1e-9 ? '' : (Math.abs(slope + 1) < 1e-9 ? '-' : xTex(snapNum(slope))));
        if (Math.abs(slope) < 1e-12) return 'y = ' + xTex(b);
        return 'y = ' + mT + 'x' + (Math.abs(b) < 1e-12 ? '' : (b > 0 ? ' + ' : ' - ') + xTex(Math.abs(b)));
      }
      wRow(w('ptH'), '\\left(' + xTex(a) + ',\\; ' + xTex(snapNum(y0)) + '\\right)');
      wRow(w('mH'), isFinite(m) ? xTex(snapNum(m)) : w('vert'));
      if (isFinite(m)) {
        wRow(w('tanH'), lineTex(m));
        /* a flat tangent means a vertical normal */
        wRow(w('norH'), Math.abs(m) > 1e-12 ? lineTex(-1 / m) : 'x = ' + xTex(a));
      }
      var s1 = wStep(w('s1'), d1 ? "f'(x) = " + cleanTex(d1.tex || texOfSrc(d1.s)) : '\\text{—}');
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), "f(" + xTex(a) + ') = ' + xTex(snapNum(y0)) + ',\\quad ' + "f'(" + xTex(a) + ') = ' + (isFinite(m) ? xTex(snapNum(m)) : '\\text{—}'), isFinite(m) ? 'ok' : 'bad');
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), isFinite(m) ? lineTex(m) : '\\text{—}');
      wNote(s3, w('s3n'));
      var s4 = wStep(w('s4'), !isFinite(m) ? '\\text{—}'
        : (Math.abs(m) > 1e-12 ? lineTex(-1 / m) : 'x = ' + xTex(a)));
      wNote(s4, w('s4n'));
    }
  };
  WORK.tangent.def = ['x^2', '2'];

  /* --------------------------------------------- 19. Taylor and Maclaurin */
  WORK.taylor = {
    w: {
      ar: { title: 'متسلسلة تايلور وماكلورين · أدوات · Mathematics — Eto.Edu', h1: 'متسلسلة تايلور وماكلورين', h1em: 'Taylor and Maclaurin',
        lede: 'اكتب الدالة والنقطة، ونطلع متسلسلة تايلور حولها (وماكلورين عند الصفر) بحدودها ومشتقاتها عند النقطة.',
        f1: 'f(x) =', ph1: 'مثال: sin(x)', f2: 'عند a =', ph2: 'مثال: 0',
        tip: 'الحد العام فيه المشتقة النونية عند النقطة مقسومة على مضروب n، مضروبة في (x − a) أس n.',
        resH: 'المتسلسلة', stepsH: 'خطوات الحل',
        serH: 'المتسلسلة', chkH: 'التحقق', derH: 'المشتقات عند النقطة',
        empty: 'اكتب الدالة الأول.', cant: 'مش قادر أقرا الصورة دي.', noSer: 'مش لاقي المتسلسلة بالطريقة دي.',
        mac: 'ماكلورين (حول الصفر)', tay: 'تايلور',
        s1: 'نجيب المشتقات عند النقطة', s1n: 'بنشتق الدالة مرة ورا مرة وبنعوّض بالنقطة في كل مشتقة.',
        s2: 'نقسم على مضروب كل رتبة', s2n: 'معامل الحد من الرتبة n هو المشتقة عند النقطة على n!.',
        s3: 'نكتب المتسلسلة', s3n: 'بنجمع الحدود من الرتبة صفر لحد آخر رتبة حسبناها.',
        s4: 'نتحقق عدديًا', s4n: 'بنقارن قيمة المتسلسلة بقيمة الدالة قريب من النقطة؛ كل ما نقرب بتتساوى أكتر.' },
      en: { title: 'Taylor and Maclaurin · Tools · Mathematics — Eto.Edu', h1: 'Taylor and Maclaurin', h1em: 'The series at a point',
        lede: 'Type a function and a point, and get the Taylor series about it (Maclaurin at zero) with its terms and derivatives.',
        f1: 'f(x) =', ph1: 'e.g. sin(x)', f2: 'at a =', ph2: 'e.g. 0',
        tip: 'Term n carries the nth derivative at the point over n factorial, times (x - a) to the n.',
        resH: 'Series', stepsH: 'Worked steps',
        serH: 'Series', chkH: 'Check', derH: 'Derivatives at the point',
        empty: 'Type a function first.', cant: 'I cannot read this form.', noSer: 'The series does not come out this way.',
        mac: 'Maclaurin (about zero)', tay: 'Taylor',
        s1: 'Take the derivatives at the point', s1n: 'Differentiate again and again, putting the point into each one.',
        s2: 'Divide by each factorial', s2n: 'The coefficient of term n is the derivative at the point over n!.',
        s3: 'Write the series', s3n: 'Add the terms from order zero up to the last one worked out.',
        s4: 'Check it numerically', s4n: 'Compare the series with the function near the point; the closer you get, the closer they agree.' }
    },
    run: function (A, B) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var fn = limCompile(f);
      if (!fn) { WK.err.textContent = w('cant'); return; }
      var nums = (B || '').match(/-?[0-9.]+/g), a = 0;
      if (nums && nums.length) a = parseFloat(nums[0]);
      if (!isFinite(a)) a = 0;
      var N = 5, k, coef = [], tex = [], ok = true;
      for (k = 0; k <= N; k++) {
        var d = k === 0 ? { s: f, tex: texOfSrc(f) } : nerd(f, k);
        if (!d) { ok = false; break; }
        var g = limCompile(d.s);
        if (!g) { ok = false; break; }
        var v = g(a);
        if (!isFinite(v)) { ok = false; break; }
        coef.push(snapNum(v));
      }
      if (!ok || !coef.length) { WK.err.textContent = w('noSer'); return; }
      var head = document.createElement('div');
      head.className = 'lval no';
      var tag = document.createElement('span');
      tag.className = 'lnone';
      tag.textContent = Math.abs(a) < 1e-12 ? w('mac') : w('tay');
      head.appendChild(tag);
      WK.res.appendChild(head);
      function fact(n) { var r = 1, i; for (i = 2; i <= n; i++) r *= i; return r; }
      var terms = [];
      coef.forEach(function (c, n) {
        if (Math.abs(c) < 1e-12) return;
        var fac = fact(n), coTex;
        if (Math.abs(c - Math.round(c)) < 1e-9) {
          var ci = Math.round(c);
          coTex = ci % fac === 0 ? String(ci / fac)
            : (ci < 0 ? '-' : '') + '\\frac{' + Math.abs(ci) + '}{' + fac + '}';
        } else {
          coTex = xTex(snapNum(c / fac));
        }
        var powTex = n === 0 ? '' : (Math.abs(a) < 1e-12 ? 'x' + (n === 1 ? '' : '^{' + n + '}')
          : '\\left(x ' + (a > 0 ? '- ' + xTex(a) : '+ ' + xTex(Math.abs(a))) + '\\right)' + (n === 1 ? '' : '^{' + n + '}'));
        var lead = n > 0 ? (coTex === '1' ? '' : (coTex === '-1' ? '-' : coTex)) : coTex;
        terms.push(lead + (n === 0 ? '' : powTex));
      });
      var serTex = terms.length ? terms.join(' + ').replace(/\+ -/g, '- ') : '0';
      wRow(w('serH'), 'f(x) \\approx ' + serTex);
      wRow(w('derH'), '\\begin{gathered}' + coef.map(function (c, n) {
        return 'f^{(' + n + ')}\\left(' + xTex(a) + '\\right) = ' + xTex(c);
      }).join(' \\\\ ') + '\\end{gathered}');
      /* the series against the function just next to the point */
      var pv = a + 0.1, sum = 0, agree = false;
      coef.forEach(function (c, n) { sum += c / fact(n) * Math.pow(pv - a, n); });
      if (isFinite(sum) && isFinite(fn(pv))) agree = Math.abs(sum - fn(pv)) < 0.05 * Math.max(1, Math.abs(fn(pv)));
      var dPairs = [];
      coef.forEach(function (c, n) {
        var t = 'f^{(' + n + ')}\\left(' + xTex(a) + '\\right) = ' + xTex(c);
        if (n % 2 === 0) dPairs.push(t); else dPairs[dPairs.length - 1] += ',\\quad ' + t;
      });
      var s1 = wStep(w('s1'), dPairs.length > 1
        ? '\\begin{gathered}' + dPairs.join(' \\\\ ') + '\\end{gathered}' : (dPairs[0] || '\\text{—}'));
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), coef.map(function (c, n) { return n === 0 ? xTex(c) : '\\frac{' + xTex(c) + '}{' + fact(n) + '}'; }).join(',\\; '));
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), 'f(x) \\approx ' + serTex, 'ok');
      wNote(s3, w('s3n'));
      var s4 = wStep(w('s4'), 'f\\left(' + xTex(snapNum(pv)) + '\\right) \\approx ' + xTex(snapNum(sum)), agree ? 'ok' : 'bad');
      wNote(s4, w('s4n'));
    }
  };
  WORK.taylor.def = ['sin(x)', '0'];

  /* ------------------------------------------------ 20. basic integration */
  WORK.integral = {
    w: {
      ar: { title: 'التكامل بقواعد أساسية · أدوات · Mathematics — Eto.Edu', h1: 'التكامل بقواعد أساسية', h1em: 'Basic integration',
        lede: 'اكتب الدالة، ونطلع التكامل غير المحدود بقواعد التكامل الأساسية، ونتحقق منه بالاشتقاق.',
        f1: 'f(x) =', ph1: 'مثال: 3x^2 + 2x',
        tip: 'كل تكامل بنتحقق منه باشتقاق الناتج: لازم نرجع للدالة الأصلية.',
        resH: 'التكامل', stepsH: 'خطوات الحل',
        intH: 'التكامل', chkH: 'التحقق بالاشتقاق',
        empty: 'اكتب الدالة الأول.', cant: 'مش قادر أقرا الصورة دي.', noInt: 'مش لاقي صورة للتكامل بالطريقة دي.',
        okChk: 'مشتقة الناتج هي الدالة الأصلية', badChk: 'مشتقة الناتج مش مطابقة، راجع الصورة.',
        s1: 'نكتب الدالة', s1n: 'دي الدالة اللي بنكاملها.',
        s2: 'نطبّق قواعد التكامل', s2n: 'كل حد بيتكامل لوحده: القوة بتزيد واحد وبنقسم على الأس الجديد.',
        s3: 'نضيف الثابت', s3n: 'التكامل غير المحدود بيفضل فيه ثابت اعتباطي C.',
        s4: 'نتحقق بالاشتقاق', s4n: 'بنشتق الناتج؛ لو رجع للدالة الأصلية يبقى التكامل صح.' },
      en: { title: 'Basic integration · Tools · Mathematics — Eto.Edu', h1: 'Basic integration', h1em: 'Antiderivatives, checked',
        lede: 'Type a function and get its indefinite integral by the basic rules, checked by differentiating it back.',
        f1: 'f(x) =', ph1: 'e.g. 3x^2 + 2x',
        tip: 'Every integral is checked by differentiating the answer: it has to come back to the function.',
        resH: 'Integral', stepsH: 'Worked steps',
        intH: 'Integral', chkH: 'Check by differentiating',
        empty: 'Type a function first.', cant: 'I cannot read this form.', noInt: 'No closed form for the integral here.',
        okChk: 'The derivative of the answer is the function', badChk: 'The derivative does not match, check the form.',
        s1: 'Write the function', s1n: 'This is what is being integrated.',
        s2: 'Apply the rules', s2n: 'Each term is integrated on its own: the power goes up by one and we divide by the new power.',
        s3: 'Add the constant', s3n: 'An indefinite integral always carries an arbitrary constant C.',
        s4: 'Check by differentiating', s4n: 'Differentiate the answer; if it comes back to the function, the integral is right.' }
    },
    run: function (A) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var fn = limCompile(f);
      if (!fn) { WK.err.textContent = w('cant'); return; }
      var anti = null;
      try {
        var r = nerdamer('integrate(' + f + ',x)').toString();
        if (r && !/integrate/.test(r)) anti = r;
      } catch (e) { anti = null; }
      if (!anti) { WK.err.textContent = w('noInt'); return; }
      var cAnti = null, agree = false;
      try { cAnti = math.compile(anti); } catch (e) { cAnti = null; }
      if (cAnti) {
        agree = true;
        [0.4, 1.3, 2.2, 3.1].forEach(function (v) {
          var hi, lo, d, o = fn(v);
          try { hi = cAnti.evaluate({ x: v + 1e-6 }); lo = cAnti.evaluate({ x: v - 1e-6 }); } catch (e) { agree = false; return; }
          if (typeof hi !== 'number' || typeof lo !== 'number') { agree = false; return; }
          d = (hi - lo) / 2e-6;
          if (!isFinite(d) || !isFinite(o) || Math.abs(d - o) > 1e-4 * Math.max(1, Math.abs(o))) agree = false;
        });
      }
      var head = document.createElement('div');
      head.className = 'lval no';
      var tag = document.createElement('span');
      tag.className = 'lnone';
      tag.textContent = agree ? w('okChk') : w('badChk');
      head.appendChild(tag);
      WK.res.appendChild(head);
      var antiTex = cleanTex(nerdamer(anti).toTeX());
      wRow(w('intH'), '\\int ' + texOfSrc(f) + '\\,dx = ' + antiTex + ' + C');
      var s1 = wStep(w('s1'), '\\int ' + texOfSrc(f) + '\\,dx');
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), antiTex);
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), antiTex + ' + C', 'ok');
      wNote(s3, w('s3n'));
      var s4 = wStep(w('s4'), "\\frac{d}{dx}\\left(" + antiTex + '\\right) = ' + texOfSrc(f), agree ? 'ok' : 'bad');
      wNote(s4, w('s4n'));
    }
  };
  WORK.integral.def = ['3x^2 + 2x', ''];

  /* ------------------------------------------- 16. maxima and minima on an interval */
  WORK.extrema = {
    w: {
      ar: { title: 'القيم العظمى والصغرى · أدوات · Mathematics — Eto.Edu', h1: 'القيم العظمى والصغرى', h1em: 'Maxima and minima',
        lede: 'اكتب الدالة والفترة، ونطلع القيم الحرجة والقيمة العظمى والصغرى المطلقة على الفترة، مع مقارنة الأطراف.',
        f1: 'f(x) =', ph1: 'مثال: x^3 - 3x', f2: 'الفترة', ph2: 'مثال: -3, 3',
        tip: 'القيم الحرجة هي اللي المشتقة عندها صفر أو مش موجودة، وبنقارنها بقيم الدالة عند طرفي الفترة.',
        resH: 'النتيجة', stepsH: 'خطوات الحل',
        maxH: 'القيمة العظمى', minH: 'القيمة الصغرى', critH: 'القيم الحرجة', endsH: 'قيم الأطراف',
        empty: 'اكتب الدالة الأول.', cant: 'مش قادر أقرا الصورة دي.', noIv: 'اكتب الفترة برقمين، زي -3, 3.',
        none: 'مفيش',
        s1: 'نشتق ونجيب القيم الحرجة', s1n: 'بنحل المشتقة = صفر، وبناخد اللي جوه الفترة بس.',
        s2: 'نقارن بقيم الأطراف', s2n: 'الدالة ممكن توصل لأكبر أو أصغر قيمة عند طرف الفترة كمان.',
        s3: 'نرتّب القيم', s3n: 'أكبر قيمة هي العظمى المطلقة، وأصغر قيمة هي الصغرى المطلقة.',
        s4: 'النتيجة', s4n: 'العظمى والصغرى المطلقة على الفترة المغلقة.' },
      en: { title: 'Maxima and minima · Tools · Mathematics — Eto.Edu', h1: 'Maxima and minima', h1em: 'Absolute values on an interval',
        lede: 'Type a function and an interval, and get the critical points and the absolute maximum and minimum on the interval, endpoints included.',
        f1: 'f(x) =', ph1: 'e.g. x^3 - 3x', f2: 'Interval', ph2: 'e.g. -3, 3',
        tip: 'Critical points are where the derivative is zero or missing; compare them with the values at the two ends.',
        resH: 'Result', stepsH: 'Worked steps',
        maxH: 'Maximum', minH: 'Minimum', critH: 'Critical points', endsH: 'Values at the ends',
        empty: 'Type a function first.', cant: 'I cannot read this form.', noIv: 'Give the interval as two numbers, such as -3, 3.',
        none: 'None',
        s1: 'Differentiate for the critical points', s1n: 'Solve derivative equals zero, and keep only the points inside the interval.',
        s2: 'Compare with the ends', s2n: 'The largest or smallest value can also sit at an end of the interval.',
        s3: 'Line the values up', s3n: 'The largest is the absolute maximum, the smallest the absolute minimum.',
        s4: 'The result', s4n: 'The absolute maximum and minimum on the closed interval.' }
    },
    run: function (A, B) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var fn = limCompile(f);
      if (!fn) { WK.err.textContent = w('cant'); return; }
      var nums = (B || '').match(/-?[0-9.]+/g);
      if (!nums || nums.length < 2) { WK.err.textContent = w('noIv'); return; }
      var lo = parseFloat(nums[0]), hi = parseFloat(nums[1]);
      if (!(hi > lo)) { var t0 = lo; lo = hi; hi = t0; }
      var d1 = nerd(f, 1), f1 = d1 ? limCompile(d1.s) : null;
      var crit = [];
      if (f1) {
        rootsIn(f1, lo, hi).forEach(function (r) {
          var v = snapNum(r);
          if (v > lo + 1e-9 && v < hi - 1e-9) {
            for (var i = 0; i < crit.length; i++) if (Math.abs(crit[i] - v) < 1e-6) return;
            crit.push(v);
          }
        });
      }
      crit.sort(function (p, q) { return p - q; });
      var pts = [lo].concat(crit).concat([hi]), best = null, worst = null, rows = [];
      pts.forEach(function (x) {
        var y = fn(x);
        if (!isFinite(y)) return;
        rows.push({ x: x, y: y });
        if (!best || y > best.y) best = { x: x, y: y };
        if (!worst || y < worst.y) worst = { x: x, y: y };
      });
      var head = document.createElement('div');
      head.className = 'lval no';
      var tag = document.createElement('span');
      tag.className = 'lnone';
      tag.textContent = best ? w('maxH') + ': ' + niceVal(best.y).txt : w('none');
      head.appendChild(tag);
      WK.res.appendChild(head);
      wRow(w('maxH'), best ? '\\left(' + xTex(best.x) + ',\\; ' + xTex(snapNum(best.y)) + '\\right)' : w('none'));
      wRow(w('minH'), worst ? '\\left(' + xTex(worst.x) + ',\\; ' + xTex(snapNum(worst.y)) + '\\right)' : w('none'));
      wRow(w('critH'), crit.length ? crit.map(function (c) { return 'x = ' + xTex(c); }).join(',\\; ') : w('none'));
      wRow(w('endsH'), 'f\\left(' + xTex(lo) + '\\right) = ' + xTex(snapNum(fn(lo))) + ',\\quad f\\left(' + xTex(hi) + '\\right) = ' + xTex(snapNum(fn(hi))));
      var s1 = wStep(w('s1'), (d1 ? "f'(x) = " + cleanTex(d1.tex || texOfSrc(d1.s)) : '\\text{—}') +
        (crit.length ? ',\\quad x = ' + crit.map(xTex).join(',\\; ') : ''));
      wNote(s1, w('s1n'));
      /* two values to a line, or the list runs off the card at 390 */
      var pairs = [];
      rows.forEach(function (r, i) {
        var t = 'f\\left(' + xTex(r.x) + '\\right) = ' + xTex(snapNum(r.y));
        if (i % 2 === 0) pairs.push(t); else pairs[pairs.length - 1] += ',\\quad ' + t;
      });
      var s2 = wStep(w('s2'), pairs.length > 1
        ? '\\begin{gathered}' + pairs.join(' \\\\ ') + '\\end{gathered}'
        : (pairs[0] || '\\text{—}'));
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), best && worst
        ? '\\max = ' + xTex(snapNum(best.y)) + ',\\quad \\min = ' + xTex(snapNum(worst.y)) : w('none'), best ? 'ok' : 'bad');
      wNote(s3, w('s3n'));
      var s4 = wStep(w('s4'), best
        ? '\\max:\\; \\left(' + xTex(best.x) + ',\\; ' + xTex(snapNum(best.y)) + '\\right),\\quad \\min:\\; \\left(' +
          xTex(worst.x) + ',\\; ' + xTex(snapNum(worst.y)) + '\\right)' : w('none'));
      wNote(s4, w('s4n'));
    }
  };
  WORK.extrema.def = ['x^3 - 3x', '-3, 3'];

  /* ------------------------------------------------- 17. curve sketching */
  WORK.curve = {
    w: {
      ar: { title: 'رسم المنحنى · أدوات · Mathematics — Eto.Edu', h1: 'رسم المنحنى', h1em: 'Curve sketching',
        lede: 'اكتب الدالة، ونطلع التقعر لفوق ولا تحت، ونقاط الانعطاف، وفترات التزايد والتناقص، والخطوط المتقاربة، ونرسم المنحنى.',
        f1: 'f(x) =', ph1: 'مثال: x^3 - 3x',
        tip: 'المشتقة الأولى بتقول تزايد ولا تناقص، والتانية بتقول التقعر لفوق ولا تحت، والانعطاف حيث التقعر بيتغير.',
        resH: 'دراسة المنحنى', stepsH: 'خطوات الحل',
        up: 'بتزيد', down: 'بتنقص', ccUp: 'مقعر لفوق', ccDown: 'مقعر لتحت',
        infl: 'نقاط الانعطاف', vert: 'خط رأسي', horiz: 'خط أفقي', none: 'مفيش',
        empty: 'اكتب الدالة الأول.', cant: 'مش قادر أقرا الصورة دي.',
        s1: 'نشتق مرة', s1n: 'إشارة المشتقة الأولى بتحدد التزايد والتناقص.',
        s2: 'نشتق تاني', s2n: 'إشارة المشتقة التانية بتحدد التقعر: موجبة لفوق، سالبة لتحت.',
        s3: 'نقاط الانعطاف', s3n: 'حيث المشتقة التانية بتساوي صفر والتقعر بيتغير حولها.',
        s4: 'الخطوط المتقاربة', s4n: 'الرأسي عند القيم اللي المقام بيصفّر عندها، والأفقي من النهاية عند ∞.' },
      en: { title: 'Curve sketching · Tools · Mathematics — Eto.Edu', h1: 'Curve sketching', h1em: 'Shape from the derivatives',
        lede: 'Type a function and get its concavity, its inflection points, where it rises and falls, its asymptotes, and its curve.',
        f1: 'f(x) =', ph1: 'e.g. x^3 - 3x',
        tip: 'The first derivative gives rising and falling, the second gives the concavity, and inflections are where the concavity turns.',
        resH: 'The curve', stepsH: 'Worked steps',
        up: 'Rising', down: 'Falling', ccUp: 'Concave up', ccDown: 'Concave down',
        infl: 'Inflection points', vert: 'Vertical', horiz: 'Horizontal', none: 'None',
        empty: 'Type a function first.', cant: 'I cannot read this form.',
        s1: 'Differentiate once', s1n: 'The sign of the first derivative gives rising and falling.',
        s2: 'Differentiate twice', s2n: 'The sign of the second derivative gives the concavity: positive up, negative down.',
        s3: 'The inflection points', s3n: 'Where the second derivative is zero and the concavity turns around it.',
        s4: 'The asymptotes', s4n: 'Vertical where a denominator is zero, horizontal from the limit at infinity.' }
    },
    run: function (A) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      var fn = limCompile(f);
      if (!fn) { WK.err.textContent = w('cant'); return; }
      WK.res.appendChild(plotSvg(fn));
      WK.res.classList.add('wstack');
      var d1 = nerd(f, 1), d2 = nerd(f, 2);
      var f1 = d1 ? limCompile(d1.s) : null, f2 = d2 ? limCompile(d2.s) : null;
      function rootsOf(g) {
        var out = [];
        if (!g) return out;
        rootsIn(g, -12, 12).forEach(function (r) {
          var v = snapNum(r);
          if (Math.abs(v) < 1e-9) v = 0;
          if (!isFinite(fn(v)) || Math.abs(fn(v)) > 1e5) return;
          for (var i = 0; i < out.length; i++) if (Math.abs(out[i] - v) < 1e-6) return;
          out.push(v);
        });
        return out;
      }
      var crit = rootsOf(f1), infl = rootsOf(f2);
      /* the poles split the sign spans too */
      var verts = [];
      findDens(f).forEach(function (d) {
        var g = limCompile(d);
        if (!g) return;
        rootsIn(g, -30, 30).forEach(function (c) {
          if (poleAt(fn, c)) verts.push(snapNum(c));
        });
      });
      function withPoles(list) {
        return list.concat(verts).sort(function (p, q) { return p - q; });
      }
      /* a span that runs off to infinity still needs a finite sample point */
      function probe(sp) {
        if (!isFinite(sp[0])) return sp[1] - 1;
        if (!isFinite(sp[1])) return sp[0] + 1;
        return (sp[0] + sp[1]) / 2;
      }
      function spans(marks) {
        var b = [-Infinity].concat(marks).concat([Infinity]), out = [];
        for (var i = 0; i + 1 < b.length; i++) out.push([b[i], b[i + 1]]);
        return out;
      }
      var up = [], down = [], cu = [], cd = [];
      spans(withPoles(crit)).forEach(function (s) {
        var mid = probe(s), sg = f1 ? f1(mid) : 0;
        if (sg > 1e-9) up.push(texIv(s[0], s[1], false, false));
        else if (sg < -1e-9) down.push(texIv(s[0], s[1], false, false));
      });
      spans(withPoles(infl)).forEach(function (s) {
        var mid = probe(s), sg = f2 ? f2(mid) : 0;
        if (sg > 1e-9) cu.push(texIv(s[0], s[1], false, false));
        else if (sg < -1e-9) cd.push(texIv(s[0], s[1], false, false));
      });
      wRow(w('up'), up.length ? up.join('\\; \\cup \\; ') : w('none'));
      wRow(w('down'), down.length ? down.join('\\; \\cup \\; ') : w('none'));
      wRow(w('ccUp'), cu.length ? cu.join('\\; \\cup \\; ') : w('none'));
      wRow(w('ccDown'), cd.length ? cd.join('\\; \\cup \\; ') : w('none'));
      if (infl.length) wRow(w('infl'), infl.map(function (c) { return '\\left(' + xTex(c) + ',\\; ' + xTex(snapNum(fn(c))) + '\\right)'; }).join(',\\; '));
      /* asymptotes: the vertical ones from the denominators, the horizontal from the ends */
      var hz = [];
      [1, -1].forEach(function (dir) {
        var j = judge(samples(fn, Infinity, dir));
        if (j.kind === 'value') hz.push(Math.abs(j.v) < 1e-4 ? 0 : snapNum(j.v));
      });
      if (verts.length) wRow(w('vert'), verts.map(function (c) { return 'x = ' + xTex(c); }).join(',\\; '));
      hz = hz.filter(function (v, i) { return hz.indexOf(v) === i; });
      if (hz.length) wRow(w('horiz'), hz.map(function (c) { return 'y = ' + xTex(c); }).join(',\\; '));
      var s1 = wStep(w('s1'), d1 ? "f'(x) = " + cleanTex(d1.tex || texOfSrc(d1.s)) : '\\text{—}');
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), d2 ? "f''(x) = " + cleanTex(d2.tex || texOfSrc(d2.s)) : '\\text{—}');
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), infl.length ? infl.map(function (c) { return 'x = ' + xTex(c); }).join(',\\; ') : w('none'), infl.length ? 'ok' : '');
      wNote(s3, w('s3n'));
      var s4 = wStep(w('s4'), (verts.length ? verts.map(function (c) { return 'x = ' + xTex(c); }).join(',\\; ') : w('none')) +
        (hz.length ? ',\\quad ' + hz.map(function (c) { return 'y = ' + xTex(c); }).join(',\\; ') : ''));
      wNote(s4, w('s4n'));
    }
  };
  WORK.curve.def = ['x^3 - 3x', ''];

  /* ---------------------------------------------------- 18. related rates */
  WORK.rates = {
    w: {
      ar: { title: 'المعدلات المرتبطة · أدوات · Mathematics — Eto.Edu', h1: 'المعدلات المرتبطة', h1em: 'Related rates',
        lede: 'اكتب العلاقة بين المتغيرين والمعدل المعطى، ونطلع المعدل المطلوب بقاعدة السلسلة خطوة بخطوة.',
        f1: 'العلاقة', ph1: 'مثال: A = pi*r^2', f2: 'المعدل المعطى', ph2: 'مثال: dr/dt = 2',
        tip: 'بنشتق العلاقة بالنسبة للزمن، فكل متغير بيطلع معاه معدله، وبعدين نعوّض بالمعدل المعطى.',
        resH: 'المعدل المطلوب', stepsH: 'خطوات الحل',
        relH: 'العلاقة', givenH: 'المعدل المعطى', rateH: 'المعدل المطلوب', chkH: 'التحقق',
        noEq: 'اكتب العلاقة بعلامة = في النص.', noRate: 'اكتب المعدل المعطى على صورة dA/dt = رقم.',
        empty: 'اكتب العلاقة الأول.', cant: 'مش قادر أقرا الصورة دي.', noOut: 'مش لاقي المعدل المطلوب بالطريقة دي.',
        s1: 'نشتق الطرفين بالنسبة للزمن', s1n: 'كل متغير بيطلع معاه معدله بالنسبة للزمن بقاعدة السلسلة.',
        s2: 'نكتب المعدل المطلوب بقاعدة السلسلة', s2n: 'المعدل المطلوب = مشتقة العلاقة بالنسبة للمتغير × معدل المتغير المعطى.',
        s3: 'نعوّض بالمعدل المعطى', s3n: 'بنحط قيمة المعدل المعطى في الصورة.',
        s4: 'النتيجة', s4n: 'المعدل المطلوب بدلالة المتغير التاني.' },
      en: { title: 'Related rates · Tools · Mathematics — Eto.Edu', h1: 'Related rates', h1em: 'Rates that move together',
        lede: 'Type the relation between the two quantities and the rate you are given, and get the rate you want by the chain rule.',
        f1: 'Relation', ph1: 'e.g. A = pi*r^2', f2: 'Given rate', ph2: 'e.g. dr/dt = 2',
        tip: 'Differentiate the relation with respect to time, so every variable brings its own rate, then put the given rate in.',
        resH: 'Rate you want', stepsH: 'Worked steps',
        relH: 'Relation', givenH: 'Given rate', rateH: 'Rate you want', chkH: 'Check',
        noEq: 'Write the relation with an = in it.', noRate: 'Write the given rate as dA/dt = a number.',
        empty: 'Type the relation first.', cant: 'I cannot read this form.', noOut: 'The rate does not come out this way.',
        s1: 'Differentiate both sides in time', s1n: 'Every variable brings its own rate of change by the chain rule.',
        s2: 'Write the rate you want by the chain rule', s2n: 'The rate you want is the derivative of the relation times the rate you were given.',
        s3: 'Put the given rate in', s3n: 'Substitute the rate you were given into the expression.',
        s4: 'The result', s4n: 'The rate you want, in terms of the other variable.' }
    },
    run: function (A, B) {
      var f = clean(A);
      if (!f) { WK.err.textContent = w('empty'); return; }
      if (f.indexOf('=') < 0) { WK.err.textContent = w('noEq'); return; }
      var m = /([a-zA-Z])\s*'?\/?\s*d?t?\s*=\s*(-?[0-9.]+)/.exec((B || ''));
      var dm = /d\s*([a-zA-Z])\s*\/\s*dt\s*=\s*(-?[0-9.]+)/.exec((B || '').replace(/\s+/g, ''));
      var givenVar = null, givenVal = null;
      if (dm) { givenVar = dm[1]; givenVal = parseFloat(dm[2]); }
      if (!givenVar) { WK.err.textContent = w('noRate'); return; }
      var lhs = f.split('=')[0], rhs = f.split('=').slice(1).join('=');
      var F = '(' + lhs + ')-(' + rhs + ')';
      try {
        var node = math.parse(F);
        node.traverse(function (n) { if (n.isOperatorNode && n.implicit) n.implicit = false; });
        F = node.toString();
      } catch (e) {}
      var syms = {};
      try {
        math.parse(F).traverse(function (n, p, parent) {
          if (n.isSymbolNode && !(parent && parent.isFunctionNode && parent.fn === n)) syms[n.name] = true;
        });
      } catch (e) {}
      var other = null;
      Object.keys(syms).forEach(function (k) {
        if (k !== givenVar && k !== 'e' && k !== 'pi' && k.length === 1) other = k;
      });
      if (!other) { WK.err.textContent = w('noOut'); return; }
      var Fg = null, Fo = null;
      try { Fg = nerdamer('diff(' + F + ',' + givenVar + ')').toString(); } catch (e) { Fg = null; }
      try { Fo = nerdamer('diff(' + F + ',' + other + ')').toString(); } catch (e) { Fo = null; }
      if (!Fg || !Fo) { WK.err.textContent = w('noOut'); return; }
      var rateSrc = '-(' + Fg + ')*(' + givenVal + ')/(' + Fo + ')', rateTex = texOfSrc(rateSrc);
      /* the chain-rule factor on its own, so the step reads dA/dt = 2 pi r dr/dt */
      var mulSrc = '-(' + Fg + ')/(' + Fo + ')', mulTex = texOfSrc(mulSrc);
      try {
        var spm = nerdamer('simplify(' + mulSrc + ')').toString();
        var gm1 = limCompile(mulSrc.replace(new RegExp('\\b' + givenVar + '\\b', 'g'), '2.3'));
        var gm2 = limCompile(spm.replace(new RegExp('\\b' + givenVar + '\\b', 'g'), '2.3'));
        if (gm1 && gm2) {
          var okm = true;
          [0.7, 1.4, 2.6].forEach(function (v) {
            var q1 = gm1(v), q2 = gm2(v);
            if (!isFinite(q1) || !isFinite(q2) || Math.abs(q1 - q2) > 1e-6 * Math.max(1, Math.abs(q1))) okm = false;
          });
          if (okm) mulTex = cleanTex(nerdamer(spm).toTeX());
        }
      } catch (e) {}
      try {
        var sp = nerdamer('simplify(' + rateSrc + ')').toString();
        var gA = limCompile(rateSrc.replace(new RegExp('\\b' + givenVar + '\\b', 'g'), '2.3'));
        var gB = limCompile(sp.replace(new RegExp('\\b' + givenVar + '\\b', 'g'), '2.3'));
        if (gA && gB) {
          var ok = true;
          [0.7, 1.4, 2.6].forEach(function (v) {
            var p1 = gA(v), p2 = gB(v);
            if (!isFinite(p1) || !isFinite(p2) || Math.abs(p1 - p2) > 1e-6 * Math.max(1, Math.abs(p1))) ok = false;
          });
          if (ok) rateTex = cleanTex(nerdamer(sp).toTeX());
        }
      } catch (e) {}
      wRow(w('relH'), texOfSrc(lhs) + ' = ' + texOfSrc(rhs));
      wRow(w('givenH'), '\\dfrac{d' + givenVar + '}{dt} = ' + xTex(givenVal));
      wRow(w('rateH'), '\\dfrac{d' + other + '}{dt} = ' + rateTex);
      var s1 = wStep(w('s1'), '\\dfrac{d}{dt}\\left(' + texOfSrc(lhs) + '\\right) = \\dfrac{d}{dt}\\left(' + texOfSrc(rhs) + '\\right)');
      wNote(s1, w('s1n'));
      var s2 = wStep(w('s2'), '\\dfrac{d' + other + '}{dt} = ' + mulTex + '\\cdot\\dfrac{d' + givenVar + '}{dt}');
      wNote(s2, w('s2n'));
      var s3 = wStep(w('s3'), '\\dfrac{d' + other + '}{dt} = ' + rateTex, 'ok');
      wNote(s3, w('s3n'));
      var s4 = wStep(w('s4'), '\\dfrac{d' + other + '}{dt} = ' + rateTex);
      wNote(s4, w('s4n'));
    }
  };
  WORK.rates.def = ['A = pi*r^2', 'dr/dt = 2'];

  /* ---------------------------------------------------------------------- boot */
  var lastFn = null;
  /* Each tool has its own page now, so boot wires up whichever tool this page carries
     and nothing else. The analyzer's page has #fx; the solver's page has #sx. */
  function boot() {
    kpal = $('kpal');
    kbd = kpal;

    /* a tool page from the workshop carries data-tool and wires itself */
    if (document.body.getAttribute('data-tool') || document.querySelector('[data-tool]')) { bootWork(); return; }

    fx = $('fx');
    if (fx) {
      inp = fx;
      kbtn = $('kbtn');
      fxprev = $('fxprev');
      canvas = $('cv');
      fxtex = $('fxtex');
      errEl = $('err');
      derivsEl = $('derivs');
      moreEl = $('more');
      if (canvas) ctx = canvas.getContext('2d');
      FA = Field(fx);
      wireField(FA, run);
      if (kbtn) kbtn.addEventListener('click', function () {
        if (kpal && !kpal.hidden && activeF === FA) { closePal(true); return; }
        openPalFor(kbtn, FA, ROWS);
      });
    }

    if ($('lx')) {
      LX.F = Field($('lx'));
      LX.at = Field($('lxat'));
      LX.prev = $('lprev'); LX.sol = $('lsol'); LX.tab = $('ltab'); LX.err = $('lerr'); LX.steps = $('lsteps');
      LX.btn = $('lkbtn'); LX.abtn = $('lakbtn');
      wireField(LX.F, limRun);
      wireField(LX.at, limRun);
      if (LX.btn) LX.btn.addEventListener('click', function () {
        if (kpal && !kpal.hidden && activeF === LX.F) { closePal(true); return; }
        openPalFor(LX.btn, LX.F, ROWS);
      });
      if (LX.abtn) LX.abtn.addEventListener('click', function () {
        if (kpal && !kpal.hidden && activeF === LX.at) { closePal(true); return; }
        openPalFor(LX.abtn, LX.at, ROWS_A);
      });
    }

    if ($('sx')) {
      FS = Field($('sx'));
      SX.prev = $('sxprev'); SX.out = $('solset'); SX.err = $('sxerr'); SX.more = $('smore'); SX.btn = $('skbtn');
      wireField(FS, solveRun);
      if (SX.btn) SX.btn.addEventListener('click', function () {
        if (kpal && !kpal.hidden && activeF === FS) { closePal(true); return; }
        openPalFor(SX.btn, FS, ROWS_S);
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && kpal && !kpal.hidden) closePal(true);
    });
    /* a function can be handed over in the address, so a link can open on the one
       the class is working on: tool-functions.html?f=x^3-3x */
    var fromUrl = '', fromUrlS = '';
    try {
      var m = /(?:^|[?&#])f=([^&]*)/.exec(location.search + location.hash);
      if (m) fromUrl = decodeURIComponent(m[1].replace(/\+/g, ' '));
      var m2 = /(?:^|[?&#])s=([^&]*)/.exec(location.search + location.hash);
      if (m2) fromUrlS = decodeURIComponent(m2[1].replace(/\+/g, ' '));
    } catch (e) {}
    if (FA) setExpr(fromUrl || 'x^3 - 3x');
    if (FS) { FS.set(fromUrlS || 'x^2 - 5x + 6 = 0'); solveRun(); }
    if (LX.F) {
      var fromUrlA = '';
      try {
        var m3 = /(?:^|[?&#])a=([^&]*)/.exec(location.search + location.hash);
        if (m3) fromUrlA = decodeURIComponent(m3[1].replace(/\+/g, ' '));
      } catch (e) {}
      LX.F.set(fromUrl || '(x^2-4)/(x-2)');
      LX.at.set(fromUrlA || '2');
      limRun();
    }

    paint();

    /* the theme pill and the rail both change the page under the canvas */
    if (window.MutationObserver) {
      new MutationObserver(function () { if (lastFn) draw(lastFn); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }
    if (canvas && window.ResizeObserver) {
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
