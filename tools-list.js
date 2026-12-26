/* Eto.Edu · Mathematics — the list of tools.
   ADDING A TOOL IS TWO THINGS AND NOTHING ELSE: one entry in the array below, and one
   page at the repo root called tool-<slug>.html. The hub grid is built from this array,
   so a new card appears with no markup to copy, and the grid keeps working at two cards
   or at twelve. */
window.M101_TOOLS = [
  {
    slug: 'functions',
    href: 'tool-functions.html',
    art: 'assets/tools/art-functions.svg',
    ar: { name: 'محلل الدوال', desc: 'اكتب الدالة وشوف رسمها، والمشتقة الأولى والتانية والتالتة ورا بعض لحد ما توصل لصفر.', cta: 'افتح الأداة' },
    en: { name: 'Function analyzer', desc: 'Type a function, see it drawn, then its first, second and third derivative until they die out at zero.', cta: 'Open the tool' }
  },
  {
    slug: 'equations',
    href: 'tool-equations.html',
    art: 'assets/tools/art-equations.svg',
    ar: { name: 'حل المعادلات', desc: 'اكتب المعادلة وخد مجموعة الحل، وتحتها خطوات الحل واحدة ورا التانية، وكل جذر متأكد منه بالتعويض.', cta: 'افتح الأداة' },
    en: { name: 'Equation solver', desc: 'Type an equation, get the solution set, and the worked steps underneath with every root checked by substitution.', cta: 'Open the tool' }
  },
  {
    slug: 'limits',
    href: 'tool-limits.html',
    art: 'assets/tools/art-limits.svg',
    ar: { name: 'حساب النهايات', desc: 'اكتب الدالة والنقطة اللي x بتقرّب منها، وخد الحد وسلوك الدالة من الشمال ومن اليمين، ولما الحد مش موجود بيقولك ليه.', cta: 'افتح الأداة' },
    en: { name: 'Limits', desc: 'Type a function and the point x approaches: get the limit, what the function does from both sides, and why there is no limit when there is none.', cta: 'Open the tool' }
  },
  {
    slug: 'derivative',
    href: 'tool-derivative.html',
    art: 'assets/tools/art-derivative.svg',
    ar: { name: 'المشتقة بخطوات', desc: 'اكتب الدالة وخد المشتقة الأولى والتانية، وقيمة المشتقة عند أي نقطة، وتحتها خطوات الاشتقاق.', cta: 'افتح الأداة' },
    en: { name: 'Derivative, step by step', desc: 'Type a function: first and second derivative, the slope at any point, and the working underneath.', cta: 'Open the tool' }
  },
  {
    slug: 'continuity',
    href: 'tool-continuity.html',
    art: 'assets/tools/art-continuity.svg',
    ar: { name: 'الاتصال', desc: 'اكتب الدالة وحط نقطة أو فترة، وشوف متصلة ولا لأ، ولو مش متصلة هتقولك نوع الفجوة وليه.', cta: 'افتح الأداة' },
    en: { name: 'Continuity', desc: 'Give a point or an interval and see whether the function is continuous, and which kind of break it has when it is not.', cta: 'Open the tool' }
  },
  {
    slug: 'asymptotes',
    href: 'tool-asymptotes.html',
    art: 'assets/tools/art-asymptotes.svg',
    ar: { name: 'الخطوط المتقاربة', desc: 'اكتب الدالة وشوف الخطوط الرأسية والأفقية والمائلة اللي المنحنى بيقرب منها.', cta: 'افتح الأداة' },
    en: { name: 'Asymptotes', desc: 'Type a function and get its vertical, horizontal and slant lines, with the limits behind each one.', cta: 'Open the tool' }
  },
  {
    slug: 'sketch',
    href: 'tool-sketch.html',
    art: 'assets/tools/art-sketch.svg',
    ar: { name: 'رسم الدالة ومعالمها', desc: 'اكتب الدالة وشوف رسمها وأهم معالمها: الأصفار والقيم العظمى والصغرى والانعطاف وفترات التزايد والتناقص.', cta: 'افتح الأداة' },
    en: { name: 'Curve and landmarks', desc: 'Type a function and see its curve with its zeros, extrema, inflections and where it rises and falls.', cta: 'Open the tool' }
  },
  {
    slug: 'domain',
    href: 'tool-domain.html',
    art: 'assets/tools/art-domain.svg',
    ar: { name: 'المجال والمدى', desc: 'اكتب الدالة وخد المجال والمدى على صورة فترات، مع القيم اللي الدالة مش معرّفة عندها.', cta: 'افتح الأداة' },
    en: { name: 'Domain and range', desc: 'Type a function and get its domain and range as intervals, with the points where it is not defined.', cta: 'Open the tool' }
  },
  {
    slug: 'symmetry',
    href: 'tool-symmetry.html',
    art: 'assets/tools/art-symmetry.svg',
    ar: { name: 'الزوجية والتماثل', desc: 'اكتب الدالة وشوف زوجية ولا فردية ولا ولا، وإيه نوع التماثل اللي عندها، بخطوات المقارنة.', cta: 'افتح الأداة' },
    en: { name: 'Even, odd, symmetry', desc: 'Type a function and see whether it is even, odd or neither, and what symmetry it carries.', cta: 'Open the tool' }
  },
  {
    slug: 'inverse',
    href: 'tool-inverse.html',
    art: 'assets/tools/art-inverse.svg',
    ar: { name: 'الدالة العكسية', desc: 'اكتب الدالة ونطلع لك f⁻¹ خطوة بخطوة، ونقول لك هل هي عكسية أصلًا، مع التحقق بالتعويض.', cta: 'افتح الأداة' },
    en: { name: 'The inverse function', desc: 'Type a function and get f-inverse step by step, with whether it is one-to-one at all and a check by substitution.', cta: 'Open the tool' }
  },
  {
    slug: 'expolog',
    href: 'tool-expolog.html',
    art: 'assets/tools/art-expolog.svg',
    ar: { name: 'الأسس واللوغاريتمات', desc: 'اكتب تعبير فيه لوغاريتم أو أس، ونبسّطه بقوانين اللوغاريتمات، أو اكتب معادلة ونجيب الحل.', cta: 'افتح الأداة' },
    en: { name: 'Exponents and logarithms', desc: 'Type an expression with a log or an exponent and get it rewritten by the rules, or an equation and get the solution.', cta: 'Open the tool' }
  },
  {
    slug: 'trig',
    href: 'tool-trig.html',
    art: 'assets/tools/art-trig.svg',
    ar: { name: 'المعادلات والمتطابقات المثلثية', desc: 'اكتب معادلة مثلثية ونجيب حلولها في أول دورة كاملة، والحل العام، أو اكتب متطابقة ونتأكد إنها صح.', cta: 'افتح الأداة' },
    en: { name: 'Trig equations and identities', desc: 'Type a trig equation for its solutions in [0, 2pi) and the general form, or an identity to check it.', cta: 'Open the tool' }
  },
  {
    slug: 'lhopital',
    href: 'tool-lhopital.html',
    art: 'assets/tools/art-lhopital.svg',
    ar: { name: 'قاعدة لوبيتال بخطوات', desc: 'اكتب الكسر والنقطة، ونشوف الحالة صفر على صفر ولا ∞ على ∞، ونطبّق لوبيتال خطوة بخطوة.', cta: 'افتح الأداة' },
    en: { name: "L'Hôpital, step by step", desc: 'Type the fraction and the point, see whether it is zero over zero or infinity over infinity, and apply the rule step by step.', cta: 'Open the tool' }
  },
  {
    slug: 'implicit',
    href: 'tool-implicit.html',
    art: 'assets/tools/art-implicit.svg',
    ar: { name: 'المشتقة الضمنية', desc: 'اكتب معادلة فيها x و y، ونطلع المشتقة الضمنية وقيمة الميل عند أي نقطة، مع معادلة المماس.', cta: 'افتح الأداة' },
    en: { name: 'Implicit differentiation', desc: 'Type an equation in x and y and get the implicit derivative, the slope at a point, and the tangent there.', cta: 'Open the tool' }
  },
  {
    slug: 'tangent',
    href: 'tool-tangent.html',
    art: 'assets/tools/art-tangent.svg',
    ar: { name: 'المماس والعمودي', desc: 'اكتب الدالة والنقطة، ونطلع معادلة المماس ومعادلة العمودي عندها، مع الميل ونقطة التماس.', cta: 'افتح الأداة' },
    en: { name: 'Tangent and normal', desc: 'Type a function and a point, and get the tangent and the normal there, with the slope and the point of contact.', cta: 'Open the tool' }
  },
  {
    slug: 'extrema',
    href: 'tool-extrema.html',
    art: 'assets/tools/art-extrema.svg',
    ar: { name: 'القيم العظمى والصغرى', desc: 'اكتب الدالة والفترة، ونطلع القيم الحرجة والعظمى والصغرى المطلقة، مع مقارنة الأطراف.', cta: 'افتح الأداة' },
    en: { name: 'Maxima and minima', desc: 'Type a function and an interval, and get the critical points and the absolute maximum and minimum, ends included.', cta: 'Open the tool' }
  },
  {
    slug: 'curve',
    href: 'tool-curve.html',
    art: 'assets/tools/art-curve.svg',
    ar: { name: 'رسم المنحنى', desc: 'اكتب الدالة، ونطلع التقعر لفوق ولا تحت، ونقاط الانعطاف، والتزايد والتناقص، والخطوط المتقاربة، ونرسم المنحنى.', cta: 'افتح الأداة' },
    en: { name: 'Curve sketching', desc: 'Type a function and get its concavity, inflections, rising and falling intervals, asymptotes, and the curve itself.', cta: 'Open the tool' }
  },
  {
    slug: 'rates',
    href: 'tool-rates.html',
    art: 'assets/tools/art-rates.svg',
    ar: { name: 'المعدلات المرتبطة', desc: 'اكتب العلاقة بين المتغيرين والمعدل المعطى، ونطلع المعدل المطلوب بقاعدة السلسلة خطوة بخطوة.', cta: 'افتح الأداة' },
    en: { name: 'Related rates', desc: 'Type the relation and the rate you are given, and get the rate you want by the chain rule, step by step.', cta: 'Open the tool' }
  },
  {
    slug: 'taylor',
    href: 'tool-taylor.html',
    art: 'assets/tools/art-taylor.svg',
    ar: { name: 'متسلسلة تايلور وماكلورين', desc: 'اكتب الدالة والنقطة، ونطلع متسلسلة تايلور حولها (وماكلورين عند الصفر) بحدودها ومشتقاتها.', cta: 'افتح الأداة' },
    en: { name: 'Taylor and Maclaurin', desc: 'Type a function and a point, and get the Taylor series about it (Maclaurin at zero) with its terms and derivatives.', cta: 'Open the tool' }
  },
  {
    slug: 'integral',
    href: 'tool-integral.html',
    art: 'assets/tools/art-integral.svg',
    ar: { name: 'التكامل بقواعد أساسية', desc: 'اكتب الدالة، ونطلع التكامل غير المحدود بقواعد التكامل الأساسية، ونتحقق منه بالاشتقاق.', cta: 'افتح الأداة' },
    en: { name: 'Basic integration', desc: 'Type a function and get its indefinite integral by the basic rules, checked by differentiating it back.', cta: 'Open the tool' }
  }
];

