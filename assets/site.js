
(function () {
  function renderMath(root) {
    if (window.renderMathInElement) {
      renderMathInElement(root, {
        delimiters: [
          {left: '\\[', right: '\\]', display: true},
          {left: '\\(', right: '\\)', display: false}
        ],
        throwOnError: false,
        strict: false
      });
    }
  }
  document.addEventListener('DOMContentLoaded', function () {
    renderMath(document.body);

    var stage = document.getElementById('stage');
    if (!stage) return;
    var dataEl = document.getElementById('stepdata');
    var steps = dataEl ? JSON.parse(dataEl.textContent) : [];
    if (!steps.length) return;

    var slug = stage.getAttribute('data-slug');
    var board = document.getElementById('board');
    var caption = document.getElementById('caption');
    var playBtn = document.getElementById('play');
    var backBtn = document.getElementById('back');
    var fwdBtn = document.getElementById('fwd');
    var counter = document.getElementById('counter');

    var cur = -1;              // how many steps have been shown
    var playing = false;
    var timer = null;
    var audio = new Audio();
    var audioBroken = false;

    audio.addEventListener('error', function () {
      audioBroken = true;
      if (playing) { silentStep(cur); }
    });
    audio.addEventListener('ended', function () {
      if (playing) next();
    });

    function pad(n) { return n < 10 ? '0' + n : '' + n; }

    function draw(index, animate) {
      // rebuild board up to index
      board.innerHTML = '';
      for (var i = 0; i <= index; i++) {
        var s = steps[i];
        (s.add || []).forEach(function (tex, j) {
          var d = document.createElement('div');
          d.className = 'ln';
          d.innerHTML = '\\[' + tex + '\\]';
          board.appendChild(d);
          renderMath(d);
          var isNewest = (i === index) && (j === (s.add.length - 1)) && animate;
          if (isNewest) {
            // force reflow then wipe
            void d.offsetWidth;
            d.classList.add('wipe');
          } else {
            d.classList.add('on');
          }
          d.addEventListener('animationend', function () { d.classList.add('on'); });
        });
      }
      var s2 = steps[index];
      caption.innerHTML = s2.say ? s2.say : '';
      counter.textContent = (index + 1) + ' / ' + steps.length;
      backBtn.disabled = index <= 0;
      fwdBtn.disabled = index >= steps.length - 1;
    }

    function dwell(index) {
      var say = steps[index].say || '';
      var words = say.split(/\s+/).length;
      return Math.max(3200, Math.min(14000, 700 + words * 430));
    }

    function playStep(index) {
      clearTimeout(timer);
      if (audioBroken) { silentStep(index); return; }
      audio.src = '../audio/' + slug + '/step-' + pad(index + 1) + '.mp3';
      audio.currentTime = 0;
      var pr = audio.play();
      if (pr && pr.catch) {
        pr.catch(function () { if (!audioBroken) { silentStep(index); } });
      }
    }
    function silentStep(index) {
      clearTimeout(timer);
      timer = setTimeout(function () { if (playing) next(); }, dwell(index));
    }

    function next() {
      if (cur >= steps.length - 1) { stop(); return; }
      cur += 1;
      draw(cur, true);
      playStep(cur);
    }

    function play() {
      playing = true;
      playBtn.textContent = 'Pause';
      playBtn.classList.add('playing');
      if (cur >= steps.length - 1) { cur = -1; }
      next();
    }
    function stop() {
      playing = false;
      playBtn.textContent = 'Play the walkthrough';
      playBtn.classList.remove('playing');
      clearTimeout(timer);
      try { audio.pause(); } catch (e) {}
    }

    playBtn.addEventListener('click', function () {
      if (playing) { stop(); } else { play(); }
    });
    fwdBtn.addEventListener('click', function () {
      stop();
      if (cur < steps.length - 1) { cur += 1; draw(cur, true); }
    });
    backBtn.addEventListener('click', function () {
      stop();
      if (cur > 0) { cur -= 1; draw(cur, false); }
    });

    draw(0, false);
  });
})();
