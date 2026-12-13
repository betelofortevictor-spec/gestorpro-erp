const CACHE_NAME = 'gestorpro-pwa-v5';
const ASSETS = ['./', './index.html', './config_supabase.js', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.hostname.includes('supabase.co')) return;
  e.respondWith(caches.match(e.request).then((c) => c || fetch(e.request)));
});
