/* Eto.Edu · Mathematics — offline support.
   Rules: HTML is network-first (never pin a stale page), scripts and stylesheets are
   network-first too (an online visitor must never get yesterday's track.js next to
   today's page), images and icons stay cache-first, audio is runtime-cached only after
   it has actually been fetched. Bump V when the shell changes. */
var V = 'eto-mat101-v33';
var CORE = V + '-core';
var AUDIO = V + '-audio';
var SHELL = ['./offline.html', './track.js', './progress.js', './site-tools.js', './i18n.js', './cursor.js', './ui.js', './chrome.css', './theme.css', './eqbuild.js', './search-index.js', './exam-paper.js', './exam-paper.css', './assets/katex/katex.min.js', './assets/katex/auto-render.min.js', './tools.html', './tools-list.js', './tool-functions.html', './tool-equations.html', './tool-limits.html',
  './tools.js', './tools.css', './assets/tools/art-functions.svg', './assets/tools/art-equations.svg',
  './assets/tools/share-functions.png', './assets/tools/share-equations.png',
  './assets/tools/art-limits.svg', './assets/tools/share-limits.png', './assets/tools/math.min.js', './assets/tools/nerdamer.core.min.js', './assets/tools/nerdamer-calculus.min.js',
  './assets/tools/nerdamer-algebra.min.js', './assets/tools/nerdamer-solve.min.js',
  './tool-derivative.html', './tool-continuity.html', './tool-asymptotes.html',
  './assets/tools/art-derivative.svg', './assets/tools/art-continuity.svg', './assets/tools/art-asymptotes.svg',
  './assets/tools/share-derivative.png', './assets/tools/share-continuity.png', './assets/tools/share-asymptotes.png',
  './tool-sketch.html', './tool-domain.html', './tool-symmetry.html', './tool-inverse.html', './tool-expolog.html', './tool-trig.html', './tool-lhopital.html', './tool-implicit.html', './tool-tangent.html', './tool-extrema.html', './tool-curve.html', './tool-rates.html', './tool-taylor.html', './tool-integral.html', './assets/tools/art-extrema.svg', './assets/tools/art-curve.svg', './assets/tools/art-rates.svg', './assets/tools/art-taylor.svg', './assets/tools/art-integral.svg', './assets/tools/art-lhopital.svg', './assets/tools/art-implicit.svg', './assets/tools/art-tangent.svg', './assets/tools/art-inverse.svg', './assets/tools/art-expolog.svg', './assets/tools/art-trig.svg',
  './assets/tools/art-sketch.svg', './assets/tools/art-domain.svg', './assets/tools/art-symmetry.svg',
  './assets/tools/share-sketch.png', './assets/tools/share-domain.png', './assets/tools/share-symmetry.png',
  './favicon.ico', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './site.webmanifest',
  './assets/katex/katex.min.css',
  './img/hero-1.webp', './img/course-1.webp', './img/course-2.webp',
  './read.css', './read.js', './assets/tools/art.css', './assets/tools/art-inline.js',
  './thumbs/ch1.png', './thumbs/ch2.png', './thumbs/ch3.png', './thumbs/ch4.png', './thumbs/ch5.png',
  './thumbs/p1.png', './thumbs/p2.png', './thumbs/p3.png', './thumbs/p4.png', './thumbs/p5.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CORE).then(function (c) {
    return Promise.all(SHELL.map(function (u) {
      return c.add(new Request(u, { cache: 'reload' })).catch(function () { /* one missing file must not block install */ });
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { if (k.indexOf(V) !== 0) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function isDoc(req) {
  return req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') >= 0;
}
function isAudio(url) { return /\.(mp3|m4a|wav)$/i.test(url.pathname); }
function isCode(url) { return /\.(js|mjs|css)$/i.test(url.pathname); }
function isAsset(url) { return /\.(css|js|mjs|woff2?|ttf|png|jpe?g|webp|svg|ico|webmanifest)$/i.test(url.pathname); }

/* HTML: the network leads, so a pushed fix lands on the next load. When a copy is
   already cached (a prefetch, or the last visit) the network gets a short head start
   and the cached copy is shown if it is slow, while the network response still
   refreshes the cache for the next one. Offline, the cache is the answer. */
function networkFirst(req) {
  var net = fetch(req, { cache: 'no-store' }).then(function (res) {
    if (res && res.ok) {
      var copy = res.clone();
      caches.open(CORE).then(function (c) { c.put(req, copy); });
    }
    return res;
  });
  return caches.match(req).then(function (hit) {
    if (!hit) {
      return net.catch(function () {
        return caches.match('./offline.html') || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      });
    }
    return Promise.race([
      net.catch(function () { return hit; }),
      new Promise(function (resolve) { setTimeout(function () { resolve(hit); }, 220); })
    ]);
  });
}

/* Scripts and stylesheets: the network wins, the cache is only the offline fallback.
   Serving a cached script next to a fresh page is how a page ends up in two languages. */
function networkFirstCode(req) {
  return fetch(req, { cache: 'no-store' }).then(function (res) {
    if (res && (res.ok || res.type === 'opaque')) {
      var copy = res.clone();
      caches.open(CORE).then(function (c) { c.put(req, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(req).then(function (hit) {
      return hit || new Response('', { status: 504, statusText: 'Offline' });
    });
  });
}

/* Images, icons and the manifest: cache first, refresh in the background. */
function cacheFirst(req) {
  return caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) {
      if (res && (res.ok || res.type === 'opaque')) {
        var copy = res.clone();
        caches.open(CORE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  });
}

/* One full copy of a file, fetched with CORS so the bytes are readable and can be
   sliced for Range requests later. Runs in the background; playback never waits on it. */
function prefetch(cache, url) {
  return cache.match(url).then(function (have) {
    if (have) return;
    return fetch(url, { mode: 'cors', cache: 'no-store' }).then(function (r) {
      if (r && r.status === 200 && r.type !== 'opaque') return cache.put(url, r.clone());
    }).catch(function () {});
  });
}

/* Audio: served from cache when the bytes are there; Range requests are sliced out of the
   cached copy. The first time a file is asked for, the ranged response goes to the player
   untouched and a full copy is fetched in the background for next time. */
function audioFirst(req) {
  var url = req.url;
  return caches.open(AUDIO).then(function (c) {
    return c.match(url).then(function (hit) {
      if (!hit) {
        return fetch(req).then(function (res) {
          if (res.status === 200 && res.type !== 'opaque') {
            var copy = res.clone();
            c.put(url, copy);
          } else {
            prefetch(c, url);
          }
          return res;
        });
      }
      var range = req.headers.get('range');
      if (!range) return hit;
      var m = /bytes=(\d+)-(\d*)/.exec(range);
      if (!m) return hit;
      return hit.arrayBuffer().then(function (buf) {
        var start = parseInt(m[1], 10);
        var end = m[2] ? parseInt(m[2], 10) : buf.byteLength - 1;
        if (start >= buf.byteLength) return hit;
        end = Math.min(end, buf.byteLength - 1);
        var slice = buf.slice(start, end + 1);
        return new Response(slice, {
          status: 206, statusText: 'Partial Content',
          headers: {
            'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.byteLength,
            'Accept-Ranges': 'bytes',
            'Content-Length': String(slice.byteLength),
            'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg'
          }
        });
      }).catch(function () { return hit; });
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  if (isDoc(req)) { e.respondWith(networkFirst(req)); return; }
  if (isAudio(url)) { e.respondWith(audioFirst(req)); return; }
  if (isCode(url)) { e.respondWith(networkFirstCode(req)); return; }
  if (isAsset(url)) { e.respondWith(cacheFirst(req)); return; }
});
