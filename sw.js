// Nombre del caché
var nombreCache = 'cache1';

self.addEventListener('install', function(evento) {
    evento.waitUntil(
        caches.open(nombreCache)
            .then(function(cache) {
                return cache.addAll([
                    'index.html',
                    'lib1.js',
                    'lib2.js',
                    'hola.jpg',
                    'unicorn.jpg',
                    'utp.png',
                    'manifest.json',
                ]);
            })
    );
});


self.addEventListener('fetch', function(evento) {
    console.log('Interceptando:', evento.request.url);

    if (/\.jpg$/.test(evento.request.url)) {
        evento.respondWith(fetch('unicorn.jpg'));
    } 
    else if (/\.png$/.test(evento.request.url)) {
        evento.respondWith(fetch('utp.png'));
    } 
    else {

        evento.respondWith(
            caches.match(evento.request)
                .then(function(respuesta) {
                    if (respuesta) {
                        return respuesta;
                    }
                    return fetch(evento.request); 
                })
        );
    }
});