const CACHE_NAME = 'comunipro-fieltro-v20261203';
const INDEX_URL = new URL('index.html', self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll([INDEX_URL, './felt-pictograms.js', './fieltro/abrazo.jpg', './fieltro/aburrido.jpg', './fieltro/aca.jpg', './fieltro/agua.jpg', './fieltro/alla.jpg', './fieltro/arroz.jpg', './fieltro/ayuda.jpg', './fieltro/banarse.jpg', './fieltro/bano.jpg', './fieltro/barbaro.jpg', './fieltro/basta.jpg', './fieltro/beber.jpg', './fieltro/bo.jpg', './fieltro/buenasnoches.jpg', './fieltro/buendia.jpg', './fieltro/calor.jpg', './fieltro/cansado.jpg', './fieltro/carne.jpg', './fieltro/cepillarse_dientes.jpg', './fieltro/chau.jpg', './fieltro/che.jpg', './fieltro/chiquilin.jpg', './fieltro/comer.jpg', './fieltro/contento.jpg', './fieltro/cuando.jpg', './fieltro/dale.jpg', './fieltro/dame.jpg', './fieltro/denada.jpg', './fieltro/desayunar.jpg', './fieltro/descansar.jpg', './fieltro/deuna.jpg', './fieltro/donde.jpg', './fieltro/dormir.jpg', './fieltro/elegir.jpg', './fieltro/enfermo.jpg', './fieltro/enojado.jpg', './fieltro/escuchar.jpg', './fieltro/escuela.jpg', './fieltro/espera.jpg', './fieltro/frio.jpg', './fieltro/fruta.jpg', './fieltro/galletitas.jpg', './fieltro/gracias.jpg', './fieltro/guri.jpg', './fieltro/hablar.jpg', './fieltro/hambre.jpg', './fieltro/hola.jpg', './fieltro/huevo.jpg', './fieltro/ir.jpg', './fieltro/joya.jpg', './fieltro/jugar.jpg', './fieltro/lavarse_manos.jpg', './fieltro/leche.jpg', './fieltro/mas.jpg', './fieltro/mate.jpg', './fieltro/meduele.jpg', './fieltro/megusta.jpg', './fieltro/miedo.jpg', './fieltro/mirar.jpg', './fieltro/mochila.jpg', './fieltro/necesito.jpg', './fieltro/no.jpg', './fieltro/nomegusta.jpg', './fieltro/noquiero.jpg', './fieltro/nosvemos.jpg', './fieltro/ordenar.jpg', './fieltro/otravez.jpg', './fieltro/pan.jpg', './fieltro/peinarse.jpg', './fieltro/perdon.jpg', './fieltro/pijama.jpg', './fieltro/porfavor.jpg', './fieltro/pucha.jpg', './fieltro/que.jpg', './fieltro/quien.jpg', './fieltro/quiero.jpg', './fieltro/salir.jpg', './fieltro/sed.jpg', './fieltro/si.jpg', './fieltro/sorprendido.jpg', './fieltro/tabien.jpg', './fieltro/tarea.jpg', './fieltro/tele.jpg', './fieltro/terminar.jpg', './fieltro/tranquilo.jpg', './fieltro/triste.jpg', './fieltro/venir.jpg', './fieltro/vestirse.jpg', './fieltro/vos.jpg', './fieltro/ya.jpg', './fieltro/yo.jpg', './fieltro/yogur.jpg'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('comunipro-') && key !== CACHE_NAME).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  // Nunca guardar respuestas de licencias, pagos ni servicios externos.
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  const navigation = request.mode === 'navigate' || url.pathname.endsWith('/index.html');
  if (navigation) {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(INDEX_URL, copy)));
      }
      return response;
    }).catch(async () => (await caches.match(INDEX_URL)) || new Response('Sin conexión. Volvé a intentar.', { status:503 })));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(request, copy)));
    }
    return response;
  })));
});
