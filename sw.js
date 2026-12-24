// GimiGames: דפים וסקריפטים נטענים מהרשת (ואם היא איטית מדי – מהעותק השמור); תמונות, גופנים וקבצים עם ?v= נטענים מיד מהשמור ומתעדכנים ברקע.
const CACHE = 'gimi-v3';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'games/avatar.js?v=3',
  'fonts/rubik-hebrew.woff2', 'fonts/rubik-latin.woff2',
  ...['purim', 'devil', 'gift', 'duo', 'penalty', 'towers', 'blockpuzzle', 'bricks', 'cave', 'four', 'jumper', 'math', 'memory', 'mines', 'racer', 'whack'].map(n => `games/${n}.html`)];
const LIBS = ['cdnjs.cloudflare.com', 'cdn.tailwindcss.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
const WAIT = 2500; // כמה זמן מחכים לרשת לפני שמציגים את העותק השמור

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('gimi-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

const keep = (req, res) => { if (res.status === 200 || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); } return res; };
const saved = r => caches.match(r, {ignoreSearch: r.mode === 'navigate'});

// דף: מנסים את הרשת; אם היא לא עונה תוך WAIT ויש עותק שמור – מציגים אותו (והעדכון נשמר לפעם הבאה).
function page(e, r) {
  const net = fetch(r, {cache: 'no-cache'}).then(x => keep(r, x)); // no-cache: תמיד שואלים את השרת אם יש גרסה חדשה (בלי לחכות 10 דקות)
  e.waitUntil(net.catch(() => {}));
  return new Promise(done => {
    let over = false;
    const fallback = async () => { if (over) return; const hit = await saved(r); if (hit && !over) { over = true; done(hit); } };
    const t = setTimeout(fallback, WAIT);
    net.then(x => { clearTimeout(t); if (!over) { over = true; done(x); } })
       .catch(async () => { clearTimeout(t); await fallback(); if (!over) { over = true; done(Response.error()); } });
  });
}

// קובץ (תמונה, גופן, סקריפט): מהעותק השמור מיד, ובמקביל מעדכנים אותו מהרשת.
function file(e, r) {
  return saved(r).then(hit => {
    const net = fetch(r).then(x => keep(r, x));
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  });
}

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || r.headers.has('range')) return;
  if (u.origin !== location.origin) { if (LIBS.includes(u.hostname)) e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(x => keep(r, x)))); return; }
  // תמונות, גופנים וקבצים עם מספר גרסה (?v=) לא משתנים בלי שינוי הכתובת – אפשר לתת אותם מיד מהשמור.
  if (r.destination === 'image' || r.destination === 'font' || u.search.startsWith('?v=')) e.respondWith(file(e, r));
  else e.respondWith(page(e, r));
});
