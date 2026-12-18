// Service worker mínimo de App redes (v3.20; mismo comportamiento que el de la v3.9.1, ahora incluido en el paquete).
// No guarda nada en caché: la app siempre se carga en línea desde Apps Script.
// Solo existe para que Android ofrezca "Instalar app".
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* pasa directo a la red */ });
