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
      html += '<a class="tcard" href="' + esc(t.href) + '" data-slug="' + esc(t.slug) + '">' +
        '<span class="tart"><img src="' + esc(t.art) + '" alt="" width="480" height="320" decoding="async"></span>' +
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
