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
      return out.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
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
      sup.textContent = v;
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
      var re = /\^(-?\d+(?:\.\d+)?|[A-Za-z]|\{[^}]*\}|\([^)]*\))/g, last = 0, m;
      while ((m = re.exec(str))) {
        if (m.index > last) el.appendChild(document.createTextNode(str.slice(last, m.index)));
        var v = m[1].replace(/^[{(]|[})]$/g, '');
        var sup = document.createElement('sup');
        sup.textContent = v;
        el.appendChild(sup);
        last = re.lastIndex;
      }
      if (last < str.length) el.appendChild(document.createTextNode(str.slice(last)));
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
    var re = /\^(-?\d+(?:\.\d+)?|[A-Za-z]|\{[^}]*\}|\([^)]*\))/g, last = 0, m;
    while ((m = re.exec(str))) {
      if (m.index > last) fx.appendChild(document.createTextNode(str.slice(last, m.index)));
      var v = m[1].replace(/^[{(]|[})]$/g, '');
      var sup = document.createElement('sup');
      sup.textContent = v;
      fx.appendChild(sup);
      last = re.lastIndex;
    }
    if (last < str.length) fx.appendChild(document.createTextNode(str.slice(last)));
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

  /* ---------------------------------------------------------------------- boot */
  var lastFn = null;
  /* Each tool has its own page now, so boot wires up whichever tool this page carries
     and nothing else. The analyzer's page has #fx; the solver's page has #sx. */
  function boot() {
    kpal = $('kpal');
    kbd = kpal;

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
