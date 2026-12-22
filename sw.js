const CACHE = 'falando-v23';
const SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png',...['pt-BR','en-US','pt-PT','en-GB'].flatMap(k=>['rest','smile','a','o'].map(m=>`./avatars/${k}-${m}.svg`))];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.hostname === 'images.unsplash.com' && e.request.method === 'GET') { // tutor photos: cache first
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (url.origin !== location.origin || e.request.method !== 'GET') return; // Gemini calls go straight to the network
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request))
  );
});

// ---- scheduled calls (push notifications sent by GitHub Actions) ----
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.title || 'Tu tutora te está llamando', {
    body: d.body || 'Toca para contestar y practicar · Charlix',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: 'falando-llamada',
    renotify: true,
    requireInteraction: true,
    vibrate: [700, 400, 700, 400, 700, 400, 700],
    actions: [{ action: 'contestar', title: 'Contestar' }, { action: 'no', title: 'Ahora no' }],
    data: { url: './index.html#llamar' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  if (e.action === 'no') return;
  const url = new URL((e.notification.data && e.notification.data.url) || './index.html#llamar', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) {
      if (c.url.startsWith(self.registration.scope)) { c.navigate(url).catch(() => {}); return c.focus(); }
    }
    return clients.openWindow(url);
  }));
});
