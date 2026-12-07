const VERSION = 'shotcraft-v2'
const NAVIGATION_CACHE = `${VERSION}-navigation`
const ASSET_CACHE = `${VERSION}-assets`
self.addEventListener('install', (event) => { event.waitUntil(self.skipWaiting()) })
self.addEventListener('activate', (event) => { event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => (key.startsWith('shotcraft-') || key.startsWith('scorecraft-')) && !key.startsWith(VERSION)).map((key) => caches.delete(key)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then((response) => { if (response.ok) { const copy = response.clone(); caches.open(NAVIGATION_CACHE).then((cache) => cache.put(request, copy)) } return response }).catch(async () => (await caches.match(request)) || new Response('Shotcraft is offline. Reconnect once to refresh the studio.', { status: 503, headers: { 'Content-Type': 'text/plain' } })))
    return
  }
  event.respondWith(caches.match(request).then((cached) => { if (cached) return cached; return fetch(request).then((response) => { if (response.ok) { const copy = response.clone(); caches.open(ASSET_CACHE).then((cache) => cache.put(request, copy)) } return response }) }))
})
