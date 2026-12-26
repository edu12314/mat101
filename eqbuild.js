/* المعادلة بتتبني وانت بتنزل
   A formula's parts arrive in order the first time the formula comes into view.
   Nothing is wrapped and nothing moves: every part keeps its box and only its
   opacity changes, so no line ever reflows and the KaTeX spacing, the caret and
   the print sheet are left exactly as they were.
   Off-screen formulas do nothing at all, print shows every formula whole, and
   reduced-motion skips the whole thing. */
(function () {
  var doc = document;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  var roots = doc.querySelectorAll('.rgrid .fr .katex, .f .katex, .exm .katex');
  if (!roots.length) return;

  var AT = 4;                 /* never more than four beats per formula */
  var GAP = 130;              /* ms between beats */
  var styles = 'html.eqb .eqs{opacity:0}' +
               'html.eqb .eqs.on{opacity:1;transition:opacity .18s linear}' +
               '@media print{html.eqb .eqs{opacity:1!important;transition:none!important}}';

  function atoms(base) {
    var out = [], kids = base.children, i, el, cls;
    for (i = 0; i < kids.length; i++) {
      el = kids[i];
      cls = el.className || '';
      if (cls.indexOf('strut') === 0) continue;
      if (cls.indexOf('mspace') === 0) continue;
      out.push(el);
    }
    return out;
  }

  /* a beat ends after the operator that closes it: the left side lands, then
     the "=", then the right side - the order a line is written in. */
  function beats(html) {
    var bases = html.children, groups = [], cur = [], i, j, list, cls;
    for (i = 0; i < bases.length; i++) {
      if ((bases[i].className || '').indexOf('base') !== 0) continue;
      list = atoms(bases[i]);
      for (j = 0; j < list.length; j++) {
        cur.push(list[j]);
        cls = list[j].className || '';
        if (cls.indexOf('mrel') === 0 || cls.indexOf('mbin') === 0 || cls.indexOf('mpunct') === 0) {
          if (cur.length > 1) { groups.push(cur); cur = []; }
        }
      }
      if (cur.length) { groups.push(cur); cur = []; }
    }
    if (groups.length < 2) return null;
    while (groups.length > AT) {                 /* fold the smallest neighbours */
      var k = 0, small = 1e9;
      for (i = 0; i < groups.length - 1; i++) {
        var size = groups[i].length + groups[i + 1].length;
        if (size < small) { small = size; k = i; }
      }
      groups[k] = groups[k].concat(groups[k + 1]);
      groups.splice(k + 1, 1);
    }
    return groups;
  }

  var items = [];
  try {
    Array.prototype.forEach.call(roots, function (root) {
      var html = root.querySelector('.katex-html');
      if (!html) return;
      var groups = beats(html);
      if (!groups) return;
      groups.forEach(function (g) {
        g.forEach(function (el) { el.classList.add('eqs'); });
      });
      items.push({ root: root, groups: groups });
    });
  } catch (e) {
    return;                                     /* leave the sheet whole */
  }
  if (!items.length) return;

  var st = doc.createElement('style');
  st.textContent = styles;
  doc.head.appendChild(st);
  doc.documentElement.classList.add('eqb');

  function showAll(it) {
    for (var g = 0; g < it.groups.length; g++)
      for (var k = 0; k < it.groups[g].length; k++)
        it.groups[g][k].classList.add('on');
  }

  /* one beat at a time, then done for good: nothing re-hides on the way up */
  function build(it) {
    var g = 0;
    (function next() {
      if (g >= it.groups.length) return;
      var group = it.groups[g++];
      for (var k = 0; k < group.length; k++) group[k].classList.add('on');
      if (g < it.groups.length) window.setTimeout(next, GAP);
    })();
  }

  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i];
      if (!e.isIntersecting) continue;
      var it = e.target.__eqb;
      if (!it || it.done) continue;
      it.done = true;
      io.unobserve(e.target);
      build(it);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });

  for (var i = 0; i < items.length; i++) {
    items[i].root.__eqb = items[i];
    io.observe(items[i].root);
  }

  /* a print or a snapshot taken mid-build must never lose a beat */
  window.addEventListener('beforeprint', function () {
    for (var j = 0; j < items.length; j++) showAll(items[j]);
  });
  if (window.matchMedia) {
    var mq = window.matchMedia('print');
    if (mq.addEventListener) mq.addEventListener('change', function (ev) {
      if (ev.matches) for (var j = 0; j < items.length; j++) showAll(items[j]);
    });
  }
})();