(function () {
  'use strict';
  function lang() { return (window.M101I18N && window.M101I18N.lang && window.M101I18N.lang() === 'en') ? 'en' : 'ar'; }
  var HUB = {
    ar: { kicker: 'أدوات', h1: 'أدوات الرياضيات', h1em: 'Type it, solve it, see it',
          lede: 'كل أداة في صفحة لوحدها، وليها لينك خاص بيها تقدر تبعته لحد. كلها بتشتغل أوفلاين على جهازك.' },
    en: { kicker: 'Tools', h1: 'Math tools', h1em: 'Type it, solve it, see it',
          lede: 'Every tool has its own page and its own link you can send to anyone. All of them work offline on your device.' }
  };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function cards() {
    var box = document.getElementById('tgrid');
    if (!box) return;
    var L = lang(), list = window.M101_TOOLS || [], html = '';
    for (var i = 0; i < list.length; i++) {
      var t = list[i], w = t[L] || t.ar;
      html += '<a class="tcard" data-vt href="' + esc(t.href) + '" data-slug="' + esc(t.slug) + '">' +
        '<span class="tart" data-vt-src>' + (window.M101_ART_MARKUP && window.M101_ART_MARKUP[t.slug] ||
          '<img src="' + esc(t.art) + '" alt="" width="480" height="320" decoding="async">') + '</span>' +
        '<span class="tbody"><span class="tname">' + esc(w.name) + '</span>' +
        '<span class="tdesc">' + esc(w.desc) + '</span>' +
        '<span class="tgo">' + esc(w.cta) +
        '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M11.6 4.6 6.2 10l5.4 5.4"/></svg></span></span></a>';
    }
    box.innerHTML = html;
  }

  function words() {
    var L = lang(), w = HUB[L] || HUB.ar;
    var nodes = document.querySelectorAll('[data-hubtx]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-hubtx');
      if (w[k] != null) nodes[i].textContent = w[k];
    }
    document.title = (L === 'en' ? 'Tools · Mathematics — Eto.Edu' : 'أدوات · Mathematics — Eto.Edu');
  }

  function paint() { words(); cards(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paint);
  else paint();
  document.addEventListener('m101:lang', paint);
})();
