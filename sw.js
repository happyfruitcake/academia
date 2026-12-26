/* Academia PWA: public materials only. Never intercept external APIs or writes. */
const VERSION = '2026-12-26-pwa4';
const PRECACHE = 'academia-static-' + VERSION;
const RUNTIME = 'academia-runtime-' + VERSION;
const ROOT = new URL('./', self.location.href);
const absolute = path => new URL(path, ROOT).href;
const LESSONS = ["balkans-overview.html","egypt-geography-history.html","english-lesson-1.html","english-lesson-2.html","pharaohs.html","russian-noun.html","russian-parts-of-speech.html"];
const STATIC = [
  'offline.html','manifest.webmanifest','assets/pwa.js',
  'assets/favicon.svg','assets/icon-192.png','assets/icon-512.png','assets/icon-maskable-512.png',
  'assets/image-viewer.js','assets/material-shell.css','assets/section-theme.css?v=2',
  'assets/session.js?v=5','assets/session.js?v=6','assets/session.js?v=7','assets/welcome.js?v=3',
  'assets/english/speech.js?v=1','assets/english/lesson2.js?v=2','assets/english/home-atlas.webp', ...LESSONS
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(PRECACHE).then(cache => cache.addAll(STATIC.map(path => new Request(absolute(path), {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => /^(academia-static-|academia-runtime-)/.test(key) && key !== PRECACHE && key !== RUNTIME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
async function cached(request) {
  return (await (await caches.open(RUNTIME)).match(request)) || (await (await caches.open(PRECACHE)).match(request));
}
async function navigate(request, url, relative) {
  try {
    const response = await fetch(request);
    if (response.ok && response.type === 'basic' && LESSONS.includes(relative) && !url.search) {
      try { await (await caches.open(RUNTIME)).put(absolute(relative), response.clone()); } catch {}
    }
    return response;
  } catch {
    if (LESSONS.includes(relative) && !url.search) {
      return (await cached(absolute(relative))) || (await cached(absolute('offline.html')));
    }
    if ((relative === '' || relative === 'index.html') && [...url.searchParams.keys()].length === 1 && url.searchParams.has('lesson')) {
      const lesson = url.searchParams.get('lesson') + '.html';
      if (LESSONS.includes(lesson)) return Response.redirect(absolute(lesson), 302);
    }
    return (await cached(absolute('offline.html'))) || new Response('Нет соединения с интернетом.', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
  }
}
async function staticAsset(request) {
  try {
    const response = await fetch(request);
    if (response.ok && response.type === 'basic') {
      try { await (await caches.open(RUNTIME)).put(request, response.clone()); } catch {}
    }
    return response;
  } catch {
    return (await cached(request)) || Response.error();
  }
}
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('Authorization') || request.headers.has('Range')) return;
  const url = new URL(request.url);
  if (url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  const relative = url.pathname.slice(ROOT.pathname.length);
  if (request.mode === 'navigate') {
    event.respondWith(navigate(request, url, relative));
  } else if (relative.startsWith('assets/') && /\.(?:css|js|png|jpe?g|svg|webp|gif|ico|woff2?|mp3|ogg|wav)$/i.test(relative) &&
             (!url.search || (/^\?v=[\w.-]+$/.test(url.search) && /\.(?:css|js|svg)$/i.test(relative)))) {
    event.respondWith(staticAsset(request));
  } else if (relative === 'manifest.webmanifest' && !url.search) {
    event.respondWith(staticAsset(request));
  }
});
