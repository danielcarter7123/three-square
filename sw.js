/* Keeps a copy of the whole app on the phone, so it opens with no signal. VERSION changes with every build. */
const VERSION = 'three-square-6f633ca907', FONTS = 'three-square-fonts', FILES = ["./","style.css","art.js","data.js","logic.js","store.js","app.js","phone.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-mask.png"], FONT_CSS = 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&family=Shrikhand&display=swap';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  e.waitUntil((async () => { try {
    const c = await caches.open(FONTS), r = await fetch(FONT_CSS); await c.put(FONT_CSS, r.clone());
    await Promise.all([...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(async m => { if (!await c.match(m[1])) await c.add(m[1]); }));
  } catch { } })());
});
/* copies from before pages could refresh themselves get one nudge from here */
self.addEventListener('activate', e => e.waitUntil((async () => {
  let stuck = false;
  for (const k of await caches.keys()) if (k.startsWith('three-square-') && k !== VERSION && k !== FONTS) {
    const p = await (await caches.open(k)).match('phone.js'); if (p && !(await p.text()).includes('controllerchange')) stuck = true;
    await caches.delete(k);
  }
  await clients.claim();
  if (stuck) for (const c of await clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => { });
})()));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(caches.match(q.url).then(h => h || fetch(q)));
  else if (q.url.startsWith(self.registration.scope)) e.respondWith(caches.open(VERSION).then(c => c.match(q.mode === 'navigate' ? './' : q, { ignoreSearch: true })).then(h => h || fetch(q)));
});
