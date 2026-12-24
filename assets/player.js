/* MAT 101 — course player.
   Media paths live in ONE place: MEDIA below. To move the videos to Drive,
   change MEDIA.src and leave the rest alone. */
(function () {
  var DRIVE = {
    'ch1': {1080:'1IlYhct562IjjNqTjP-cJ6IuNM2qUJOPN', 720:'1TdKz3i1xZ2MSWh3K1eCiAoX5jYCrDmrI', 480:'15qp4e7PazBjaTrCRPDXrud2wdbaX25h9'},
    'ch2': {1080:'1idDFJfI8ah9MvUwPUbQKciYSjZfZ5cos', 720:'1Bs1G7ep83FmT9ewOraXM_eHpUCWqf8Fx', 480:'1NXlV8jhBoh0hTeTjojXfc8lkeNrlIqN1'},
    'ch3': {1080:'12wifuD4a2iVJ1x_0kdAkGxnVOPl-9bOY', 720:'1jXObb1SRwvhp7KWwpKI2O3eU6KLoF_Em', 480:'1c31KP0ByAYppF98uXPwuZy4ozjku5qoa'},
    'ch4': {1080:'1Ht0izXRy8t5SkqcLrknt6VqktcBAFfbs', 720:'1I4_slTL2Pbhspow0gNyuYsQ5BhhrIbQJ', 480:'1cOkqMT-xJMmfT8cCiCxWKmxA0PTVzJ88'},
    'ch5': {1080:'1r_6pN-N_WyqCmkJO25f2uYpbuJzKhj9J', 720:'1y7yyVK9FDxnIRL-ycVNfFVBO7HNeIldi', 480:'154bSGgifguNE8Y2OEohsVgPFSUEa-YFD'}
  };

  var MEDIA = {
    base: 'audio/course',
    qualities: [1080, 720, 480],
    src: function (slug, q) {
      var ids = DRIVE[slug];
      if (ids && ids[q]) return 'https://drive.google.com/uc?export=download&id=' + ids[q];
      return MEDIA.base + '/' + slug + '/' + slug + '-' + q + '.mp4';
    }
  };
  window.MAT101_MEDIA = MEDIA;

  var dataEl = document.getElementById('partsdata');
  if (!dataEl) return;
  var parts = JSON.parse(dataEl.textContent);

  var root = document.getElementById('player');
  var video = document.getElementById('v');
  var bigPlay = document.getElementById('bigplay');
  var bar = document.getElementById('nowplaying');
  var partBtns = Array.prototype.slice.call(document.querySelectorAll('.part'));
  var fb = document.getElementById('fallback');

  var coarse = window.matchMedia('(pointer: coarse)').matches;
  var current = 0;
  var quality = 'auto';
  var lastVolume = 1;

  /* ---------- element handles ---------- */
  var ui = {
    play: document.getElementById('c-play'),
    back: document.getElementById('c-back'),
    fwd: document.getElementById('c-fwd'),
    mute: document.getElementById('c-mute'),
    vol: document.getElementById('c-vol'),
    time: document.getElementById('c-time'),
    seek: document.getElementById('c-seek'),
    buffer: document.getElementById('c-buffer'),
    played: document.getElementById('c-played'),
    knob: document.getElementById('c-knob'),
    gear: document.getElementById('c-gear'),
    menu: document.getElementById('c-menu'),
    full: document.getElementById('c-full')
  };

  if (coarse) {
    video.setAttribute('controls', '');
    root.classList.add('native');
  }

  /* ---------- helpers ---------- */
  function fmt(t) {
    if (!isFinite(t) || t < 0) t = 0;
    var m = Math.floor(t / 60), s = Math.floor(t % 60);
    return m + ':' + (s < 10 ? '0' + s : s);
  }
  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function pickQuality() {
    if (quality !== 'auto') return quality;
    var h = video.videoHeight || 1080;
    if (h >= 1000) return 1080;
    if (h >= 700) return 720;
    return 480;
  }

  /* ---------- loading ---------- */
  function load(i, q, autoplay, keepTime) {
    var at = keepTime ? video.currentTime : 0;
    var wasPlaying = !video.paused && !video.ended;
    current = i;
    quality = q || quality;
    var target = pickQuality();
    video.src = MEDIA.src(parts[i].slug, target);
    video.load();
    if (keepTime) {
      video.addEventListener('loadedmetadata', function once() {
        video.removeEventListener('loadedmetadata', once);
        try { video.currentTime = at; } catch (e) {}
      });
    }
    if (autoplay || wasPlaying) {
      var pr = video.play();
      if (pr && pr.catch) pr.catch(function () {});
    }
    if (bar) bar.textContent = 'Part ' + (i + 1) + ' of ' + parts.length + ' · ' + parts[i].title;
    partBtns.forEach(function (b, j) { b.classList.toggle('active', j === i); });
    if (fb) fb.classList.remove('on');
  }

  function renderTranscript(i) {
    var p = parts[i], html = '';
    p.steps.forEach(function (s, k) {
      html += '<div class="fl"><div class="n">' + (k + 1) + '</div><div class="m">';
      s.add.forEach(function (tex) { html += '\\[' + esc(tex) + '\\]'; });
      if (s.say) html += '<span class="cap">' + esc(s.say) + '</span>';
      html += '</div></div>';
    });
    var body = document.getElementById('fbBody');
    body.innerHTML = html;
    if (window.renderMathInElement) {
      renderMathInElement(body, { delimiters: [{ left: '\\[', right: '\\]', display: true }], throwOnError: false });
    }
    document.getElementById('fbTitle').textContent = 'Part ' + (i + 1) + ' — ' + p.title;
  }

  /* ---------- transport ---------- */
  function toggle() {
    if (video.paused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
    else video.pause();
  }
  function skip(d) {
    video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + d));
  }
  function setVol(v) {
    v = Math.max(0, Math.min(1, v));
    video.volume = v;
    video.muted = v === 0;
    ui.vol.value = v;
    ui.mute.textContent = v === 0 ? 'Unmute' : 'Mute';
    ui.mute.setAttribute('aria-label', v === 0 ? 'Unmute' : 'Mute');
  }

  /* ---------- painting ---------- */
  function paint() {
    var d = video.duration || 0, t = video.currentTime || 0;
    var pct = d ? (t / d) * 100 : 0;
    if (ui.played) ui.played.style.width = pct + '%';
    if (ui.knob) ui.knob.style.left = pct + '%';
    if (ui.time) ui.time.textContent = fmt(t) + ' / ' + fmt(d);
    if (ui.play) ui.play.textContent = video.paused ? 'Play' : 'Pause';
    if (ui.play) ui.play.setAttribute('aria-label', video.paused ? 'Play' : 'Pause');
    if (video.buffered && video.buffered.length && ui.buffer) {
      ui.buffer.style.width = (video.buffered.end(video.buffered.length - 1) / (d || 1)) * 100 + '%';
    }
    if (bigPlay) bigPlay.classList.toggle('hidden', !video.paused || t > 0.4);
  }

  /* ---------- events ---------- */
  if (ui.play) ui.play.addEventListener('click', toggle);
  if (bigPlay) bigPlay.addEventListener('click', toggle);
  if (ui.back) ui.back.addEventListener('click', function () { skip(-10); });
  if (ui.fwd) ui.fwd.addEventListener('click', function () { skip(10); });
  if (ui.mute) ui.mute.addEventListener('click', function () {
    if (video.volume === 0) { setVol(lastVolume || 1); } else { lastVolume = video.volume; setVol(0); }
  });
  if (ui.vol) ui.vol.addEventListener('input', function () { setVol(parseFloat(ui.vol.value)); });
  if (ui.full) ui.full.addEventListener('click', function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (root.requestFullscreen) root.requestFullscreen();
  });

  if (ui.seek) {
    var dragging = false;
    function seekTo(e) {
      var r = ui.seek.getBoundingClientRect();
      var x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
      var f = Math.max(0, Math.min(1, x / r.width));
      if (video.duration) video.currentTime = f * video.duration;
      paint();
    }
    ui.seek.addEventListener('mousedown', function (e) { dragging = true; seekTo(e); });
    document.addEventListener('mousemove', function (e) { if (dragging) seekTo(e); });
    document.addEventListener('mouseup', function () { dragging = false; });
    ui.seek.addEventListener('touchstart', function (e) { seekTo(e); }, { passive: true });
    ui.seek.addEventListener('touchmove', function (e) { seekTo(e); }, { passive: true });
  }

  /* settings menu */
  function buildMenu() {
    var html = '<div class="menu-group"><span class="menu-label">Quality</span>';
    html += '<button type="button" data-q="auto" class="menu-item' + (quality === 'auto' ? ' sel' : '') + '">Auto</button>';
    MEDIA.qualities.forEach(function (q) {
      html += '<button type="button" data-q="' + q + '" class="menu-item' +
        (String(quality) === String(q) ? ' sel' : '') + '">' + q + 'p</button>';
    });
    html += '</div><div class="menu-group"><span class="menu-label">Speed</span>';
    [0.75, 1, 1.25, 1.5, 2].forEach(function (s) {
      html += '<button type="button" data-s="' + s + '" class="menu-item' +
        (video.playbackRate === s ? ' sel' : '') + '">' + (s === 1 ? 'Normal' : s + '×') + '</button>';
    });
    html += '</div>';
    ui.menu.innerHTML = html;
    ui.menu.querySelectorAll('[data-q]').forEach(function (b) {
      b.addEventListener('click', function () {
        load(current, b.getAttribute('data-q'), true, true);
        ui.menu.classList.remove('open');
        buildMenu();
      });
    });
    ui.menu.querySelectorAll('[data-s]').forEach(function (b) {
      b.addEventListener('click', function () {
        video.playbackRate = parseFloat(b.getAttribute('data-s'));
        buildMenu();
      });
    });
  }
  if (ui.gear) ui.gear.addEventListener('click', function () {
    buildMenu();
    ui.menu.classList.toggle('open');
  });
  document.addEventListener('click', function (e) {
    if (ui.menu && !ui.menu.contains(e.target) && e.target !== ui.gear) ui.menu.classList.remove('open');
  });

  video.addEventListener('timeupdate', paint);
  video.addEventListener('progress', paint);
  video.addEventListener('play', function () { root.classList.remove('paused'); paint(); });
  video.addEventListener('pause', function () { root.classList.add('paused'); paint(); });
  video.addEventListener('ended', function () {
    if (current + 1 < parts.length) load(current + 1, quality, true, false);
    paint();
  });
  video.addEventListener('error', function () {
    if (!fb) return;
    renderTranscript(current);
    fb.classList.add('on');
    root.classList.add('failed');
  });
  video.addEventListener('loadedmetadata', function () {
    var t = partBtns[current] && partBtns[current].querySelector('.ptime');
    if (t && isFinite(video.duration)) t.textContent = fmt(video.duration);
    paint();
  });

  /* keyboard */
  document.addEventListener('keydown', function (e) {
    if (/input|textarea|select/i.test((e.target.tagName || ''))) return;
    var k = e.key;
    if (k === ' ' || k === 'k') { e.preventDefault(); toggle(); }
    else if (k === 'ArrowLeft') { e.preventDefault(); skip(-10); }
    else if (k === 'ArrowRight') { e.preventDefault(); skip(10); }
    else if (k === 'ArrowUp') { e.preventDefault(); setVol(video.volume + 0.1); }
    else if (k === 'ArrowDown') { e.preventDefault(); setVol(video.volume - 0.1); }
    else if (k === 'f') { if (root.requestFullscreen) root.requestFullscreen(); }
    else if (k === 'm') { if (video.volume === 0) setVol(lastVolume || 1); else { lastVolume = video.volume; setVol(0); } }
  });

  partBtns.forEach(function (b, i) {
    b.addEventListener('click', function () { load(i, quality, true, false); });
  });

  var toggleBtn = document.getElementById('transcriptToggle');
  if (toggleBtn && fb) {
    toggleBtn.addEventListener('click', function () {
      if (fb.classList.contains('on')) { fb.classList.remove('on'); toggleBtn.textContent = 'Transcript'; }
      else { renderTranscript(current); fb.classList.add('on'); toggleBtn.textContent = 'Hide transcript'; }
    });
  }

  setVol(1);
  root.classList.add('paused');
  buildMenu();
  load(0, 'auto', false, false);
  paint();
})();
