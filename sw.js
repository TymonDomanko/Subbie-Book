// Offline support: keeps the app working with no signal on site.
const CACHE = 'subbie-v6';
const SHELL = ['./', 'index.html', 'jspdf.umd.min.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'qrcode.js', 'jsQR.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'subbie-state').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  // Only look after the app's own files and its fonts; anything else (like the address lookup) goes straight to the network.
  if (u.origin !== self.location.origin && !/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  // Pages: try the network first so updates show up, fall back to the saved copy offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('index.html', c)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  // Everything else (script, icons, fonts): saved copy first, then network.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
    return r;
  })));
});
// Tapping the "Still clocked in?" reminder opens the app.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(ws => ws.length ? ws[0].focus() : self.clients.openWindow('./#log')));
});
// Best-effort background check for a forgotten clock-out (Android, installed app).
// Android decides how often this runs, so it can be late; the red card in the app is the dependable reminder.
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'clock-check') return;
  e.waitUntil((async () => {
    const c = await caches.open('subbie-state'); const r = await c.match('clock'); if (!r) return;
    const s = await r.json(); if (s.notified || Date.now() < s.at) return;
    await self.registration.showNotification('Still clocked in?', { body: 'You clocked in at ' + String(s.start).replace(':', '') + ' at ' + s.where + '. Tap to clock out.', icon: 'icon-192.png', tag: 'clockout' });
    s.notified = 1; await c.put('clock', new Response(JSON.stringify(s)));
  })());
});
