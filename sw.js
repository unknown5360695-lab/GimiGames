// GimiGames: האתר תמיד נטען קודם מהרשת, והעותק השמור משמש רק כשאין אינטרנט.
const CACHE = 'gimi-v1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'games/avatar.js?v=3',
  ...['purim', 'gift', 'duo', 'penalty', 'towers', 'blockpuzzle', 'bricks', 'cave', 'four', 'jumper', 'math', 'memory', 'mines', 'racer', 'whack'].map(n => `games/${n}.html`)];
const LIBS = ['cdnjs.cloudflare.com', 'cdn.tailwindcss.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('gimi-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const keep = (req, res) => { if (res.status === 200 || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); } return res; };
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || r.headers.has('range')) return;
  if (u.origin === location.origin) e.respondWith(fetch(r).then(x => keep(r, x)).catch(async () => (await caches.match(r, {ignoreSearch: true})) || Response.error()));
  else if (LIBS.includes(u.hostname)) e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(x => keep(r, x))));
});
