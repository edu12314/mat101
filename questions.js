/* Eto.Edu · MAT 101 — the fifty quiz questions, shared by quiz.html and exam.html */
window.MAT101_Q=(function(){
  var Q={};
  Q[1]=[
   {t:'قيمة <span class="m">2³ · 2⁵</span>؟',o:['2⁸','2¹⁵','4⁸','2⁷'],a:0,topic:'exponent laws',sc:3,
    w:'لما تضرب powers بنفس الـ base بتجمع الـ exponents: 2³·2⁵ = 2⁸.'},
   {t:'<span class="m">(a − b)²</span> بتساوي إيه؟',o:['a² − 2ab + b²','a² − b²','a² + 2ab + b²','a² − 2ab − b²'],a:0,topic:'algebraic identities',sc:4,
    w:'دي الـ identity بتاعة مربع الفرق: a² − 2ab + b². الإشارة السالبة على الحد الأوسط بس.'},
   {t:'حلول الـ quadratic equation <span class="m">2x² − 3x − 5 = 0</span>؟',o:['x = 5/2 or x = −1','x = −5/2 or x = 1','x = 5 or x = −1','x = 1/2 or x = −5'],a:0,topic:'quadratic equation',sc:6,
    w:'الـ discriminant: Δ = 9 + 40 = 49، فـ x = (3 ± 7)/4 = 5/2 أو −1.'},
   {t:'<span class="m">x² + 4x + 5 = 0</span>: الـ discriminant (Δ) بتساوي إيه، وكام real solution؟',o:['Δ = −4، مفيش حل حقيقي','Δ = 4، حلين','Δ = 36، حلين','Δ = 0، حل واحد'],a:0,topic:'quadratic equation',sc:6,
    w:'Δ = 16 − 20 = −4 < 0، فمفيش real solutions.'},
   {t:'حل الـ inequality <span class="m">3x + 1 ≤ 7x − 3</span>؟',o:['x ≥ 1','x ≤ 1','x ≥ −1','x ≤ −1'],a:0,topic:'inequalities',sc:7,
    w:'−4x ≤ −4، ولما تقسم على negative تقلب الـ inequality sign: x ≥ 1.'},
   {t:'حل الـ non-linear inequality <span class="m">x² + x − 6 > 0</span>؟',o:['x > 2 or x < −3','−3 < x < 2','x > 3 or x < −2','x > −2'],a:0,topic:'non-linear inequalities',sc:9,
    w:'حلّل (factor): (x+3)(x−2) > 0. موجب بره الـ roots، فـ x < −3 أو x > 2.'},
   {t:'حل الـ absolute value equation <span class="m">|2x − 3| = 1</span>؟',o:['x = 2 or x = 1','x = 2 or x = −1','x = 1 بس','x = 4 or x = 2'],a:0,topic:'absolute value',sc:11,
    w:'الـ absolute value بتدي حالتين: 2x − 3 = 1 أو 2x − 3 = −1، فـ x = 2 أو x = 1.'},
   {t:'حل الـ absolute value inequality <span class="m">|3x − 1| ≤ 5</span>؟',o:['−4/3 ≤ x ≤ 2','x ≤ 2','x ≥ −4/3','x ≤ −4/3 or x ≥ 2'],a:0,topic:'absolute value inequalities',sc:12,
    w:'|u| ≤ a معناها −a ≤ u ≤ a: −5 ≤ 3x − 1 ≤ 5، فـ −4/3 ≤ x ≤ 2.'},
   {t:'الـ <span class="m">|a − b|</span> (absolute value) معناها إيه؟',o:['المسافة بين a و b على خط الأعداد','a ناقص b','الفرق بين مربعين','مربع الفرق'],a:0,topic:'absolute value',sc:11,
    w:'الـ absolute value للفرق هي الـ distance بين النقطتين، ومش بتفرق مين قبل مين.'},
   {t:'<span class="m">a^(m/n)</span> بتتكتب إزاي بالـ radical (الجذر)؟',o:['ⁿ√(a^m)','√(a^m)','a·ⁿ√m','(ⁿ√a)/m'],a:0,topic:'exponent laws',sc:3,
    w:'a^(m/n) = ⁿ√(a^m) = (ⁿ√a)^m.'}
  ];

  Q[2]=[
   {t:'الـ domain بتاع <span class="m">f(x) = 1/(x − 3)</span>؟',o:['ℝ − {3}','ℝ','[3, ∞[','ℝ − {0}'],a:0,topic:'domain',sc:8,
    w:'الـ denominator ما ينفعش يبقى صفر: x ≠ 3.'},
   {t:'الـ domain بتاع <span class="m">f(x) = √(x + 7)</span>؟',o:['x ≥ −7','x ≥ 7','x > −7','ℝ'],a:0,topic:'domain',sc:8,
    w:'اللي تحت الـ radical لازم ≥ 0: x + 7 ≥ 0 ⇒ x ≥ −7.'},
   {t:'الـ range بتاع <span class="m">f(x) = x² + 2</span>؟',o:['[2, ∞[','[0, ∞[','ℝ',']−∞, 2]'],a:0,topic:'finding the range',sc:7,
    w:'x² ≥ 0 فـ x² + 2 ≥ 2، فالـ range [2, ∞[.'},
   {t:'الـ inverse بتاع <span class="m">f(x) = 2x³ + 1</span>؟',o:['∛((x − 1)/2)','∛(x − 1)/2','(x − 1)/2','∛(2x − 1)'],a:0,topic:'inverse function',sc:6,
    w:'y = 2x³ + 1 ⇒ x³ = (y − 1)/2 ⇒ f⁻¹(x) = ∛((x − 1)/2).'},
   {t:'بالـ Pythagorean identity: <span class="m">sin²x + cos²x</span> بتساوي؟',o:['1','2','tan²x','0'],a:0,topic:'trig identities',sc:10,
    w:'الـ identity الأساسية في الـ trig: sin²x + cos²x = 1.'},
   {t:'بالـ double angle identity: <span class="m">cos 2a</span> بتساوي؟',o:['cos²a − sin²a','cos²a + sin²a','2 cos a','1 − cos a'],a:0,topic:'trig identities',sc:10,
    w:'cos 2a = cos²a − sin²a = 2cos²a − 1 = 1 − 2sin²a.'},
   {t:'<span class="m">f(x) = x⁴ + x</span>: الـ function دي even ولا odd؟',o:['لا دي ولا دي','زوجية','فردية','الاتنين'],a:0,topic:'even and odd functions',sc:13,
    w:'f(−x) = x⁴ − x، مش f(x) ومش −f(x)، فمش even ولا odd.'},
   {t:'الـ range بتاع <span class="m">sin⁻¹x</span>؟',o:['[−π/2, π/2]','[0, π]',']−π/2, π/2[','[−1, 1]'],a:0,topic:'inverse trig functions',sc:11,
    w:'الـ domain [−1,1] والـ range [−π/2, π/2].'},
   {t:'الـ logarithm <span class="m">log_b x = y</span> بتكافئ إيه؟',o:['b^y = x','x^b = y','y^b = x','b^x = y'],a:0,topic:'exponential and logarithmic',sc:12,
    w:'الـ logarithm سؤال "الـ exponent كام": log_b x = y ⇔ b^y = x.'},
   {t:'لو <span class="m">f(x) = √(x − 1)</span> و <span class="m">g(x) = 2x² + 3</span>، فـ الـ composition <span class="m">(f∘g)(x)</span>؟',o:['√(2x² + 2)، والـ domain ℝ','√(2x² + 3) − 1، والـ domain ℝ','2x + 1، والـ domain [1, ∞[','√(2x² + 2)، والـ domain [1, ∞['],a:0,topic:'operations and composition',sc:15,
    w:'f(g(x)) = √(2x² + 3 − 1) = √(2x² + 2)، و2x² + 2 > 0 دايمًا فـ domain = ℝ.'}
  ];

  Q[3]=[
   {t:'<span class="m">lim(x→2) (x² − 4)/(x − 2)</span>؟',o:['4','0','2','مش موجودة'],a:0,topic:'factoring to cancel',sc:8,
    w:'حلّل (factor): (x−2)(x+2)/(x−2) = x + 2، فالـ limit = 4.'},
   {t:'<span class="m">lim(x→0) sin x / x</span>؟',o:['1','0','∞','مش موجودة'],a:0,topic:'standard limits',sc:13,
    w:'دي standard limit، بشرط إن الزاوية بالـ radians.'},
   {t:'<span class="m">lim(x→0) (1 − cos x)/x</span>؟',o:['0','1','1/2','∞'],a:0,topic:'standard limits',sc:13,
    w:'اضرب في الـ conjugate (1 + cos x) وتوصل لـ 0.'},
   {t:'<span class="m">lim(x→2) (x² − 3x + 2)/(x − 2)</span>؟',o:['1','0','2','−1'],a:0,topic:'factoring to cancel',sc:8,
    w:'(x−1)(x−2)/(x−2) = x − 1، فالـ limit = 1.'},
   {t:'<span class="m">lim(x→2) (x² − 4x + 4)/(x² − x − 2)</span>؟',o:['0','1','2/3','مش موجودة'],a:0,topic:'factoring to cancel',sc:9,
    w:'(x−2)²/[(x−2)(x+1)] = (x−2)/(x+1) → 0.'},
   {t:'<span class="m">lim(x→0) |x|/x</span>؟',o:['مش موجودة','1','−1','0'],a:0,topic:'absolute value',sc:12,
    w:'الـ right limit = 1 والـ left limit = −1، مش متساويين، فالـ limit مش موجودة.'},
   {t:'<span class="m">lim(x→a) (xⁿ − aⁿ)/(xᵐ − aᵐ)</span>؟',o:['(n/m)·a^(n−m)','a^(n−m)','n/m','(m/n)·a^(n−m)'],a:0,topic:'standard limits',sc:13,
    w:'دي standard limit: (n/m)·a^(n−m).'},
   {t:'لو الـ left limit ≠ الـ right limit عند a، يبقى؟',o:['الـ limit مش موجودة','الـ limit = متوسط الاتنين','الـ limit = الـ right limit','الـ function continuous'],a:0,topic:'when a limit exists',sc:4,
    w:'الـ limit موجودة لو (ولو بس) الاتنين متساويين.'},
   {t:'f continuous عند a معناها إيه؟',o:['lim(x→a) f(x) = f(a)','f(a) موجودة بس','lim(x→a) f(x) موجودة بس','f(a) = 0'],a:0,topic:'continuity',sc:14,
    w:'التلاتة مع بعض: f(a) موجودة، الـ limit موجودة، والاتنين متساويين.'},
   {t:'<span class="m">f(x) = (x² − 4)/(x − 2)</span> عند x = 2: الـ limit = 4 و f(2) مش معرّفة. ده أي نوع discontinuity؟',o:['hole (قابل للإصلاح)','jump','asymptote','مش انكسار'],a:0,topic:'types of discontinuity',sc:15,
    w:'ده removable discontinuity (hole)، وبيتصلح بتعريف f(2) = 4.'}
  ];

  Q[4]=[
   {t:'<span class="m">d/dx xⁿ</span>؟',o:['n·x^(n−1)','x^(n−1)','n·xⁿ','xⁿ/n'],a:0,topic:'differentiation rules',sc:5,
    w:'الـ power rule: n·x^(n−1)، وصحيحة لأي n حقيقي.'},
   {t:'<span class="m">(u·v)′</span>؟',o:['u′v + uv′','u′v′','u′v − uv′','(u′v + uv′)/v²'],a:0,topic:'product and quotient rules',sc:7,
    w:'الـ product rule: derivative الأول × التاني + الأول × derivative التاني.'},
   {t:'<span class="m">d/dx sin x</span>؟',o:['cos x','−cos x','−sin x','sec²x'],a:0,topic:'trig derivatives',sc:8,
    w:'sin → cos، وcos → −sin.'},
   {t:'<span class="m">d/dx ln x</span>؟',o:['1/x','ln x','x','1/(x ln 10)'],a:0,topic:'exponential and logarithmic',sc:9,
    w:'الـ derivative بتاعة ln x = 1/x. والـ 1/(x ln a) للـ log_a.'},
   {t:'<span class="m">y = (3x + 1)⁵</span>: الـ derivative؟',o:['15(3x + 1)⁴','5(3x + 1)⁴','15(3x + 1)⁵','3(3x + 1)⁴'],a:0,topic:'chain rule',sc:10,
    w:'5(3x+1)⁴ × 3 = 15(3x+1)⁴. الـ 3 دي derivative الداخل (chain rule).'},
   {t:'<span class="m">y = x²eˣ</span>: الـ derivative؟',o:['xeˣ(2 + x)','2xeˣ','x²eˣ','eˣ(2x + x²)'],a:0,topic:'exponential and logarithmic',sc:9,
    w:'بالـ product rule: 2xeˣ + x²eˣ = xeˣ(2 + x).'},
   {t:'<span class="m">d/dx tan⁻¹x</span>؟',o:['1/(1 + x²)','1/√(1 − x²)','sec²x','−1/(1 + x²)'],a:0,topic:'derivatives of inverse functions',sc:13,
    w:'دي derivatives الـ inverse trig: tan⁻¹ → 1/(1+x²)، و sin⁻¹ → 1/√(1−x²).'},
   {t:'بالـ implicit differentiation: <span class="m">x² + y² = 4</span>، الـ <span class="m">y′</span>؟',o:['−x/y','x/y','−2x/2y²','−y/x'],a:0,topic:'implicit differentiation',sc:14,
    w:'2x + 2y·y′ = 0 ⇒ y′ = −x/y.'},
   {t:'<span class="m">d/dx sinh x</span>؟',o:['cosh x','−cosh x','sinh x','sech²x'],a:0,topic:'hyperbolic derivatives',sc:16,
    w:'دي hyperbolic derivatives: sinh′ = cosh، و cosh′ = sinh (من غير سالب).'},
   {t:'<span class="m">y = xˣ</span>: الـ derivative؟',o:['xˣ(1 + ln x)','x·x^(x−1)','xˣ ln x','xˣ/x'],a:0,topic:'logarithmic differentiation',sc:12,
    w:'دي logarithmic differentiation: خد ln للطرفين: ln y = x ln x، و y′/y = 1 + ln x، فـ y′ = xˣ(1 + ln x).'}
  ];

  Q[5]=[
   {t:'<span class="m">lim(x→3) (x³ − 27)/(x − 3)</span>؟',o:['27','0','3','9'],a:0,topic:'l\'Hôpital\'s rule',sc:3,
    w:'شكل 0/0، فاستخدم l\'Hôpital: 3x²/1 → 27. أو حلّل: x² + 3x + 9.'},
   {t:'<span class="m">lim(x→0) tan 3x / sin 2x</span>؟',o:['3/2','2/3','3','1'],a:0,topic:'l\'Hôpital\'s rule',sc:4,
    w:'l\'Hôpital مرة واحدة: (3sec²3x)/(2cos2x) → 3/2.'},
   {t:'<span class="m">lim(x→1) ln x / (x − 1)</span>؟',o:['1','0','e','∞'],a:0,topic:'l\'Hôpital\'s rule',sc:7,
    w:'0/0، فـ l\'Hôpital: (1/x)/1 → 1.'},
   {t:'<span class="m">lim(x→0⁺) x² ln x</span>؟',o:['0','−∞','1','مش موجودة'],a:0,topic:'other indeterminate forms',sc:9,
    w:'0·(−∞) من الـ indeterminate forms: اقلبها لـ (ln x)/(1/x²) واستخدم l\'Hôpital، تطلع 0.'},
   {t:'<span class="m">y = x² + 1</span> عند x = 2: الـ slope بتاع الـ tangent؟',o:['4','2','5','1/4'],a:0,topic:'tangent and normal',sc:10,
    w:'y′ = 2x، عند x = 2 الـ slope = 4.'},
   {t:'نفس النقطة: الـ slope بتاع الـ normal؟',o:['−1/4','4','−4','1/4'],a:0,topic:'tangent and normal',sc:10,
    w:'الـ normal عمودي على الـ tangent: m⊥ = −1/m = −1/4.'},
   {t:'<span class="m">f(x) = x³ − 12x</span> على الـ interval [0, 3]: أقل قيمة (absolute minimum)؟',o:['−16 عند x = 2','0 عند x = 0','−9 عند x = 3','−12 عند x = 1'],a:0,topic:'absolute extrema on a closed interval',sc:18,
    w:'الـ critical point: f′ = 3x² − 12 = 0 عند x = 2. قارن الأطراف: f(0)=0، f(2)=−16، f(3)=−9.'},
   {t:'<span class="m">f′(c) = 0</span> و <span class="m">f″(c) &lt; 0</span>: بالـ second derivative test، يبقى عند c إيه؟',o:['local max','local min','inflection point','مفيش حكم (الـ test فاشل)'],a:0,topic:'second derivative test',sc:17,
    w:'f″ سالبة معناها concave down، فالنقطة local maximum.'},
   {t:'<span class="m">f″(x) &gt; 0</span> على interval معناها إيه؟',o:['concave up (مقعرة لأعلى)','concave down (مقعرة لأسفل)','increasing','decreasing'],a:0,topic:'concavity',sc:14,
    w:'f″ بتحكم في الـ concavity مش في الـ increasing: f″ > 0 = concave up.'},
   {t:'<span class="m">s(t) = t² + 5t</span>: الـ velocity عند t = 3؟',o:['11','6','8','3'],a:0,topic:'rates of change',sc:11,
    w:'الـ velocity هي derivative المسافة: v = s′ = 2t + 5، عند 3 تبقى 11.'}
  ];

  /* which solved problem (1..50) practises the same technique as each question, per chapter; 0 = none */
  var PMAP={1:[1,31,41,43,35,44,45,49,46,13],2:[7,9,11,27,46,47,33,48,49,19],
            3:[7,49,50,8,9,30,10,31,43,44],4:[6,12,31,43,23,44,0,0,37,0],
            5:[0,0,0,0,1,2,38,32,27,7]};
  window.MAT101_PMAP=PMAP;
  return Q;
})();
