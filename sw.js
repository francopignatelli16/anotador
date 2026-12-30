// Al cambiar cualquier archivo, subí el número de versión.
const V = 'anotador-1';
const ARCHIVOS = ['index.html','truco.html','chinchon.html','app.css','app.js','alfa.woff2','archivo-400.woff2','archivo-600.woff2','archivo-700.woff2','manifest.webmanifest','icono-180.png','icono-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('anotador-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET') e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
