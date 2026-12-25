/* Eto.Edu · MAT 101 — one dictionary for the whole site.
   Arabic is the source: the markup itself is Arabic and the ar table mirrors it so every
   string is also reachable from code. mat101.track = 'lg' turns the shell into English + LTR
   at load time. No server, no build step: pages add data-i18n attributes and this file does
   the rest. A key missing from the en table falls back to Arabic on purpose, so nothing can
   silently disappear. */
(function () {
  'use strict';
  var KEY = 'mat101.track';
  var D = {
    ar: {
      'meta.title': 'الرياضيات · Eto.Edu — Mathematics',
      'meta.desc': 'الرياضيات في مكان واحد: كل كورس مشروح بصوت ومرئي، 250 مسألة محلولة، امتحانات، ورقة قوانين للطباعة، ورسم بياني تفاعلي.',
      'og.title': 'الرياضيات · Eto.Edu',
      'og.desc': 'كل كورسات الرياضيات في مكان واحد — شرح، مسائل محلولة، امتحانات، وورقة قوانين.',
      'og.alt': 'Eto.Edu · MAT 101 — الدوال والمشتقات',
      'tw.title': 'الرياضيات · Eto.Edu',
      'tw.desc': 'كل كورسات الرياضيات في مكان واحد.',
      'hero.h1': 'الرياضيات',
      'hero.em': 'Mathematics — every course, in one place',
      'hero.p': 'كل كورسات الرياضيات في مكان واحد: كل فصل مشروح بالصوت والصورة، ومسائل محلولة خطوة بخطوة، وامتحانات بتصحح نفسها، وورقة قوانين تطبعها وتاخدها معاك. ابدأ بـ Math 1، والباقي بييجي ورا بعضه.',
      'presence.label': 'طالب فاتح دلوقتي',
      'presence.est': '· تقديري',
      'strip.courses': 'كورس مفتوح',
      'strip.chapters': 'فصول',
      'strip.scenes': 'مشهد بصوت',
      'strip.problems': 'مسألة محلولة',
      'strip.hours': 'ساعة صوت للمسارين',
      'sec.courses': 'الكورسات',
      'sec.courses.em': 'Courses',
      'sec.here': 'إيه اللي موجود على الموقع',
      'sec.here.em': 'What is here',
      'feat.1.b': 'شرح صوتي بمسارين',
      'feat.1.d': 'كل مشهد بصوته وشرحه، تختار عربي أو لغات في أول مرة.',
      'feat.2.b': '250 مسألة محلولة',
      'feat.2.d': 'خمسين مسألة لكل فصل، كل خطوة مشروحة لوحدها.',
      'feat.3.b': 'امتحانات وورقة متوقعة',
      'feat.3.d': '50 سؤال اختياري على الفصول، امتحان 20 سؤال، وورقة متوقعة بنموذج إجابة.',
      'feat.4.b': 'ورقة قوانين للطباعة',
      'feat.4.d': '127 قانون مع مثال تحت كل قانون، جاهزة على A4.',
      'feat.5.b': 'رسم بياني تفاعلي',
      'feat.5.d': 'اكتب أي دالة، حرّك النقطة، وشوف المشتقة على نفس المحاور.',
      'feat.6.b': 'يشتغل أوفلاين',
      'feat.6.d': 'بعد أول زيارة الصفحات بتتخزن على جهازك، وتفضل شغالة من غير نت.',
      'close.h2': 'ابدأ من هنا',
      'close.p': 'افتح Math 1 وامشي على الفصول بالترتيب، أو لو الوقت ضايق، اعمل خطة على الوقت اللي فاضلك وهي تقولك تشوف إيه الأول وتحل إيه.',
      'close.cta1': 'افتح Math 1 ←',
      'close.cta2': 'خطة الليلة ←',
      'close.cta3': 'مراجعة سريعة ←',
      'c.math1.ar': 'رياضيات 1',
      'c.math1.sub': 'MAT 101 · Calculus & algebra',
      'c.math1.desc': 'الأساسيات الجبرية، الدوال، النهايات والاتصال، المشتقات، وتطبيقات المشتقة.',
      'c.math1.tag': 'مفتوح',
      'c.math1.go': 'افتح الكورس ←',
      'c.math1.s1': 'فصول',
      'c.math1.s2': 'مشهد',
      'c.math1.s3': 'مسألة',
      'c.math1.s4': 'سؤال',
      'c.math1.ch1': 'الأساسيات الجبرية',
      'c.math1.ch2': 'الدوال',
      'c.math1.ch3': 'النهايات والاتصال',
      'c.math1.ch4': 'المشتقات',
      'c.math1.ch5': 'تطبيقات المشتقة',
      'c.math1.railMeta': 'رياضيات 1 · MAT 101',
      'c.math2.ar': 'رياضيات 2',
      'c.math2.sub': 'MAT 102 · coming next term',
      'c.math2.desc': 'التكامل والمتتابعات والمتسلسلات. الكورس ده لسه بيتجهز وهينزل الترم الجاي.',
      'c.math2.tag': 'الترم التاني',
      'c.math2.locked': 'لسه مش مفتوح',
      'c.math2.note': 'Math 2 لسه مش مفتوح — بينزل الترم التاني إن شاء الله.',
      'c.math2.railMeta': 'رياضيات 2 · الترم التاني',
      'rail.aria': 'التنقل السريع',
      'rail.navAria': 'أقسام الموقع',
      'rail.home': 'الرئيسية',
      'rail.mistakes': 'أخطائي',
      'rail.soon': 'قريبًا',
      'rail.plan': 'خطة الليلة',
      'rail.review': 'مراجعة سريعة',
      'rail.formulas': 'ورقة القوانين',
      'rail.graph': 'الرسم البياني',
      'rail.search': 'البحث',
      'back.label': 'رجوع',
      'foot.support': 'الدعم والاستفسارات',
      'rail.collapse': 'صغّر القائمة',
      'rail.expand': 'وسّع القائمة',
      'rail.courses': 'الكورسات',
      'rail.track': 'مسار الشرح',
      'rail.trackAria': 'مسار الشرح',
      'rail.locked': 'لسه مش مفتوح',
      'rail.steps': '{done}/{total} خطوة',
      'rail.progAria': 'تقدّمك في Math 1',
      'rail.searchPh': 'ابحث: مشتقة، limit، مسألة 12…',
      'rail.searchAria': 'ابحث في الموقع',
      'menu.label': 'القائمة',
      'menu.aria': 'افتح القائمة',
      'menu.ariaOpen': 'اقفل القائمة',
      'theme.dark': 'ليلي',
      'theme.light': 'نهاري',
      'theme.aria': 'تبديل الوضع الليلي',
      'track.ar': 'عربي',
      'track.lg': 'لغات',
      'gate.q': 'ثانوية عامة: لغات ولا عربي؟',
      'gate.p': 'في مسار «لغات» كل مصطلح بيتقال بالإنجليزي، وفي مسار «عربي» بيتقال عربي. اختار مسارك وهنشغّلك النسخة بتاعتك.',
      'gate.lg': 'لغات',
      'gate.lgSub': 'power, derivative, limit',
      'gate.ar': 'عربي',
      'gate.arSub': 'الأس، المشتقة، النهاية',
      'gate.f': 'هتتسأل مرة واحدة بس، وتقدر تغيّر المسار من تحت الصفحة في أي وقت.',
      'sw.change': 'تغيير المسار',
      'find.none': 'مفيش حاجة بالاسم ده. جرّب كلمة تانية زي «مشتقة» أو «limit».',
      'find.ch': 'شرح',
      'find.pr': 'مسألة',
      'alt.hero1': 'كتاب رياضيات مفتوح على صفحة تكاملات، وعدسة مكبّرة فوق معادلة',
      'alt.course1': 'ورقة فيها أرقام وحسابات',
      'alt.course2': 'يد بتكتب تكامل بالطباشير على سبورة خضرا',
      'mistakes.title': 'أخطائي · Eto.Edu',
      'mistakes.h1': 'أخطائي',
      'mistakes.h1em': 'الأسئلة اللي غلطت فيها',
      'mistakes.lead': 'كل سؤال غلطت فيه في الكويز أو في الامتحان بيظهر هنا، وجنبه المسألة اللي بتشرح نفس الفكرة.',
      'mistakes.desc': 'كل سؤال غلطت فيه في الكويز أو في الامتحان بيظهر هنا، وجنبه المسألة اللي بتشرح نفس الفكرة.',
      'mistakes.back': 'رجوع لكورس Math 1 ←',
      'mistakes.rail': 'أخطائي',
      'mistakes.link': 'أخطائي ←',
      'mistakes.linkSub': 'الأسئلة اللي غلطت فيها',
      'prog.title': 'تقدّمك',
      'prog.done': 'خلصت {done}/{total} خطوة',
      'prog.ch': 'شرح',
      'prog.pr': 'حل',
      'prog.resume': 'كمّل من هنا',
      'prog.chapter': 'الفصل {n}',
      'prog.problems': 'مسائل الفصل {n}',
      'prog.scene': 'المشهد {n}',
      'misses.title': 'اللي غلطت فيه',
      'misses.count1': 'مسألة',
      'misses.countN': 'مسائل',
      'misses.problem': 'مسألة {n}',
      'misses.chapterProblems': 'مسائل الفصل',
      'misses.open': 'افتح المسألة ←',
      'misses.known': 'عرفتها ✓',
      'misses.emptyB': 'لسه مفيش حاجة غلطت فيها',
      'misses.emptyD': 'أول ما تغلط في سؤال في الكويز أو في الامتحان، المسألة اللي بتشرح نفس الفكرة هتظهر هنا، وتقدر تعلّمها «عرفتها» لما تظبطها.'
    },
    en: {
      'meta.title': 'Mathematics · Eto.Edu',
      'meta.desc': 'Every maths course in one place: narrated lessons, 250 worked problems, self-marking exams, a printable formula sheet and an interactive graph.',
      'og.title': 'Mathematics · Eto.Edu',
      'og.desc': 'Every maths course in one place — lessons, worked problems, exams and a formula sheet.',
      'og.alt': 'Eto.Edu · MAT 101 — functions and derivatives',
      'tw.title': 'Mathematics · Eto.Edu',
      'tw.desc': 'Every maths course in one place.',
      'hero.h1': 'Mathematics',
      'hero.em': 'every course, in one place',
      'hero.p': 'Every maths course in one place: each chapter narrated over the visuals, problems worked step by step, exams that mark themselves, and a formula sheet you can print and carry with you. Start with Math 1; the rest follows.',
      'presence.label': 'students online now',
      'presence.est': '· estimated',
      'strip.courses': 'course open',
      'strip.chapters': 'chapters',
      'strip.scenes': 'narrated scenes',
      'strip.problems': 'worked problems',
      'strip.hours': 'hours of audio, both tracks',
      'sec.courses': 'Courses',
      'sec.courses.em': '',
      'sec.here': 'What is on the site',
      'sec.here.em': '',
      'feat.1.b': 'Two narrated tracks',
      'feat.1.d': 'Every scene carries its own audio and explanation; you choose Arabic or English terms the first time.',
      'feat.2.b': '250 worked problems',
      'feat.2.d': 'Fifty problems per chapter, every step explained on its own.',
      'feat.3.b': 'Exams and a predicted paper',
      'feat.3.d': '50 multiple-choice questions across the chapters, a 20-question exam, and a predicted paper with a model answer.',
      'feat.4.b': 'A printable formula sheet',
      'feat.4.d': '127 formulas, each with an example underneath, ready for A4.',
      'feat.5.b': 'Interactive graph',
      'feat.5.d': 'Type any function, drag the point, and see the derivative on the same axes.',
      'feat.6.b': 'Works offline',
      'feat.6.d': 'After the first visit the pages are stored on your device and keep working with no connection.',
      'close.h2': 'Start here',
      'close.p': 'Open Math 1 and take the chapters in order, or if time is short, build a plan for the time you have and it will tell you what to watch and what to solve first.',
      'close.cta1': 'Open Math 1 →',
      'close.cta2': "Tonight's plan →",
      'close.cta3': 'Quick review →',
      'c.math1.ar': 'Mathematics 1',
      'c.math1.sub': 'MAT 101 · Calculus & algebra',
      'c.math1.desc': 'Algebraic fundamentals, functions, limits and continuity, derivatives, and applications of the derivative.',
      'c.math1.tag': 'Open',
      'c.math1.go': 'Open course →',
      'c.math1.s1': 'chapters',
      'c.math1.s2': 'scenes',
      'c.math1.s3': 'problems',
      'c.math1.s4': 'questions',
      'c.math1.ch1': 'Algebraic fundamentals',
      'c.math1.ch2': 'Functions',
      'c.math1.ch3': 'Limits and continuity',
      'c.math1.ch4': 'Derivatives',
      'c.math1.ch5': 'Applications of derivatives',
      'c.math1.railMeta': 'Mathematics 1 · MAT 101',
      'c.math2.ar': 'Mathematics 2',
      'c.math2.sub': 'MAT 102 · coming next term',
      'c.math2.desc': 'Integration, sequences and series. This course is still being built and arrives next term.',
      'c.math2.tag': 'Next term',
      'c.math2.locked': 'Not open yet',
      'c.math2.note': 'Math 2 is not open yet — it arrives next term.',
      'c.math2.railMeta': 'Mathematics 2 · next term',
      'rail.aria': 'Quick navigation',
      'rail.navAria': 'Site sections',
      'rail.home': 'Home',
      'rail.mistakes': 'My mistakes',
      'rail.soon': 'soon',
      'rail.plan': "Tonight's plan",
      'rail.review': 'Quick review',
      'rail.formulas': 'Formula sheet',
      'rail.graph': 'Graph',
      'rail.search': 'Search',
      'back.label': 'Go back',
      'foot.support': 'Support',
      'rail.collapse': 'Collapse the menu',
      'rail.expand': 'Expand the menu',
      'rail.courses': 'Courses',
      'rail.track': 'Track',
      'rail.trackAria': 'Track',
      'rail.locked': 'Not open yet',
      'rail.steps': '{done}/{total} steps',
      'rail.progAria': 'Your progress in Math 1',
      'rail.searchPh': 'Search: derivative, limit, problem 12…',
      'rail.searchAria': 'Search the site',
      'menu.label': 'Menu',
      'menu.aria': 'Open menu',
      'menu.ariaOpen': 'Close menu',
      'theme.dark': 'Dark',
      'theme.light': 'Light',
      'theme.aria': 'Toggle dark mode',
      'track.ar': 'Arabic',
      'track.lg': 'English',
      'gate.q': 'Thanaweya Amma: English terms or Arabic terms?',
      'gate.p': 'In the English track every term is said in English; in the Arabic track it is said in Arabic. Pick your track and we will run your version.',
      'gate.lg': 'English',
      'gate.lgSub': 'power, derivative, limit',
      'gate.ar': 'Arabic',
      'gate.arSub': 'exponent, derivative, limit',
      'gate.f': 'You are asked once, and you can change the track from the footer at any time.',
      'sw.change': 'Change track',
      'find.none': "Nothing matches that name. Try another word, like 'derivative' or 'limit'.",
      'find.ch': 'Explanation',
      'find.pr': 'Problem',
      'alt.hero1': 'An open maths book on a page of integrals, with a magnifier over one equation',
      'alt.course1': 'A page of numbers and calculations',
      'alt.course2': 'A hand writing an integral in chalk on a green board',
      'mistakes.title': 'My mistakes · Eto.Edu',
      'mistakes.h1': 'My mistakes',
      'mistakes.h1em': 'the questions you got wrong',
      'mistakes.lead': 'Every question you got wrong in a quiz or an exam lands here, with the problem that teaches the same idea beside it.',
      'mistakes.desc': 'Every question you got wrong in a quiz or an exam lands here, with the problem that teaches the same idea beside it.',
      'mistakes.back': 'Back to Math 1 →',
      'mistakes.rail': 'My mistakes',
      'mistakes.link': 'My mistakes →',
      'mistakes.linkSub': 'the questions you got wrong',
      'prog.title': 'Your progress',
      'prog.done': 'You have finished {done}/{total} steps',
      'prog.ch': 'Lessons',
      'prog.pr': 'Problems',
      'prog.resume': 'Pick up where you left off',
      'prog.chapter': 'Chapter {n}',
      'prog.problems': 'Chapter {n} problems',
      'prog.scene': 'scene {n}',
      'misses.title': 'What you got wrong',
      'misses.count1': 'problem',
      'misses.countN': 'problems',
      'misses.problem': 'Problem {n}',
      'misses.chapterProblems': 'Chapter problems',
      'misses.open': 'Open the problem →',
      'misses.known': 'I know it ✓',
      'misses.emptyB': 'Nothing wrong yet',
      'misses.emptyD': 'The moment you miss a question in a quiz or an exam, the problem that teaches the same idea shows up here, and you can mark it as known once you have it.'
    }
  };

  function track() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function lang() { return track() === 'lg' ? 'en' : 'ar'; }
  function t(key, vars) {
    var L = lang();
    var s = (D[L] && D[L][key] != null) ? D[L][key] : (D.ar[key] != null ? D.ar[key] : key);
    if (vars) { for (var k in vars) s = s.split('{' + k + '}').join(vars[k]); }
    return s;
  }
  function each(sel, fn) {
    var n = document.querySelectorAll(sel);
    for (var i = 0; i < n.length; i++) fn(n[i]);
  }
  function apply() {
    var L = lang(), h = document.documentElement;
    var full = h.getAttribute('data-i18n-scope') !== 'partial';
    if (full) {
      h.setAttribute('lang', L);
      h.setAttribute('dir', L === 'en' ? 'ltr' : 'rtl');
    }
    h.setAttribute('data-lang', L);
    if (L === 'en') {
      each('body [data-i18n]', function (el) {
        var v = t(el.getAttribute('data-i18n'));
        el.textContent = v;
        if (v === '') el.hidden = true;
      });
      each('[data-i18n-aria]', function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
      each('[data-i18n-title]', function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
      each('[data-i18n-ph]', function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
      each('[data-i18n-alt]', function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
      each('[data-i18n-meta]', function (el) { el.setAttribute('content', t(el.getAttribute('data-i18n-meta'))); });
      if (document.title) document.title = t(h.getAttribute('data-title-key') || 'meta.title');
    }
    h.removeAttribute('data-i18n-pending');
    /* anything the page built before the language was known can redraw on this */
    try { document.dispatchEvent(new CustomEvent('m101:lang', { detail: { lang: L } })); } catch (e) {}
  }
  /* translate into a named language, for strings built before a track is chosen */
  function tIn(L, key, vars) {
    var s = (D[L] && D[L][key] != null) ? D[L][key] : (D.ar[key] != null ? D.ar[key] : key);
    if (vars) { for (var k in vars) s = s.split('{' + k + '}').join(vars[k]); }
    return s;
  }
  /* the first-visit question speaks the browser's language; the site itself stays Arabic
     until the visitor picks a track */
  function gateLang() {
    var v = track();
    if (v === 'lg') return 'en';
    if (v === 'ar') return 'ar';
    var n = '';
    try { n = navigator.language || (navigator.languages && navigator.languages[0]) || ''; } catch (e) {}
    return /^en/i.test(n) ? 'en' : 'ar';
  }
  window.M101I18N = { t: t, tIn: tIn, lang: lang, gateLang: gateLang, apply: apply, dict: D, track: track };
  if (lang() === 'en') document.documentElement.setAttribute('data-i18n-pending', '1');
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
